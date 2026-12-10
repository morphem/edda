import type {
  CapabilitySupport,
  CapabilityTrackKey,
  ModelCard,
  VendorBenchmark,
} from './types.ts';

export const CAPABILITY_TRACK_ORDER: readonly CapabilityTrackKey[] = [
  'reasoningEffortControl',
  'nativeMultimodalVision',
  'nativeAudioOrVideo',
  'agenticComputerUse',
  'autonomousCoding',
  'longContext1M',
  'structuredToolUse',
  'openWeights',
];

export const CAPABILITY_TRACK_LABELS: Record<CapabilityTrackKey, string> = {
  reasoningEffortControl: 'Configurable reasoning effort',
  nativeMultimodalVision: 'Native vision & PDF input',
  nativeAudioOrVideo: 'Native audio or video input',
  agenticComputerUse: 'Agentic computer / GUI use',
  autonomousCoding: 'Long-horizon coding agent',
  longContext1M: '1M+ token context window',
  structuredToolUse: 'Structured tool & function calling',
  openWeights: 'Open-weights release',
};

const SUPPORT_RANK: Record<CapabilitySupport, number> = {
  absent: 0,
  preview: 1,
  supported: 2,
};

export function parseIsoDateMs(isoDate: string): number {
  const timestamp = Date.parse(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(timestamp)) {
    throw new Error(`Invalid ISO date: ${isoDate}`);
  }
  return timestamp;
}

export function sortChronological(models: readonly ModelCard[]): ModelCard[] {
  return [...models].sort((a, b) => {
    const diff = parseIsoDateMs(a.releaseDate) - parseIsoDateMs(b.releaseDate);
    return diff !== 0 ? diff : a.name.localeCompare(b.name);
  });
}

export function sortNewestFirst(models: readonly ModelCard[]): ModelCard[] {
  return sortChronological(models).reverse();
}

export function formatElapsedSpan(earlierIso: string, laterIso: string): string {
  const start = parseIsoDateMs(earlierIso);
  const end = parseIsoDateMs(laterIso);
  const days = Math.round(Math.abs(end - start) / 86_400_000);
  if (days === 0) return 'Same day';
  if (days < 45) return `${days} days`;
  const months = Math.round(days / 30.4375);
  if (months < 24) return `${months} month${months === 1 ? '' : 's'}`;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  if (rem === 0) return `${years} year${years === 1 ? '' : 's'}`;
  return `${years} yr ${rem} mo`;
}

export function formatTokens(tokens: number | null): string {
  if (tokens == null) return 'Undisclosed';
  if (tokens >= 1_000_000) {
    const m = tokens / 1_000_000;
    return `${Number.isInteger(m) ? m : m.toFixed(1)}M`;
  }
  if (tokens >= 1_000) {
    const k = tokens / 1_000;
    return `${Number.isInteger(k) ? k : k.toFixed(0)}K`;
  }
  return String(tokens);
}

export function getLineageChain(models: readonly ModelCard[], modelId: string): ModelCard[] {
  const byId = new Map(models.map((m) => [m.id, m]));
  const start = byId.get(modelId);
  if (!start) return [];

  // Walk backwards to the oldest ancestor.
  const seen = new Set<string>();
  const ancestors: ModelCard[] = [];
  let cursor: ModelCard | undefined = start;
  while (cursor && !seen.has(cursor.id)) {
    seen.add(cursor.id);
    ancestors.unshift(cursor);
    cursor = cursor.predecessorId ? byId.get(cursor.predecessorId) : undefined;
  }

  // Walk forward to descendants (preferring chronological order if branches exist).
  const childrenByParent = new Map<string, ModelCard[]>();
  for (const model of sortChronological(models)) {
    if (!model.predecessorId) continue;
    const list = childrenByParent.get(model.predecessorId) ?? [];
    list.push(model);
    childrenByParent.set(model.predecessorId, list);
  }

  const descendants: ModelCard[] = [];
  const queue = [...(childrenByParent.get(start.id) ?? [])];
  while (queue.length > 0) {
    const next = queue.shift()!;
    if (seen.has(next.id)) continue;
    seen.add(next.id);
    descendants.push(next);
    for (const child of childrenByParent.get(next.id) ?? []) {
      queue.push(child);
    }
  }

  // Branches (for example Astra and Sol tiers) interleave by date, so elapsed spans never run backwards.
  return [...ancestors, ...sortChronological(descendants)];
}

export interface CapabilityDelta {
  key: CapabilityTrackKey;
  label: string;
  base: CapabilitySupport;
  target: CapabilitySupport;
  direction: 'gained' | 'unchanged' | 'lost';
}

export interface BenchmarkDelta {
  name: string;
  unit: VendorBenchmark['unit'];
  baseValue: number;
  targetValue: number;
  delta: number;
  baseMode?: string;
  targetMode?: string;
}

export interface GenerationDiff {
  base: ModelCard;
  target: ModelCard;
  elapsedLabel: string;
  elapsedDays: number;
  sameFamily: boolean;
  sameVendor: boolean;
  contextRatio: number | null;
  outputRatio: number | null;
  capabilityDeltas: CapabilityDelta[];
  unlockedCapabilities: CapabilityDelta[];
  sharedBenchmarks: BenchmarkDelta[];
  newModalitiesIn: string[];
  newModalitiesOut: string[];
}

export function compareModels(first: ModelCard, second: ModelCard): GenerationDiff {
  // Always orient base = earlier release, target = later release when dates differ.
  const firstMs = parseIsoDateMs(first.releaseDate);
  const secondMs = parseIsoDateMs(second.releaseDate);
  const [base, target] = firstMs <= secondMs ? [first, second] : [second, first];

  const elapsedDays = Math.round((parseIsoDateMs(target.releaseDate) - parseIsoDateMs(base.releaseDate)) / 86_400_000);
  const contextRatio =
    base.specs.contextWindowTokens && target.specs.contextWindowTokens
      ? target.specs.contextWindowTokens / base.specs.contextWindowTokens
      : null;
  const outputRatio =
    base.specs.maxOutputTokens && target.specs.maxOutputTokens
      ? target.specs.maxOutputTokens / base.specs.maxOutputTokens
      : null;

  const capabilityDeltas: CapabilityDelta[] = CAPABILITY_TRACK_ORDER.map((key) => {
    const baseSupport = base.capabilityTracks[key];
    const targetSupport = target.capabilityTracks[key];
    const diff = SUPPORT_RANK[targetSupport] - SUPPORT_RANK[baseSupport];
    const direction = diff > 0 ? 'gained' : diff < 0 ? 'lost' : 'unchanged';
    return {
      key,
      label: CAPABILITY_TRACK_LABELS[key],
      base: baseSupport,
      target: targetSupport,
      direction,
    };
  });

  const baseBenchByName = new Map(base.benchmarks.map((b) => [normalizeBenchKey(b.name), b]));
  const sharedBenchmarks: BenchmarkDelta[] = [];
  for (const targetBench of target.benchmarks) {
    const baseBench = baseBenchByName.get(normalizeBenchKey(targetBench.name));
    if (!baseBench || baseBench.unit !== targetBench.unit) continue;
    sharedBenchmarks.push({
      name: targetBench.name,
      unit: targetBench.unit,
      baseValue: baseBench.value,
      targetValue: targetBench.value,
      delta: Number((targetBench.value - baseBench.value).toFixed(1)),
      baseMode: baseBench.mode,
      targetMode: targetBench.mode,
    });
  }

  const baseIn = new Set(base.specs.modalitiesIn);
  const baseOut = new Set(base.specs.modalitiesOut);

  return {
    base,
    target,
    elapsedLabel: formatElapsedSpan(base.releaseDate, target.releaseDate),
    elapsedDays,
    sameFamily: base.familyId === target.familyId,
    sameVendor: base.vendorId === target.vendorId,
    contextRatio,
    outputRatio,
    capabilityDeltas,
    unlockedCapabilities: capabilityDeltas.filter((item) => item.direction === 'gained'),
    sharedBenchmarks,
    newModalitiesIn: target.specs.modalitiesIn.filter((m) => !baseIn.has(m)),
    newModalitiesOut: target.specs.modalitiesOut.filter((m) => !baseOut.has(m)),
  };
}

function normalizeBenchKey(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '');
}

export interface TimelinePoint {
  model: ModelCard;
  xFraction: number;
  laneIndex: number;
}

export function computeTimelineLayout(
  models: readonly ModelCard[],
  lanes: readonly string[],
): { minDate: string; maxDate: string; points: TimelinePoint[] } {
  const ordered = sortChronological(models);
  if (ordered.length === 0) {
    return { minDate: '2024-01-01', maxDate: '2026-12-06', points: [] };
  }
  const minMs = parseIsoDateMs(ordered[0].releaseDate);
  const maxMs = parseIsoDateMs(ordered[ordered.length - 1].releaseDate);
  const span = Math.max(maxMs - minMs, 86_400_000);
  const laneLookup = new Map(lanes.map((id, idx) => [id, idx]));

  const points: TimelinePoint[] = ordered.map((model) => ({
    model,
    xFraction: (parseIsoDateMs(model.releaseDate) - minMs) / span,
    laneIndex: laneLookup.get(model.vendorId) ?? 0,
  }));

  return {
    minDate: ordered[0].releaseDate,
    maxDate: ordered[ordered.length - 1].releaseDate,
    points,
  };
}
