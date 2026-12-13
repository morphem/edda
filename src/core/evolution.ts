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

export function groupReleases(models: readonly ModelCard[], unified: boolean) {
  const groups = new Map<string, { month: number; lab: string; releases: ModelCard[] }>();
  for (const model of sortChronological(models)) {
    const date = new Date(parseIsoDateMs(model.releaseDate));
    const month = date.getUTCFullYear() * 12 + date.getUTCMonth();
    const lab = unified ? 'all' : model.vendorId;
    const key = month + '/' + lab;
    const group = groups.get(key);
    if (group) group.releases.push(model);
    else groups.set(key, { month, lab, releases: [model] });
  }
  return [...groups.values()];
}

export function getLineageBranches(models: readonly ModelCard[], model: ModelCard) {
  const byId = new Map(models.map((m) => [m.id, m]));
  const path: ModelCard[] = [];
  const seen = new Set<string>();
  let cursor: ModelCard | undefined = model;
  while (cursor && !seen.has(cursor.id)) {
    path.unshift(cursor);
    seen.add(cursor.id);
    cursor = cursor.predecessorId ? byId.get(cursor.predecessorId) : undefined;
  }
  const siblings = models.filter((m) =>
    model.predecessorId && m.predecessorId === model.predecessorId && m.id !== model.id);
  const children = models.filter((m) => m.predecessorId === model.id);
  return { path, siblings: sortChronological(siblings), children: sortChronological(children) };
}

// A linear chain ends at the first fork after the selected model.
export function getLineageChain(models: readonly ModelCard[], modelId: string): ModelCard[] {
  const start = models.find((m) => m.id === modelId);
  if (!start) return [];
  const { path } = getLineageBranches(models, start);
  const seen = new Set(path.map((m) => m.id));
  while (true) {
    const parent = path.at(-1)!;
    const children = models.filter((m) => m.predecessorId === parent.id);
    if (children.length !== 1 || seen.has(children[0].id)) return path;
    seen.add(children[0].id);
    path.push(children[0]);
  }
}

export interface CapabilityDelta {
  key: CapabilityTrackKey;
  label: string;
  base: CapabilitySupport;
  target: CapabilitySupport;
  direction: 'gained' | 'unchanged' | 'lost';
}

export interface BenchmarkGroup {
  name: string;
  base: VendorBenchmark[];
  target: VendorBenchmark[];
}

// Keep every run. A shared title and unit cannot establish equivalent test conditions.
function groupBenchmarks(base: VendorBenchmark[], target: VendorBenchmark[]): BenchmarkGroup[] {
  const groups = new Map<string, BenchmarkGroup>();
  for (const side of ['base', 'target'] as const) {
    for (const run of side === 'base' ? base : target) {
      const key = JSON.stringify([run.name, run.unit]);
      const group = groups.get(key) ?? { name: run.name, base: [], target: [] };
      group[side].push(run);
      groups.set(key, group);
    }
  }
  return [...groups.values()].filter((group) => group.base.length && group.target.length);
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
  sharedBenchmarks: BenchmarkGroup[];
  newModalitiesIn: string[];
  newModalitiesOut: string[];
}

export function compareModels(first: ModelCard, second: ModelCard): GenerationDiff {
  // A predecessor can share a release date with its successor.
  const firstMs = parseIsoDateMs(first.releaseDate);
  const secondMs = parseIsoDateMs(second.releaseDate);
  const reverse = firstMs > secondMs || (firstMs === secondMs && first.predecessorId === second.id);
  const [base, target] = reverse ? [second, first] : [first, second];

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
    sharedBenchmarks: groupBenchmarks(base.benchmarks, target.benchmarks),
    newModalitiesIn: target.specs.modalitiesIn.filter((m) => !baseIn.has(m)),
    newModalitiesOut: target.specs.modalitiesOut.filter((m) => !baseOut.has(m)),
  };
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
