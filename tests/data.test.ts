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

test('catalog covers 43 models across all 10 independent labs with 43/43 archived sources and 22 Kvasir keys', () => {
  assert.equal(models.length, 43);
  const vendors = new Set(models.map((m) => m.vendorId));
  assert.deepEqual(
    [...vendors].sort(),
    ['anthropic', 'deepseek', 'google', 'meta', 'minimax', 'moonshot', 'openai', 'qwen', 'xai', 'zhipu'],
  );

  const kvasirKeys = models.filter((m) => Boolean(m.kvasirKey));
  assert.equal(kvasirKeys.length, 22);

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
    ['claude-3-7-sonnet', 'claude-sonnet-4-6', 'claude-sonnet-5-5'],
  );

  const opusChain = getLineageChain(models, 'claude-opus-5-5');
  assert.deepEqual(
    opusChain.map((m) => m.id),
    ['claude-opus-4', 'claude-opus-4-6', 'claude-opus-5', 'claude-opus-5-5'],
  );

  const diff = compareModels(sonnetChain[1], sonnetChain[2]);
  assert.equal(diff.base.id, 'claude-sonnet-4-6');
  assert.equal(diff.target.id, 'claude-sonnet-5-5');
  assert.ok(diff.elapsedDays > 200);
  assert.ok(diff.unlockedCapabilities.length >= 1);
});

test('OpenAI, Gemini, Grok, GLM, and Kimi lineages stay chronological', () => {
  const gptChain = getLineageChain(models, 'gpt-6-2-astra');
  assert.equal(gptChain[0].id, 'gpt-4o');
  assert.equal(gptChain[gptChain.length - 1].id, 'gpt-6-2-astra');

  const geminiChain = getLineageChain(models, 'gemini-4-neon');
  assert.deepEqual(
    geminiChain.map((m) => m.id),
    ['gemini-2-5-pro', 'gemini-3-8-flash', 'gemini-4-argon', 'gemini-4-carbon', 'gemini-4-neon'],
  );
  const hydrogenChain = getLineageChain(models, 'gemini-4-hydrogen');
  assert.equal(hydrogenChain[hydrogenChain.length - 1].id, 'gemini-4-hydrogen');
  assert.equal(hydrogenChain[hydrogenChain.length - 2].id, 'gemini-4-carbon');

  const grokChain = getLineageChain(models, 'grok-4-7');
  assert.deepEqual(grokChain.map((m) => m.id), ['grok-3', 'grok-4', 'grok-4-7']);

  const glmChain = getLineageChain(models, 'glm-5-4');
  assert.deepEqual(glmChain.map((m) => m.id), ['glm-5', 'glm-5-3', 'glm-5-4']);

  const kimiChain = getLineageChain(models, 'kimi-k3-1-pro');
  assert.deepEqual(kimiChain.map((m) => m.id), ['kimi-k2-5', 'kimi-k3-1-pro']);
});

test('lifecycle notices are dated, sourced, and point to cataloged replacements', () => {
  const withNotice = models.filter((m) => m.lifecycle);
  assert.ok(withNotice.length >= 5);
  for (const model of withNotice) {
    const lc = model.lifecycle!;
    assert.notEqual(model.status, 'current', `${model.id} has a lifecycle notice but status current`);
    assert.match(lc.effectiveDate, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(lc.verifiedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(lc.sourceUrl.startsWith('https://'), `${model.id} lifecycle source must be HTTPS`);
    if (lc.replacementId) {
      const replacement = models.find((m) => m.id === lc.replacementId);
      assert.ok(replacement, `${model.id} replacement ${lc.replacementId} missing`);
      assert.ok(replacement.releaseDate > model.releaseDate, `${model.id} replacement must be newer`);
    }
  }
  assert.equal(models.find((m) => m.id === 'gemini-4-argon')?.lifecycle?.replacementId, 'gemini-4-carbon');
});
