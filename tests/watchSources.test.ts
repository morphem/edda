import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

import {
  diffSnapshots,
  formatMarkdownReport,
  parseHfModels,
  parseHtmlLinks,
  parseRegexItems,
  parseRssItems,
  parseSitemapUrls,
} from '../scripts/watch-sources.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const watchlist = JSON.parse(readFileSync(resolve(ROOT, 'src/data/watchlist.json'), 'utf8'));

test('watchlist.json covers all 10 labs with unique IDs, valid HTTPS URLs, and valid regexes', () => {
  assert.ok(Array.isArray(watchlist.sources) && watchlist.sources.length >= 15);
  const ids = new Set();
  const vendors = new Set();
  for (const s of watchlist.sources) {
    assert.ok(!ids.has(s.id), `Duplicate watchlist id: ${s.id}`);
    ids.add(s.id);
    vendors.add(s.vendorId);
    assert.ok(s.url.startsWith('https://'), `${s.id} must use HTTPS`);
    for (const key of ['pattern', 'includePattern', 'excludePattern', 'matchPattern']) {
      if (s[key]) assert.doesNotThrow(() => new RegExp(s[key], 'i'), `${s.id}.${key}`);
    }
  }
  assert.deepEqual(
    [...vendors].sort(),
    ['anthropic', 'deepseek', 'google', 'meta', 'minimax', 'moonshot', 'openai', 'qwen', 'xai', 'zhipu'],
  );
});

test('RSS, sitemap, HTML link, regex, and HF parsers extract clean filtered items', () => {
  const rss = `
    <rss><channel>
      <item><title><![CDATA[GPT-6.4 Astra System Card]]></title><link>https://deploymentsafety.openai.com/gpt-6-4</link><pubDate>2026-12-15</pubDate></item>
      <item><title><![CDATA[OpenAI CSAM Image Classifier]]></title><link>https://deploymentsafety.openai.com/csam</link></item>
    </channel></rss>`;
  const rssItems = parseRssItems(rss, { url: 'https://deploymentsafety.openai.com/rss.xml', excludePattern: 'csam' });
  assert.equal(rssItems.length, 1);
  assert.equal(rssItems[0].title, 'GPT-6.4 Astra System Card');

  const sm = `<urlset><url><loc>https://deepmind.google/models/model-cards/gemini-4-neon/</loc></url><url><loc>https://deepmind.google/models/model-cards/lyria-3-5/</loc></url></urlset>`;
  const smItems = parseSitemapUrls(sm, { includePattern: '/models/model-cards/', excludePattern: 'lyria' });
  assert.deepEqual(smItems.map((i) => i.title), ['gemini-4-neon']);

  const html = `<a href="/news/grok-5">Grok 5</a><a href="/news/company-update">Company</a>`;
  const links = parseHtmlLinks(html, { url: 'https://x.ai/news', includePattern: '^https://x\\.ai/news/grok' });
  assert.deepEqual(links.map((i) => i.url), ['https://x.ai/news/grok-5']);

  const md = `### 2026-11-23: Claude Opus 4.5 model\n### 2027-01-05: Claude Opus 4.6 model\n`;
  const reg = parseRegexItems(md, { url: 'https://platform.claude.com/deprecations', pattern: '^###\\s+202[5-9]-\\d{2}-\\d{2}:.*$' });
  assert.equal(reg.length, 2);

  const hf = JSON.stringify([
    { id: 'Qwen/Qwen4.5-Max', createdAt: '2026-12-14T00:00:00Z' },
    { id: 'Qwen/Qwen4.5-0.6B-Base', createdAt: '2026-12-14T00:00:00Z' },
  ]);
  const hfItems = parseHfModels(hf, { excludePattern: '(?:-Base|-0\\.6B)' });
  assert.deepEqual(hfItems.map((i) => i.key), ['Qwen/Qwen4.5-Max']);
});

test('diffSnapshots bootstraps silently, detects only new items, and preserves state on transient errors', () => {
  const srcA = { id: 'a', vendorId: 'openai', category: 'model-cards', label: 'OpenAI Cards', url: 'https://example.com/a' };
  const srcB = { id: 'b', vendorId: 'anthropic', category: 'deprecations', label: 'Anthropic Dep', url: 'https://example.com/b' };

  // 1. Bootstrap creates baseline with zero findings.
  const boot = diffSnapshots(null, [
    { source: srcA, items: [{ key: 'k1', title: 'Card 1', url: 'https://example.com/1' }], error: null },
    { source: srcB, items: [{ key: 'd1', title: 'Dep 1', url: 'https://example.com/b' }], error: null },
  ], '2026-12-14T06:00:00Z');
  assert.equal(boot.isBootstrap, true);
  assert.equal(boot.findings.length, 0);

  // 2. Subsequent run: srcA has 1 new item, srcB fails transiently -> srcB keeps its old seen key.
  const run2 = diffSnapshots(boot.nextState, [
    {
      source: srcA,
      items: [
        { key: 'k1', title: 'Card 1', url: 'https://example.com/1' },
        { key: 'k2', title: 'Card 2', url: 'https://example.com/2' },
      ],
      error: null,
    },
    { source: srcB, items: [], error: 'HTTP 503' },
  ], '2026-12-15T06:00:00Z');
  assert.equal(run2.isBootstrap, false);
  assert.equal(run2.findings.length, 1);
  assert.deepEqual(run2.findings[0].items.map((i) => i.key), ['k2']);
  assert.deepEqual(run2.nextState.sources.b.seenKeys, ['d1']);

  const md = formatMarkdownReport({ findings: run2.findings, errors: run2.errors, checkedCount: 2, nowIso: '2026-12-15T06:00:00Z' });
  assert.match(md, /Card 2/);
  assert.match(md, /HTTP 503/);

  // 3. Recovery of srcB with only d1 produces zero false alarms.
  const run3 = diffSnapshots(run2.nextState, [
    { source: srcA, items: [{ key: 'k2', title: 'Card 2', url: 'https://example.com/2' }], error: null },
    { source: srcB, items: [{ key: 'd1', title: 'Dep 1', url: 'https://example.com/b' }], error: null },
  ], '2026-12-16T06:00:00Z');
  assert.equal(run3.findings.length, 0);
});
