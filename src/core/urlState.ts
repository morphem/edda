import { DEFAULT_FILTER, type CatalogFilter } from './filter.ts';
import type { ReasoningMode, VendorId, WeightsAccess } from './types.ts';

export interface EddaUrlState {
  filter: CatalogFilter;
  compareA: string;
  compareB: string;
  timelineFocus: string;
  timelineMode: 'lanes' | 'unified';
  autoScrollTarget: 'compare' | 'timeline' | null;
}

const VALID_VENDORS = new Set<string>([
  'all',
  'anthropic',
  'openai',
  'google',
  'meta',
  'xai',
  'deepseek',
  'qwen',
  'zhipu',
  'moonshot',
  'minimax',
]);
const VALID_WEIGHTS = new Set<string>(['all', 'proprietary', 'open-weights']);
const VALID_REASONING = new Set<string>(['all', 'none', 'fixed-cot', 'adaptive-effort', 'hybrid-toggle']);
const VALID_SORT = new Set<string>(['newest', 'oldest', 'context']);

export function encodeUrlState(state: EddaUrlState): string {
  const params = new URLSearchParams();
  if (state.filter.query.trim()) params.set('q', state.filter.query.trim());
  if (state.filter.vendorId !== 'all') params.set('lab', state.filter.vendorId);
  if (state.filter.familyId !== 'all') params.set('family', state.filter.familyId);
  if (state.filter.weights !== 'all') params.set('weights', state.filter.weights);
  if (state.filter.reasoning !== 'all') params.set('reasoning', state.filter.reasoning);
  if (state.filter.sort !== 'newest') params.set('sort', state.filter.sort);
  if (state.compareA) params.set('a', state.compareA);
  if (state.compareB) params.set('b', state.compareB);
  if (state.timelineFocus && state.timelineFocus !== 'all') params.set('focus', state.timelineFocus);
  if (state.timelineMode === 'unified') params.set('tl', 'unified');
  const serialized = params.toString();
  return serialized ? `#${serialized}` : '';
}

export function decodeUrlState(
  hash: string,
  validModelIds: ReadonlySet<string>,
  defaults: { compareA: string; compareB: string },
): EddaUrlState {
  const cleaned = hash.replace(/^#/, '');
  if (!cleaned || !cleaned.includes('=')) {
    return {
      filter: { ...DEFAULT_FILTER },
      compareA: defaults.compareA,
      compareB: defaults.compareB,
      timelineFocus: 'all',
      timelineMode: 'lanes',
      autoScrollTarget: null,
    };
  }

  const params = new URLSearchParams(cleaned);
  const lab = params.get('lab') ?? 'all';
  const weights = params.get('weights') ?? 'all';
  const reasoning = params.get('reasoning') ?? 'all';
  const sort = params.get('sort') ?? 'newest';
  const a = params.get('a') ?? '';
  const b = params.get('b') ?? '';
  const tl = params.get('tl') === 'unified' ? 'unified' : 'lanes';
  const view = params.get('view');

  return {
    filter: {
      query: (params.get('q') ?? '').slice(0, 80),
      vendorId: (VALID_VENDORS.has(lab) ? lab : 'all') as VendorId | 'all',
      familyId: params.get('family') ?? 'all',
      weights: (VALID_WEIGHTS.has(weights) ? weights : 'all') as WeightsAccess | 'all',
      reasoning: (VALID_REASONING.has(reasoning) ? reasoning : 'all') as ReasoningMode | 'all',
      sort: (VALID_SORT.has(sort) ? sort : 'newest') as CatalogFilter['sort'],
    },
    compareA: validModelIds.has(a) ? a : defaults.compareA,
    compareB: validModelIds.has(b) ? b : defaults.compareB,
    timelineFocus: params.get('focus') ?? 'all',
    timelineMode: tl,
    autoScrollTarget: view === 'compare' || (validModelIds.has(a) && validModelIds.has(b)) ? 'compare' : null,
  };
}
