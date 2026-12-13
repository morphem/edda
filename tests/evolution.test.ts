import assert from 'node:assert/strict';
import test from 'node:test';

import {
  compareModels,
  computeTimelineLayout,
  formatElapsedSpan,
  formatTokens,
  getLineageChain,
} from '../src/core/evolution.ts';
import { DEFAULT_FILTER, filterModels } from '../src/core/filter.ts';
import { buildComparePresets } from '../src/ui/comparator.ts';
import type { ModelCard } from '../src/core/types.ts';

function sampleModel(overrides: Partial<ModelCard>): ModelCard {
  return {
    id: 'test-v1',
    name: 'Test Model v1',
    shortName: 'Test v1',
    vendorId: 'anthropic',
    familyId: 'test-family',
    familyName: 'Test Family',
    generation: '1.0',
    predecessorId: null,
    releaseDate: '2025-02-01',
    cardDate: '2025-02-01',
    status: 'legacy',
    featured: false,
    summary: 'Sample summary for testing core evolution behavior across model cards.',
    releaseHighlight: 'Baseline reasoning release.',
    specs: {
      architectureType: 'undisclosed',
      architectureDetails: 'Undisclosed transformer architecture.',
      parametersDisclosed: false,
      parametersTotalBillions: null,
      parametersActiveBillions: null,
      parametersLabel: 'Undisclosed',
      weights: 'proprietary',
      license: 'Commercial API',
      contextWindowTokens: 200_000,
      contextLabel: '200K tokens',
      maxOutputTokens: 64_000,
      outputLabel: '64K tokens',
      knowledgeCutoff: '2024-11',
      modalitiesIn: ['text', 'image'],
      modalitiesOut: ['text'],
      reasoningMode: 'hybrid-toggle',
      reasoningNote: 'Extended thinking toggle.',
      trainingDisclosure: 'undisclosed',
      trainingNotes: ['Pre-training details undisclosed.'],
    },
    capabilityTracks: {
      reasoningEffortControl: 'preview',
      nativeMultimodalVision: 'supported',
      nativeAudioOrVideo: 'absent',
      agenticComputerUse: 'preview',
      autonomousCoding: 'preview',
      longContext1M: 'absent',
      structuredToolUse: 'supported',
      openWeights: 'absent',
    },
    milestones: [
      { area: 'reasoning', title: 'Hybrid thinking', detail: 'Introduced toggleable thinking.', kind: 'new' },
      { area: 'coding', title: 'Agentic edits', detail: 'Multi-file repository editing.', kind: 'upgraded' },
    ],
    deltaFromPredecessor: [],
    safety: {
      framework: 'Test RSP',
      level: 'ASL-2',
      findings: ['Baseline safety evaluation passed.'],
      limitations: ['Occasional over-thinking on short queries.'],
    },
    benchmarks: [{ name: 'SWE-bench Verified', value: 62.3, unit: '%', mode: 'Standard' }],
    source: {
      cardType: 'system-card-pdf',
      primaryUrl: 'https://example.com/v1.pdf',
      primaryLabel: 'Test v1 System Card PDF',
      secondaryUrls: [],
      verifiedAt: '2026-12-06',
    },
    ...overrides,
  };
}

test('formatElapsedSpan produces readable months and days', () => {
  assert.equal(formatElapsedSpan('2025-02-01', '2025-11-01'), '9 months');
  assert.equal(formatElapsedSpan('2025-02-01', '2025-02-15'), '14 days');
  assert.equal(formatElapsedSpan('2024-05-01', '2026-05-01'), '2 years');
});

test('formatTokens formats thousands, millions, and undisclosed cleanly', () => {
  assert.equal(formatTokens(null), 'Undisclosed');
  assert.equal(formatTokens(128_000), '128K');
  assert.equal(formatTokens(1_000_000), '1M');
  assert.equal(formatTokens(2_000_000), '2M');
});

test('compareModels always orients earlier -> later and computes unlocks and groups vendor results', () => {
  const v1 = sampleModel({ id: 'sonnet-a', name: 'Sonnet A', releaseDate: '2025-02-24' });
  const v2 = sampleModel({
    id: 'sonnet-b',
    name: 'Sonnet B',
    predecessorId: 'sonnet-a',
    releaseDate: '2025-11-24',
    specs: {
      ...v1.specs,
      contextWindowTokens: 1_000_000,
      contextLabel: '1M tokens',
      modalitiesIn: ['text', 'image', 'pdf'],
    },
    capabilityTracks: {
      ...v1.capabilityTracks,
      reasoningEffortControl: 'supported',
      longContext1M: 'supported',
    },
    benchmarks: [{ name: 'SWE-bench Verified', value: 78.5, unit: '%', mode: 'High effort' }],
  });

  // Pass reversed order to verify automatic chronological orientation
  const diff = compareModels(v2, v1);
  assert.equal(diff.base.id, 'sonnet-a');
  assert.equal(diff.target.id, 'sonnet-b');
  assert.equal(diff.elapsedLabel, '9 months');
  assert.equal(diff.contextRatio, 5);
  assert.deepEqual(diff.newModalitiesIn, ['pdf']);
  assert.equal(diff.unlockedCapabilities.length, 2);
  assert.equal(diff.sharedBenchmarks.length, 1);
  assert.deepEqual(diff.sharedBenchmarks[0].base, v1.benchmarks);
  assert.deepEqual(diff.sharedBenchmarks[0].target, v2.benchmarks);
});

test('release pairs follow parent links across branches and same-day releases', () => {
  const parent = sampleModel({ id: 'p' });
  const a = sampleModel({ id: 'a', predecessorId: 'p' });
  const b = sampleModel({ id: 'b', predecessorId: 'p', releaseDate: '2025-02-02' });
  const pairs = buildComparePresets([parent, a, b]);
  assert.deepEqual(pairs.map((pair) => [pair.baseId, pair.targetId]), [['p', 'b'], ['p', 'a']]);
  assert.equal(compareModels(a, parent).base, parent);
});

test('benchmark groups preserve repeated modes and notes without merging different units or versions', () => {
  const v1 = sampleModel({});
  const run = v1.benchmarks[0];
  v1.benchmarks.push({ ...run, mode: 'With tools', note: 'Second run' });
  const v2 = sampleModel({
    id: 'test-v2',
    releaseDate: '2025-03-01',
    benchmarks: [{ ...run, unit: 'score' }, { ...run, name: run.name + '+' }],
  });
  assert.deepEqual(compareModels(v1, v2).sharedBenchmarks, []);
  v2.benchmarks.push(run, { ...run, mode: undefined });
  assert.deepEqual(compareModels(v2, v1).sharedBenchmarks, [
    { name: run.name, base: v1.benchmarks, target: v2.benchmarks.slice(2) },
  ]);
});

test('getLineageChain walks both ancestors and descendants in chronological order', () => {
  const a = sampleModel({ id: 'm1', releaseDate: '2024-06-01', predecessorId: null });
  const b = sampleModel({ id: 'm2', releaseDate: '2025-02-01', predecessorId: 'm1' });
  const c = sampleModel({ id: 'm3', releaseDate: '2025-11-01', predecessorId: 'm2' });
  const chain = getLineageChain([c, a, b], 'm2');
  assert.deepEqual(chain.map((m) => m.id), ['m1', 'm2', 'm3']);
});

test('filterModels and computeTimelineLayout work consistently', () => {
  const m1 = sampleModel({ id: 'a1', vendorId: 'anthropic', releaseDate: '2024-05-01' });
  const m2 = sampleModel({
    id: 'c1',
    name: 'DeepSeek R1',
    vendorId: 'deepseek',
    releaseDate: '2025-01-20',
    specs: { ...m1.specs, weights: 'open-weights', license: 'MIT' },
  });
  assert.equal(filterModels([m1, m2], { ...DEFAULT_FILTER, vendorId: 'deepseek' }).length, 1);
  assert.equal(filterModels([m1, m2], { ...DEFAULT_FILTER, query: 'deepseek' }).length, 1);
  const layout = computeTimelineLayout([m1, m2], ['anthropic', 'deepseek']);
  assert.equal(layout.points[0].xFraction, 0);
  assert.equal(layout.points[1].xFraction, 1);
  assert.equal(layout.points[1].laneIndex, 1);
});
