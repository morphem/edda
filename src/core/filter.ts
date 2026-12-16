import { nextNotice } from './notices.ts';
import type { ModelCard, ModelStatus, ReasoningMode, VendorId, WeightsAccess } from './types.ts';

export interface CatalogFilter {
  query: string;
  vendorId: VendorId | 'all';
  familyId: string | 'all';
  status: ModelStatus | 'all';
  featured: boolean;
  disclosure: ModelCard['specs']['trainingDisclosure'] | 'all';
  notices: 'all' | 'any' | 'upcoming';
  weights: WeightsAccess | 'all';
  reasoning: ReasoningMode | 'all';
  sort: 'newest' | 'oldest' | 'context';
}

export const DEFAULT_FILTER: CatalogFilter = {
  query: '',
  vendorId: 'all',
  familyId: 'all',
  status: 'all',
  featured: false,
  disclosure: 'all',
  notices: 'all',
  weights: 'all',
  reasoning: 'all',
  sort: 'newest',
};

// Keep digit runs intact so 4.1 and 41 remain different versions.
function words(value: string) {
  return value.normalize('NFKC').toLowerCase().match(/\p{L}+|[0-9]+/gu) ?? [];
}

export type NameMatchRank = 'exact' | 'tight' | 'partial';

const MATCH_RANK: Record<NameMatchRank, number> = { exact: 0, tight: 1, partial: 2 };

export function nameMatch(model: ModelCard, query: string): NameMatchRank | null {
  const tokens = words(query);
  if (!tokens.length) return null;
  const phrase = tokens.join(' ');
  const names = [model.name, model.id, model.shortName].map(words);
  if (names.some((name) => name.join(' ') === phrase)) return 'exact';
  const padded = ` ${phrase} `;
  if (names.some((name) => ` ${name.join(' ')} `.includes(padded))) return 'tight';
  // Allow "sonnet 3.7" for "Claude 3.7 Sonnet". Keep version numbers in order.
  for (const name of names) {
    const remaining = [...name];
    let lastNumber = -1;
    const matches = tokens.every((token) => {
      const numeric = /^\d/.test(token);
      const index = remaining.indexOf(token, numeric ? lastNumber + 1 : 0);
      if (index < 0) return false;
      if (numeric) lastNumber = index;
      remaining[index] = '';
      return true;
    });
    if (matches) return 'partial';
  }
  return null;
}

export function filterModels(models: readonly ModelCard[], filter: CatalogFilter, today = new Date().toISOString().slice(0, 10)): ModelCard[] {
  const needle = filter.query.normalize('NFKC').trim().toLowerCase();
  const queryTokens = needle ? words(needle) : [];
  const paddedQuery = queryTokens.length ? ` ${queryTokens.join(' ')} ` : '';

  const rank = new Map<ModelCard, number>();
  const matched = models.filter((model) => {
    if (filter.vendorId !== 'all' && model.vendorId !== filter.vendorId) return false;
    if (filter.familyId !== 'all' && model.familyId !== filter.familyId) return false;
    if (filter.status !== 'all' && model.status !== filter.status) return false;
    if (filter.featured && !model.featured) return false;
    if (filter.disclosure !== 'all' && model.specs.trainingDisclosure !== filter.disclosure) return false;
    if (filter.notices === 'any' && !model.lifecycleEvents?.length) return false;
    if (filter.notices === 'upcoming' && !nextNotice(model, today)) return false;
    if (filter.weights !== 'all' && model.specs.weights !== filter.weights) return false;
    if (filter.reasoning !== 'all' && model.specs.reasoningMode !== filter.reasoning) return false;

    if (!needle) return true;
    const match = nameMatch(model, needle);
    if (match) {
      // For a version query, prefer the name with the fewest extra letter words ("4o" before "4o mini").
      const letters = (list: string[]) => list.filter((word) => !/^\d/.test(word)).length;
      const versioned = queryTokens.some((word) => /^\d/.test(word));
      const extra = versioned ? Math.min(...[model.name, model.id, model.shortName].map((name) => letters(words(name)))) - letters(queryTokens) : 0;
      rank.set(model, MATCH_RANK[match] * 100 + Math.max(0, extra));
      return true;
    }
    const haystack = [
      model.id,
      model.name,
      model.shortName,
      model.familyName,
      model.vendorId,
      model.generation,
      model.summary,
      model.releaseHighlight,
      model.specs.architectureDetails,
      model.specs.parametersLabel,
      model.safety.framework,
      model.safety.level,
      ...model.milestones.map((m) => `${m.title} ${m.detail}`),
    ]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(needle)) return true;
    return Boolean(paddedQuery) && ` ${words(haystack).join(' ')} `.includes(paddedQuery);
  });

  return [...matched].sort((a, b) => {
    const relevance = (rank.get(a) ?? 300) - (rank.get(b) ?? 300);
    if (relevance) return relevance;
    if (filter.sort === 'oldest') {
      return a.releaseDate.localeCompare(b.releaseDate) || a.name.localeCompare(b.name);
    }
    if (filter.sort === 'context') {
      const ctxDiff = (b.specs.contextWindowTokens ?? 0) - (a.specs.contextWindowTokens ?? 0);
      return ctxDiff !== 0 ? ctxDiff : b.releaseDate.localeCompare(a.releaseDate);
    }
    return b.releaseDate.localeCompare(a.releaseDate) || a.name.localeCompare(b.name);
  });
}
