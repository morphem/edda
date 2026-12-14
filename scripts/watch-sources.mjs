#!/usr/bin/env node
/**
 * Watchlist source scanner for Edda.
 * Checks official vendor RSS feeds, sitemaps, model-card indexes, Hugging Face orgs,
 * and deprecation pages against a saved state JSON file and reports newly discovered items.
 *
 * Usage:
 *   node scripts/watch-sources.mjs [--state .cache/watchlist-state.json] [--report-out /tmp/report.md]
 *                                  [--only id1,id2] [--bootstrap] [--dry-run]
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_WATCHLIST = resolve(ROOT, 'src/data/watchlist.json');
const DEFAULT_STATE = resolve(ROOT, '.cache/watchlist-state.json');
const USER_AGENT = 'EddaWatchlist/1.0 (+https://edda.blinkneuron.eu)';

function decodeEntities(text) {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function matchesFilter(text, includePattern, excludePattern) {
  if (includePattern && !new RegExp(includePattern, 'i').test(text)) return false;
  if (excludePattern && new RegExp(excludePattern, 'i').test(text)) return false;
  return true;
}

function dedupeItems(items) {
  const seen = new Map();
  for (const item of items) {
    if (!item.key || seen.has(item.key)) continue;
    seen.set(item.key, item);
  }
  return [...seen.values()];
}

export function parseRssItems(xml, source) {
  const items = [];
  const blocks = xml.match(/<(?:item|entry)\b[\s\S]*?<\/(?:item|entry)>/gi) ?? [];
  for (const block of blocks) {
    const titleMatch = block.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const linkMatch =
      block.match(/<link\b[^>]*href="([^"]+)"/i) ??
      block.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i);
    const dateMatch = block.match(/<(?:pubDate|published|updated)\b[^>]*>([\s\S]*?)<\/(?:pubDate|published|updated)>/i);
    const title = titleMatch ? decodeEntities(titleMatch[1]) : '';
    const link = linkMatch ? decodeEntities(linkMatch[1]) : '';
    if (!link && !title) continue;
    const haystack = `${title} ${link}`;
    if (!matchesFilter(haystack, source.includePattern, source.excludePattern)) continue;
    items.push({
      key: link || title,
      title: title || link,
      url: link || source.url,
      date: dateMatch ? decodeEntities(dateMatch[1]).slice(0, 32) : undefined,
    });
  }
  return dedupeItems(items);
}

export function parseSitemapUrls(xml, source) {
  const items = [];
  for (const match of xml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)) {
    const url = decodeEntities(match[1]);
    if (!matchesFilter(url, source.includePattern, source.excludePattern)) continue;
    const slug = url.replace(/\/+$/, '').split('/').pop() || url;
    items.push({ key: url, title: slug, url });
  }
  return dedupeItems(items);
}

export function parseHtmlLinks(html, source) {
  const items = [];
  for (const match of html.matchAll(/href=["']([^"']+)["']/gi)) {
    const raw = decodeEntities(match[1]);
    if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('javascript:')) continue;
    let abs;
    try {
      abs = new URL(raw, source.url).href.split('#')[0];
    } catch {
      continue;
    }
    if (!matchesFilter(abs, source.includePattern, source.excludePattern)) continue;
    if (source.matchPattern && !new RegExp(source.matchPattern, 'i').test(abs)) continue;
    const slug = abs.replace(/\/+$/, '').split('/').pop() || abs;
    items.push({ key: abs, title: slug, url: abs });
  }
  return dedupeItems(items);
}

export function parseRegexItems(text, source) {
  const re = new RegExp(source.pattern, 'gim');
  const items = [];
  for (const match of text.matchAll(re)) {
    const value = match[0].trim();
    if (!value) continue;
    if (!matchesFilter(value, source.includePattern, source.excludePattern)) continue;
    const isUrl = /^https?:\/\//i.test(value);
    items.push({
      key: value,
      title: value,
      url: isUrl ? value : source.url,
    });
  }
  return dedupeItems(items);
}

export function parseHfModels(jsonText, source) {
  const parsed = JSON.parse(jsonText);
  if (!Array.isArray(parsed)) return [];
  const items = [];
  for (const entry of parsed) {
    const id = typeof entry?.id === 'string' ? entry.id : '';
    if (!id) continue;
    if (!matchesFilter(id, source.includePattern, source.excludePattern)) continue;
    items.push({
      key: id,
      title: id,
      url: `https://huggingface.co/${id}`,
      date: typeof entry?.createdAt === 'string' ? entry.createdAt.slice(0, 10) : undefined,
    });
  }
  return dedupeItems(items);
}

export function extractItems(body, source) {
  switch (source.kind) {
    case 'rss':
      return parseRssItems(body, source);
    case 'sitemap':
      return parseSitemapUrls(body, source);
    case 'links':
      return parseHtmlLinks(body, source);
    case 'regex-items':
      return parseRegexItems(body, source);
    case 'hf-org':
      return parseHfModels(body, source);
    default:
      throw new Error(`Unsupported watchlist source kind: ${source.kind}`);
  }
}

export function diffSnapshots(previousState, scanResults, nowIso) {
  const prevSources = previousState?.sources ?? {};
  const isBootstrap = !previousState || Object.keys(prevSources).length === 0;
  const nextSources = { ...prevSources };
  const findings = [];
  const errors = [];

  for (const result of scanResults) {
    const { source, items, error } = result;
    if (error) {
      errors.push({ source, error });
      // Keep prior seen set intact on transient failure so recovery never triggers false alarms.
      continue;
    }

    const prevKeys = new Set(prevSources[source.id]?.seenKeys ?? []);
    const mergedKeys = new Set(prevKeys);
    const added = [];
    for (const item of items) {
      mergedKeys.add(item.key);
      if (!isBootstrap && prevSources[source.id] && !prevKeys.has(item.key)) {
        added.push(item);
      }
    }

    nextSources[source.id] = {
      checkedAt: nowIso,
      count: items.length,
      seenKeys: [...mergedKeys].sort(),
    };

    if (added.length > 0) {
      findings.push({ source, items: added });
    }
  }

  return {
    isBootstrap,
    nextState: {
      version: 1,
      updatedAt: nowIso,
      sources: nextSources,
    },
    findings,
    errors,
  };
}

export function formatMarkdownReport({ findings, errors, checkedCount, nowIso }) {
  const date = nowIso.slice(0, 10);
  const totalNew = findings.reduce((sum, f) => sum + f.items.length, 0);
  const lines = [
    `# Edda Watchlist Report (${date})`,
    '',
    `Detected **${totalNew}** new item(s) across **${findings.length}** source(s) (checked ${checkedCount} official sources; ${errors.length} fetch error(s)).`,
    '',
    '> Automated detection only. Verify primary vendor facts and archive sources before adding anything to `src/data/models.json`.',
    '',
  ];

  for (const { source, items } of findings) {
    lines.push(`## ${source.label} (\`${source.vendorId}\` · ${source.category})`);
    lines.push(`Source: ${source.url}`);
    lines.push('');
    for (const item of items) {
      const dateNote = item.date ? ` (${item.date})` : '';
      lines.push(`- [${item.title}](${item.url})${dateNote}`);
    }
    lines.push('');
  }

  if (errors.length > 0) {
    lines.push('## Fetch errors (kept previous state)');
    lines.push('');
    for (const { source, error } of errors) {
      lines.push(`- **${source.label}** (\`${source.id}\`): ${error}`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

async function fetchSource(source, timeoutMs = 15_000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(source.url, {
      headers: {
        'user-agent': USER_AGENT,
        accept: 'text/html,application/xhtml+xml,application/xml,application/json;q=0.9,*/*;q=0.8',
      },
      redirect: 'follow',
      signal: controller.signal,
    });
    if (!res.ok) {
      return { source, items: [], error: `HTTP ${res.status}` };
    }
    const body = await res.text();
    const items = extractItems(body, source);
    return { source, items, error: null };
  } catch (err) {
    return { source, items: [], error: err instanceof Error ? err.message : String(err) };
  } finally {
    clearTimeout(timer);
  }
}

function parseCliArgs(argv) {
  const args = {
    watchlist: DEFAULT_WATCHLIST,
    state: DEFAULT_STATE,
    reportOut: null,
    only: null,
    bootstrap: false,
    dryRun: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--bootstrap') args.bootstrap = true;
    else if (token === '--dry-run') args.dryRun = true;
    else if (token === '--state' && argv[i + 1]) args.state = resolve(argv[++i]);
    else if (token.startsWith('--state=')) args.state = resolve(token.slice(8));
    else if (token === '--watchlist' && argv[i + 1]) args.watchlist = resolve(argv[++i]);
    else if (token.startsWith('--watchlist=')) args.watchlist = resolve(token.slice(12));
    else if (token === '--report-out' && argv[i + 1]) args.reportOut = resolve(argv[++i]);
    else if (token.startsWith('--report-out=')) args.reportOut = resolve(token.slice(13));
    else if (token === '--only' && argv[i + 1]) args.only = new Set(argv[++i].split(',').filter(Boolean));
    else if (token.startsWith('--only=')) args.only = new Set(token.slice(7).split(',').filter(Boolean));
  }
  return args;
}

async function main() {
  const args = parseCliArgs(process.argv.slice(2));
  const watchlist = JSON.parse(readFileSync(args.watchlist, 'utf8'));
  const sources = args.only
    ? watchlist.sources.filter((s) => args.only.has(s.id))
    : watchlist.sources;

  const previousState =
    !args.bootstrap && existsSync(args.state)
      ? JSON.parse(readFileSync(args.state, 'utf8'))
      : null;

  const nowIso = new Date().toISOString();
  const scanResults = await Promise.all(sources.map((source) => fetchSource(source)));
  const { isBootstrap, nextState, findings, errors } = diffSnapshots(previousState, scanResults, nowIso);

  const totalItems = scanResults.reduce((sum, r) => sum + r.items.length, 0);
  const totalNew = findings.reduce((sum, f) => sum + f.items.length, 0);

  for (const r of scanResults) {
    if (r.error) {
      console.error(`[warn] ${r.source.id}: ${r.error}`);
    } else {
      console.log(`[ok]   ${r.source.id}: ${r.items.length} items`);
    }
  }

  if (!args.dryRun) {
    mkdirSync(dirname(args.state), { recursive: true });
    writeFileSync(args.state, JSON.stringify(nextState, null, 2) + '\n', 'utf8');
  }

  if (isBootstrap) {
    console.log(`\nBootstrapped watchlist baseline: ${sources.length - errors.length}/${sources.length} sources OK, ${totalItems} tracked items.`);
  } else {
    console.log(`\nWatchlist diff: ${totalNew} new item(s) across ${findings.length} source(s), ${errors.length} error(s).`);
  }

  if (args.reportOut && totalNew > 0) {
    const markdown = formatMarkdownReport({
      findings,
      errors,
      checkedCount: sources.length,
      nowIso,
    });
    mkdirSync(dirname(args.reportOut), { recursive: true });
    writeFileSync(args.reportOut, markdown, 'utf8');
    console.log(`Wrote report to ${args.reportOut}`);
  }

  // Emit GitHub Actions outputs when running inside GitHub Actions.
  if (process.env.GITHUB_OUTPUT) {
    const out = [
      `bootstrapped=${isBootstrap}`,
      `new_count=${totalNew}`,
      `source_count=${findings.length}`,
      `error_count=${errors.length}`,
    ].join('\n') + '\n';
    writeFileSync(process.env.GITHUB_OUTPUT, out, { flag: 'a' });
  }

  if (errors.length === sources.length) {
    process.exitCode = 1;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
