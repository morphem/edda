import { DEFAULT_FILTER, type CatalogFilter } from './filter.ts';
import { DEFAULT_NOTICE_FILTER, type NoticeFilter } from './notices.ts';
import type { VendorId } from './types.ts';

export const VIEWS = ['catalog', 'changes', 'timeline', 'compare'] as const;
export type View = typeof VIEWS[number];

export interface EddaUrlState {
  view: View;
  filter: CatalogFilter;
  changes: NoticeFilter;
  compareA: string;
  compareB: string;
  timelineFocus: string;
  timelineMode: 'lanes' | 'unified';
}

const VENDORS: readonly VendorId[] = [
  'anthropic', 'openai', 'google', 'meta', 'xai', 'deepseek', 'qwen', 'zhipu', 'moonshot', 'minimax',
];

function choice<T extends string>(value: string | null, choices: readonly T[], fallback: T): T {
  return choices.find((option) => option === value) ?? fallback;
}

// A link describes only the visible view. The other views retain their settings in memory.
export function encodeUrlState(state: EddaUrlState): string {
  const params = new URLSearchParams({ view: state.view });
  if (state.view === 'catalog') {
    const filter = state.filter;
    if (filter.query.trim()) params.set('q', filter.query.trim());
    if (filter.vendorId !== 'all') params.set('lab', filter.vendorId);
    if (filter.familyId !== 'all') params.set('family', filter.familyId);
    if (filter.featured) params.set('featured', '1');
    for (const key of ['status', 'notices', 'weights', 'reasoning', 'disclosure', 'sort'] as const) {
      if (filter[key] !== DEFAULT_FILTER[key]) params.set(key, filter[key]);
    }
  } else if (state.view === 'changes') {
    if (state.changes.vendorId !== 'all') params.set('lab', state.changes.vendorId);
    if (state.changes.service !== 'all') params.set('service', state.changes.service);
  } else if (state.view === 'timeline') {
    if (state.timelineFocus !== 'all') params.set('focus', state.timelineFocus);
    if (state.timelineMode === 'unified') params.set('tl', 'unified');
  } else {
    if (state.compareA) params.set('a', state.compareA);
    if (state.compareB) params.set('b', state.compareB);
  }
  return '#' + params.toString();
}

export function decodeUrlState(
  hash: string,
  validModelIds: ReadonlySet<string>,
  defaults: { compareA: string; compareB: string },
  families?: ReadonlySet<string>,
): EddaUrlState {
  const raw = hash.replace(/^#/, '');
  const params = new URLSearchParams(raw);
  const a = params.get('a') ?? '';
  const b = params.get('b') ?? '';
  const pair = validModelIds.has(a) && validModelIds.has(b);
  // Older pages appended a default pair even to searches. Prefer filters in ambiguous links.
  const hasFilters = ['q', 'lab', 'family', 'weights', 'reasoning', 'sort', 'status', 'featured', 'notices', 'disclosure']
    .some((key) => params.has(key));
  let implicit: View = 'catalog';
  if (!hasFilters && (params.has('tl') || params.has('focus'))) implicit = 'timeline';
  else if (!hasFilters && pair) implicit = 'compare';
  const view = choice(params.get('view') ?? raw, VIEWS, implicit);
  const lab = choice(params.get('lab'), VENDORS, 'all');
  const family = (key: string) => {
    const value = params.get(key);
    return value && (!families || families.has(value)) ? value : 'all';
  };
  return {
    view,
    filter: view === 'catalog' ? {
      query: (params.get('q') ?? '').slice(0, 80),
      vendorId: lab,
      familyId: family('family'),
      featured: raw === 'featured' || params.get('featured') === '1',
      status: choice(params.get('status'), ['current', 'legacy', 'deprecated'], 'all'),
      notices: choice(params.get('notices'), ['any', 'upcoming'], 'all'),
      weights: choice(params.get('weights'), ['proprietary', 'open-weights'], 'all'),
      reasoning: choice(params.get('reasoning'), ['none', 'fixed-cot', 'adaptive-effort', 'hybrid-toggle'], 'all'),
      disclosure: choice(params.get('disclosure'), ['detailed', 'partial', 'undisclosed'], 'all'),
      sort: choice(params.get('sort'), ['oldest', 'context'], 'newest'),
    } : { ...DEFAULT_FILTER },
    changes: view === 'changes' ? {
      vendorId: lab,
      service: choice(params.get('service'), ['api', 'consumer-app', 'cloud', 'open-weights'], 'all'),
    } : { ...DEFAULT_NOTICE_FILTER },
    compareA: validModelIds.has(a) ? a : defaults.compareA,
    compareB: validModelIds.has(b) ? b : defaults.compareB,
    timelineFocus: family('focus'),
    timelineMode: params.get('tl') === 'unified' ? 'unified' : 'lanes',
  };
}
