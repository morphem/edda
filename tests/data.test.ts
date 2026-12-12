import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

import { compareModels, getLineageChain } from '../src/core/evolution.ts';
import type { ArchiveManifest, ModelCard } from '../src/core/types.ts';

const ROOT = resolve(import.meta.dirname, '..');
const models: ModelCard[] = JSON.parse(readFileSync(resolve(ROOT, 'src/data/models.json'), 'utf8'));
const manifest: ArchiveManifest = JSON.parse(
  readFileSync(resolve(ROOT, 'src/data/archive-manifest.json'), 'utf8'),
);

test('catalog covers 65 models across all 10 independent labs with 65/65 archived sources and 27 Kvasir keys', () => {
  assert.equal(models.length, 65);
  const vendors = new Set(models.map((m) => m.vendorId));
  assert.deepEqual(
    [...vendors].sort(),
    ['anthropic', 'deepseek', 'google', 'meta', 'minimax', 'moonshot', 'openai', 'qwen', 'xai', 'zhipu'],
  );

  const kvasirKeys = models.filter((m) => Boolean(m.kvasirKey));
  assert.equal(kvasirKeys.length, 27);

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
    ['claude-3-7-sonnet', 'claude-sonnet-4-5', 'claude-sonnet-4-6', 'claude-sonnet-5', 'claude-sonnet-5-5'],
  );

  const opusChain = getLineageChain(models, 'claude-opus-5-5');
  assert.deepEqual(
    opusChain.map((m) => m.id),
    ['claude-opus-4', 'claude-opus-4-6', 'claude-opus-5', 'claude-opus-5-5'],
  );

  const diff = compareModels(sonnetChain[2], sonnetChain[4]);
  assert.equal(diff.base.id, 'claude-sonnet-4-6');
  assert.equal(diff.target.id, 'claude-sonnet-5-5');
  assert.ok(diff.elapsedDays > 200);
  assert.ok(diff.unlockedCapabilities.length >= 1);
});

test('OpenAI, Gemini, Grok, GLM, and Kimi lineages stay chronological', () => {
  const gptChain = getLineageChain(models, 'gpt-6-3-astra');
  assert.equal(gptChain[0].id, 'gpt-4o');
  assert.equal(gptChain[gptChain.length - 1].id, 'gpt-6-3-astra');
  for (let i = 1; i < gptChain.length; i += 1) {
    assert.ok(gptChain[i - 1].releaseDate <= gptChain[i].releaseDate, `${gptChain[i].id} out of order`);
  }

  const geminiChain = getLineageChain(models, 'gemini-4-neon');
  assert.deepEqual(
    geminiChain.map((m) => m.id),
    ['gemini-2-5-pro', 'gemini-3-pro', 'gemini-3-1-pro', 'gemini-4-argon', 'gemini-4-carbon', 'gemini-4-neon'],
  );
  const hydrogenChain = getLineageChain(models, 'gemini-4-hydrogen');
  assert.equal(hydrogenChain[hydrogenChain.length - 1].id, 'gemini-4-hydrogen');
  assert.equal(hydrogenChain[hydrogenChain.length - 2].id, 'gemini-4-carbon');

  const grokChain = getLineageChain(models, 'grok-4-7');
  assert.deepEqual(grokChain.map((m) => m.id), ['grok-3', 'grok-4', 'grok-4-6', 'grok-4-7']);

  const glmChain = getLineageChain(models, 'glm-5-4');
  assert.deepEqual(glmChain.map((m) => m.id), ['glm-5', 'glm-5-2', 'glm-5-3', 'glm-5-4']);

  const kimiChain = getLineageChain(models, 'kimi-k3-1-pro');
  assert.deepEqual(kimiChain.map((m) => m.id), ['kimi-k2-5', 'kimi-k3', 'kimi-k3-1-pro']);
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
