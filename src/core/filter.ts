import type { ModelCard, ReasoningMode, VendorId, WeightsAccess } from './types.ts';

export interface CatalogFilter {
  query: string;
  vendorId: VendorId | 'all';
  familyId: string | 'all';
  weights: WeightsAccess | 'all';
  reasoning: ReasoningMode | 'all';
  sort: 'newest' | 'oldest' | 'context';
}

export const DEFAULT_FILTER: CatalogFilter = {
  query: '',
  vendorId: 'all',
  familyId: 'all',
  weights: 'all',
  reasoning: 'all',
  sort: 'newest',
};

export function filterModels(models: readonly ModelCard[], filter: CatalogFilter): ModelCard[] {
  const needle = filter.query.trim().toLowerCase();

  const matched = models.filter((model) => {
    if (filter.vendorId !== 'all' && model.vendorId !== filter.vendorId) return false;
    if (filter.familyId !== 'all' && model.familyId !== filter.familyId) return false;
    if (filter.weights !== 'all' && model.specs.weights !== filter.weights) return false;
    if (filter.reasoning !== 'all' && model.specs.reasoningMode !== filter.reasoning) return false;

    if (!needle) return true;
    const haystack = [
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
    return haystack.includes(needle);
  });

  return [...matched].sort((a, b) => {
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
