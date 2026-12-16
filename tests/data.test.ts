import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

import { compareModels, getLineageBranches, getLineageChain, groupReleases } from '../src/core/evolution.ts';
import type { ArchiveManifest, ModelCard } from '../src/core/types.ts';

const ROOT = resolve(import.meta.dirname, '..');
const models: ModelCard[] = JSON.parse(readFileSync(resolve(ROOT, 'src/data/models.json'), 'utf8'));
const manifest: ArchiveManifest = JSON.parse(
  readFileSync(resolve(ROOT, 'src/data/archive-manifest.json'), 'utf8'),
);

test('catalog covers 155 models across all 10 independent labs with 155/155 archived sources and 28 Kvasir keys', () => {
  assert.equal(models.length, 155);
  const vendors = new Set(models.map((m) => m.vendorId));
  assert.deepEqual(
    [...vendors].sort(),
    ['anthropic', 'deepseek', 'google', 'meta', 'minimax', 'moonshot', 'openai', 'qwen', 'xai', 'zhipu'],
  );

  const kvasirKeys = models.filter((m) => Boolean(m.kvasirKey));
  assert.equal(kvasirKeys.length, 28);

  for (const model of models) {
    const entry = manifest.entries[model.id];
    assert.ok(entry, `Missing archive manifest entry for ${model.id}`);
    assert.equal(entry.status, 'archived', `Expected archived status for ${model.id}`);
    assert.match(entry.sha256, /^[a-f0-9]{64}$/);
  }
});

test('Claude Sonnet and Opus lineages compare cleanly across months', () => {
  const sonnetChain = getLineageChain(models, 'claude-sonnet-5-5');
  assert.deepEqual(
    sonnetChain.map((m) => m.id),
    [
      'claude-3-sonnet',
      'claude-3-5-sonnet-june',
      'claude-3-5-sonnet',
      'claude-3-7-sonnet',
      'claude-sonnet-4',
      'claude-sonnet-4-5',
      'claude-sonnet-4-6',
      'claude-sonnet-5',
      'claude-sonnet-5-5',
    ],
  );

  const opusChain = getLineageChain(models, 'claude-opus-5-5');
  assert.deepEqual(
    opusChain.map((m) => m.id),
    [
      'claude-3-opus',
      'claude-opus-4',
      'claude-opus-4-1',
      'claude-opus-4-5',
      'claude-opus-4-6',
      'claude-opus-4-7',
      'claude-opus-4-8',
      'claude-opus-5',
      'claude-opus-5-5',
    ],
  );

  const diff = compareModels(sonnetChain[6], sonnetChain[8]);
  assert.equal(diff.base.id, 'claude-sonnet-4-6');
  assert.equal(diff.target.id, 'claude-sonnet-5-5');
  assert.ok(diff.elapsedDays > 200);
  assert.ok(diff.unlockedCapabilities.length >= 1);
});

test('OpenAI, Gemini, Grok, GLM, and Kimi lineages stay chronological', () => {
  const gptChain = getLineageChain(models, 'gpt-6-3-astra');
  assert.equal(gptChain[0].id, 'gpt-4');
  assert.equal(gptChain[1].id, 'gpt-4o');
  assert.equal(gptChain[gptChain.length - 1].id, 'gpt-6-3-astra');
  assert.ok(gptChain.some((m) => m.id === 'openai-o1'));
  assert.ok(gptChain.some((m) => m.id === 'gpt-5-1-thinking'));
  assert.ok(gptChain.some((m) => m.id === 'gpt-5-2-thinking'));
  assert.ok(gptChain.some((m) => m.id === 'gpt-5-4-thinking'));
  for (let i = 1; i < gptChain.length; i += 1) {
    assert.ok(gptChain[i - 1].releaseDate <= gptChain[i].releaseDate, `${gptChain[i].id} out of order`);
  }

  const geminiChain = getLineageChain(models, 'gemini-4-neon');
  assert.deepEqual(
    geminiChain.map((m) => m.id),
    ['gemini-1-0-pro', 'gemini-1-5-pro', 'gemini-2-5-pro', 'gemini-3-pro', 'gemini-3-1-pro', 'gemini-4-argon', 'gemini-4-carbon', 'gemini-4-neon'],
  );
  const hydrogenChain = getLineageChain(models, 'gemini-4-hydrogen');
  assert.equal(hydrogenChain[hydrogenChain.length - 1].id, 'gemini-4-hydrogen');
  assert.equal(hydrogenChain[hydrogenChain.length - 2].id, 'gemini-4-carbon');

  const flashChain = getLineageChain(models, 'gemini-3-8-flash');
  assert.deepEqual(
    flashChain.map((m) => m.id),
    [
      'gemini-1-0-pro',
      'gemini-1-5-pro',
      'gemini-2-0-flash',
      'gemini-2-5-flash',
      'gemini-3-flash',
      'gemini-3-5-flash',
      'gemini-3-6-flash',
      'gemini-3-7-flash',
      'gemini-3-8-flash',
    ],
  );

  const grokChain = getLineageChain(models, 'grok-4-7');
  assert.deepEqual(grokChain.map((m) => m.id), ['grok-3', 'grok-4', 'grok-4-1', 'grok-4-20', 'grok-4-5', 'grok-4-6', 'grok-4-7']);

  const glmChain = getLineageChain(models, 'glm-5-4');
  assert.deepEqual(
    glmChain.map((m) => m.id),
    ['glm-4-5', 'glm-4-6', 'glm-4-7', 'glm-5', 'glm-5-1', 'glm-5-2', 'glm-5-3', 'glm-5-4'],
  );

  const kimiChain = getLineageChain(models, 'kimi-k3-1-pro');
  assert.deepEqual(kimiChain.map((m) => m.id), ['kimi-k2-thinking', 'kimi-k2-5', 'kimi-k2-6', 'kimi-k3', 'kimi-k3-1-pro']);
});

test('availability history events are ordered, sourced, and point to cataloged replacements', () => {
  const withEvents = models.filter((m) => m.lifecycleEvents?.length);
  assert.ok(withEvents.length >= 5);
  for (const model of withEvents) {
    const events = model.lifecycleEvents!;
    for (let i = 0; i < events.length; i += 1) {
      const ev = events[i];
      assert.match(ev.date, /^\d{4}-\d{2}-\d{2}$/);
      if (i > 0) assert.ok(events[i - 1].date <= ev.date, `${model.id} events out of order`);
      assert.ok(ev.sourceUrl.startsWith('https://'), `${model.id} event source must be HTTPS`);
      if (ev.replacementId) {
        const replacement = models.find((m) => m.id === ev.replacementId);
        assert.ok(replacement, `${model.id} replacement ${ev.replacementId} missing`);
        assert.ok(replacement.releaseDate > model.releaseDate, `${model.id} replacement must be newer`);
      }
    }
  }
  const argon = models.find((m) => m.id === 'gemini-4-argon')!;
  const routed = argon.lifecycleEvents?.find((e) => e.kind === 'routed');
  assert.equal(routed?.date, '2026-12-15');
  assert.equal(routed?.replacementId, 'gemini-4-carbon');

  const gpt4o = models.find((m) => m.id === 'gpt-4o')!.lifecycleEvents ?? [];
  const chatgpt = gpt4o.filter((e) => e.surface === 'consumer-app').map((e) => `${e.date}:${e.kind}`);
  assert.ok(chatgpt.includes('2025-08-07:removed'), 'GPT-4o removal at the GPT-5 launch');
  assert.ok(chatgpt.includes('2025-08-12:restored'), 'GPT-4o restoration after user feedback');
  assert.ok(chatgpt.includes('2026-02-13:removed'), 'GPT-4o retirement from ChatGPT');
});

test('all paths follow real edges and each branch contains exactly the related models', () => {
  for (const model of models) {
    const { path, siblings, children } = getLineageBranches(models, model);
    assert.equal(path.at(-1), model);
    assert.ok(!path[0].predecessorId);
    for (const chain of [path, getLineageChain(models, model.id)]) {
      for (let i = 1; i < chain.length; i++) {
        assert.equal(chain[i].predecessorId, chain[i - 1].id, model.id);
      }
    }
    const ids = (list: ModelCard[]) => list.map((m) => m.id).sort();
    assert.deepEqual(ids(children), ids(models.filter((m) => m.predecessorId === model.id)));
    assert.deepEqual(ids(siblings), model.predecessorId
      ? ids(models.filter((m) => m !== model && m.predecessorId === model.predecessorId)) : []);
  }
  for (const [parent, a, b] of [
    ['gemini-4-carbon', 'gemini-4-hydrogen', 'gemini-4-neon'],
    ['gpt-5-6-sol', 'gpt-6-astra', 'gpt-6-sol'],
  ]) {
    const branches = (id: string) => getLineageBranches(models, models.find((m) => m.id === id)!);
    assert.deepEqual(branches(parent).children.map((m) => m.id), [a, b]);
    assert.deepEqual(branches(a).siblings.map((m) => m.id), [b]);
    assert.deepEqual(branches(b).siblings.map((m) => m.id), [a]);
  }
});

test('both monthly layouts preserve all releases, empty months and dense clusters', () => {
  for (const unified of [false, true]) {
    const groups = groupReleases(models, unified);
    assert.deepEqual(groups.flatMap((g) => g.releases.map((m) => m.id)).sort(), models.map((m) => m.id).sort());
    assert.equal(new Set(groups.map((g) => g.month + '/' + g.lab)).size, groups.length);
    for (const { releases, lab } of groups) {
      const dates = releases.map((m) => m.releaseDate);
      assert.deepEqual(dates, [...dates].sort());
      assert.ok(releases.every((m) => m.releaseDate.startsWith(dates[0].slice(0, 7))));
      assert.ok(releases.every((m) => lab === (unified ? 'all' : m.vendorId)));
    }
    const dense = Array.from({ length: 120 }, (_, i) => ({ ...models[0], id: String(i), releaseDate: '2025-12-01' }));
    const result = groupReleases([{ ...models[0], releaseDate: '2026-02-01' }, ...dense], unified);
    assert.deepEqual(result.map((g) => g.releases.length), [120, 1]);
    assert.equal(result[1].month - result[0].month, 2);
  }
});
