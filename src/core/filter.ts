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

export function filterModels(models: readonly ModelCard[], filter: CatalogFilter, today = new Date().toISOString().slice(0, 10)): ModelCard[] {
  const needle = filter.query.trim().toLowerCase();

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
