import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

import { nextNotice, splitNotices } from '../src/core/notices.ts';
import type { ModelCard } from '../src/core/types.ts';

const models: ModelCard[] = JSON.parse(readFileSync(resolve(import.meta.dirname, '../src/data/models.json'), 'utf8'));
const argon = models.find((model) => model.id === 'gemini-4-argon')!;

test('notices are divided at the given date and retain all source events', () => {
  const { upcoming, past } = splitNotices(models, '2026-12-13');
  assert.equal(upcoming.length, 25);
  assert.equal(past.length, 178);
  assert.ok(upcoming.every((item) => item.event.date >= '2026-12-13'));
  assert.ok(past.every((item) => item.event.date < '2026-12-13'));
  assert.ok(upcoming.every((item, index) => index === 0 || upcoming[index - 1].event.date <= item.event.date));
  assert.ok(past.every((item, index) => index === 0 || past[index - 1].event.date >= item.event.date));
  assert.deepEqual(upcoming.slice(0, 2).map(({ model, event }) => [model.id, event.kind]), [
    ['deepseek-v4-1-flash-1017', 'routed'],
    ['gemini-4-argon', 'routed'],
  ]);
});

test('the effective date is inclusive and the first same-day notice stays first', () => {
  const { upcoming, past } = splitNotices([argon], '2026-12-15');
  assert.deepEqual(upcoming.map(({ event }) => event.kind), ['routed', 'removed']);
  assert.ok(past.every(({ event }) => event.date < '2026-12-15'));
  assert.equal(nextNotice(argon, '2026-12-15')?.kind, 'routed');
  assert.equal(nextNotice(argon, '2026-12-16'), undefined);
});

test('service and vendor filters combine without altering notices', () => {
  const { upcoming, past } = splitNotices(models, '2026-12-13', { vendorId: 'google', service: 'api' });
  assert.equal(upcoming.length + past.length, 20);
  assert.ok([...upcoming, ...past].every(({ model, event }) => model.vendorId === 'google' && event.surface === 'api'));
  assert.deepEqual(splitNotices(models, '2026-12-13', { vendorId: 'google', service: 'open-weights' }), {
    upcoming: [], past: [],
  });
});

test('empty input and a model without lifecycle events return no notices', () => {
  assert.deepEqual(splitNotices([], '2026-12-13'), { upcoming: [], past: [] });
  const noEvents = models.find((model) => !model.lifecycleEvents?.length)!;
  assert.equal(nextNotice(noEvents, '2026-12-13'), undefined);
  assert.deepEqual(splitNotices([noEvents], '2026-12-13'), { upcoming: [], past: [] });
});
