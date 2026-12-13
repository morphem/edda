import assert from 'node:assert/strict';
import test from 'node:test';

import { DEFAULT_FILTER } from '../src/core/filter.ts';
import { decodeUrlState, encodeUrlState } from '../src/core/urlState.ts';

const valid = new Set(['m1', 'm2', 'm3']);
const defaults = { compareA: 'm1', compareB: 'm2' };
const decode = (hash: string) => decodeUrlState(hash, valid, defaults, new Set(['claude-sonnet']));

test('catalog links preserve the search without the comparison defaults', () => {
  const state = decode('#view=catalog&q=sonnet&lab=anthropic&a=m1&b=m3');
  assert.equal(state.view, 'catalog');
  assert.equal(encodeUrlState(state), '#view=catalog&q=sonnet&lab=anthropic');
  assert.deepEqual(decode(encodeUrlState(state)).filter, state.filter);
  assert.equal(decode('#lab=openai').filter.vendorId, 'openai');
  assert.equal(decode('#lab=openai').view, 'catalog');
  assert.equal(decode('#q=sonnet').view, 'catalog');
  assert.equal(encodeUrlState(decode('#q=sonnet&a=m1&b=m3')), '#view=catalog&q=sonnet');
  assert.equal(encodeUrlState(decode('#q=sonnet&a=m1&b=m3&view=compare')), '#view=compare&a=m1&b=m3');
});

test('each view has its own URL and explicit intent takes priority', () => {
  for (const hash of ['#a=m3&b=m1', '#a=m3&b=m1&view=compare']) {
    assert.equal(encodeUrlState(decode(hash)), '#view=compare&a=m3&b=m1');
  }
  const changes = decode('#a=m3&b=m1&view=changes&lab=google&service=api');
  assert.deepEqual(changes.changes, { vendorId: 'google', service: 'api' });
  assert.equal(encodeUrlState(changes), '#view=changes&lab=google&service=api');
  assert.deepEqual(changes.filter, DEFAULT_FILTER);
  const timeline = decode('#view=timeline&a=m3&b=m1&focus=claude-sonnet&tl=unified');
  assert.equal(encodeUrlState(timeline), '#view=timeline&focus=claude-sonnet&tl=unified');
  assert.equal(decode('#focus=claude-sonnet').view, 'timeline');
});

test('legacy section links still open their intended views', () => {
  for (const view of ['catalog', 'timeline', 'compare', 'changes']) assert.equal(decode('#' + view).view, view);
  assert.equal(encodeUrlState(decode('#featured')), '#view=catalog&featured=1');
  assert.equal(decode('').view, 'catalog');
});

test('catalog links round-trip all filters and special characters', () => {
  const filter = {
    query: 'A & B + 1', vendorId: 'anthropic', familyId: 'claude-sonnet', status: 'legacy',
    featured: true, weights: 'proprietary', reasoning: 'adaptive-effort',
    notices: 'upcoming', disclosure: 'partial', sort: 'context',
  } as const;
  const hash = encodeUrlState({ ...decode(''), filter });
  assert.deepEqual(decode(hash).filter, filter);
  assert.equal(decode('#notices=any').filter.notices, 'any');
});

test('unknown filters and invalid pairs do not open empty views', () => {
  const state = decode('#view=unknown&lab=no&family=no&status=no&notices=no&disclosure=no&sort=no&a=m2&b=no');
  assert.equal(state.view, 'catalog');
  assert.deepEqual(state.filter, DEFAULT_FILTER);
  assert.equal(decode('#view=changes&service=no').changes.service, 'all');
  assert.equal(decode('#q=' + 'a'.repeat(100)).filter.query.length, 80);
});
