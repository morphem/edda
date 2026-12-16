import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { DEFAULT_FILTER, filterModels, type CatalogFilter } from '../src/core/filter.ts';
import type { ModelCard } from '../src/core/types.ts';

const models: ModelCard[] = JSON.parse(readFileSync(new URL('../src/data/models.json', import.meta.url), 'utf8'));
const filter = (fields: Partial<CatalogFilter>, date = '2026-12-13') =>
  filterModels(models, { ...DEFAULT_FILTER, ...fields }, date);

test('the default catalog includes every status and every editorial pick is reachable', () => {
  assert.equal(filter({}).length, models.length);
  assert.equal(filter({})[0].id, 'deepseek-v4-1-flash-1214');
  assert.equal(filter({ featured: true }).length, 7);
  assert.ok(filter({ featured: true }).some((model) => model.id === 'grok-4-7'));
  assert.equal(filter({ status: 'current' }).length, 34);
  assert.equal(filter({ status: 'legacy' }).length, 78);
  assert.equal(filter({ status: 'deprecated' }).length, 43);
});

test('family, status, lab and query narrow the same result set', () => {
  const fields = { vendorId: 'anthropic', familyId: 'claude-sonnet', status: 'legacy' } as const;
  assert.deepEqual(filter({ ...fields, query: 'SONNET-4-6' }).map((m) => m.id), ['claude-sonnet-4-6']);
  assert.deepEqual(filter({ ...fields, vendorId: 'google' }), []);
  for (const disclosure of ['detailed', 'partial', 'undisclosed'] as const) {
    assert.deepEqual(filter({ disclosure }), filter({}).filter((m) => m.specs.trainingDisclosure === disclosure));
  }
});

test('notice coverage is independent of model status and uses an inclusive UTC date', () => {
  assert.equal(filter({ notices: 'any' }).length, 70);
  assert.equal(filter({ notices: 'upcoming' }).length, 20);
  assert.equal(filter({ notices: 'upcoming', status: 'legacy' }).length, 12);
  assert.equal(filter({ notices: 'upcoming' }, '2026-12-15').length, 19);
  assert.equal(filter({ notices: 'upcoming' }, '2026-12-16').length, 18);
  assert.deepEqual(filter({ notices: 'upcoming' }, '2027-05-24').map((m) => m.id), ['gpt-live-1']);
  assert.deepEqual(filter({ notices: 'upcoming' }, '2027-06-02'), []);
});

test('official names, IDs and phone spellings put the requested model first', () => {
  for (const model of models) {
    for (const query of [model.name, model.id, model.name.replace(/[-.]/g, ' ')]) {
      assert.equal(filter({ query })[0]?.id, model.id, query);
    }
  }
});

test('name search tolerates reordered words, keeps version order and retains text hits', () => {
  for (const [query, id] of [
    ['sonnet 3.7', 'claude-3-7-sonnet'],
    ['opus 3', 'claude-3-opus'],
    ['gpt 4o', 'gpt-4o'],
    ['4o', 'gpt-4o'],
    ['ＧＰＴ 4o', 'gpt-4o'],
    ['gpt6astra', 'gpt-6-astra'],
    ['deepseek r1', 'deepseek-r1'],
  ]) assert.equal(filter({ query })[0]?.id, id, query);
  for (const query of ['gpt 4', 'gpt-4', 'gpt4']) {
    assert.notEqual(filter({ query })[0]?.id, 'gpt-5-4-thinking', query);
    assert.ok(['gpt-4', 'gpt-4-5', 'gpt-4-1', 'gpt-4o'].includes(filter({ query })[0]?.id ?? ''), query);
  }
  assert.equal(filter({ query: 'gpt 4o' }).length, filter({ query: 'gpt-4o' }).length);
  assert.ok(!filter({ query: 'gpt 1.5' }).some((m) => m.id === 'gpt-5-1-thinking'));
  assert.ok(!filter({ query: 'gpt 41' }).some((m) => m.id === 'gpt-4-1'));
  assert.ok(filter({ query: 'Gemini 2.5 Pro' }).some((m) => m.id === 'gemini-3-pro'));
  assert.deepEqual(filter({ query: 'gpt 4o', vendorId: 'anthropic' }), []);
});
