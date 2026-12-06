import assert from 'node:assert/strict';
import test from 'node:test';

import { DEFAULT_FILTER } from '../src/core/filter.ts';
import { decodeUrlState, encodeUrlState } from '../src/core/urlState.ts';

test('URL state round-trips filters, timeline mode, and compare models cleanly', () => {
  const valid = new Set(['claude-sonnet-4', 'claude-sonnet-5-5', 'gemini-4-neon']);
  const encoded = encodeUrlState({
    filter: {
      ...DEFAULT_FILTER,
      query: 'sonnet',
      vendorId: 'anthropic',
      weights: 'proprietary',
    },
    compareA: 'claude-sonnet-4',
    compareB: 'claude-sonnet-5-5',
    timelineFocus: 'claude-sonnet',
    timelineMode: 'unified',
    autoScrollTarget: null,
  });
  const decoded = decodeUrlState(encoded, valid, { compareA: 'gemini-4-neon', compareB: 'claude-sonnet-5-5' });
  assert.equal(decoded.filter.query, 'sonnet');
  assert.equal(decoded.filter.vendorId, 'anthropic');
  assert.equal(decoded.compareA, 'claude-sonnet-4');
  assert.equal(decoded.compareB, 'claude-sonnet-5-5');
  assert.equal(decoded.timelineFocus, 'claude-sonnet');
  assert.equal(decoded.timelineMode, 'unified');
  assert.equal(decoded.autoScrollTarget, 'compare');
});

test('Plain section anchor hashes fall back to default state', () => {
  const valid = new Set(['m1', 'm2']);
  const decoded = decodeUrlState('#timeline', valid, { compareA: 'm1', compareB: 'm2' });
  assert.equal(decoded.compareA, 'm1');
  assert.equal(decoded.compareB, 'm2');
  assert.equal(decoded.filter.vendorId, 'all');
  assert.equal(decoded.timelineMode, 'lanes');
  assert.equal(decoded.autoScrollTarget, null);
});
