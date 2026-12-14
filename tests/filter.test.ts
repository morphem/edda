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
  assert.equal(filter({})[0].id, 'gpt-6-3-astra');
  assert.equal(filter({ featured: true }).length, 7);
  assert.ok(filter({ featured: true }).some((model) => model.id === 'grok-4-7'));
  assert.equal(filter({ status: 'current' }).length, 23);
  assert.equal(filter({ status: 'legacy' }).length, 47);
  assert.equal(filter({ status: 'deprecated' }).length, 25);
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
  assert.equal(filter({ notices: 'any' }).length, 51);
  assert.equal(filter({ notices: 'upcoming' }).length, 17);
  assert.equal(filter({ notices: 'upcoming', status: 'legacy' }).length, 10);
  assert.equal(filter({ notices: 'upcoming' }, '2026-12-15').length, 17);
  assert.equal(filter({ notices: 'upcoming' }, '2026-12-16').length, 16);
  assert.deepEqual(filter({ notices: 'upcoming' }, '2027-05-24'), []);
});
