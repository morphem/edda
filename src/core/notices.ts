import type { LifecycleSurface, ModelCard, ModelLifecycleEvent, VendorId } from './types.ts';

export interface Notice {
  model: ModelCard;
  event: ModelLifecycleEvent;
}

export interface NoticeFilter {
  vendorId: VendorId | 'all';
  service: LifecycleSurface | 'all';
}

export const DEFAULT_NOTICE_FILTER: NoticeFilter = {
  vendorId: 'all',
  service: 'all',
};

export function nextNotice(model: ModelCard, today: string): ModelLifecycleEvent | undefined {
  return model.lifecycleEvents?.find((event) => event.date >= today);
}

export function splitNotices(
  models: readonly ModelCard[],
  today: string,
  filter: NoticeFilter = DEFAULT_NOTICE_FILTER,
): { upcoming: Notice[]; past: Notice[] } {
  const upcoming: Notice[] = [];
  const past: Notice[] = [];

  for (const model of models) {
    if (filter.vendorId !== 'all' && filter.vendorId !== model.vendorId) continue;
    for (const event of model.lifecycleEvents ?? []) {
      if (filter.service !== 'all' && filter.service !== event.surface) continue;
      (event.date >= today ? upcoming : past).push({ model, event });
    }
  }

  // Stable sorting preserves the source order for events on the same day.
  upcoming.sort((a, b) => a.event.date.localeCompare(b.event.date));
  past.sort((a, b) => b.event.date.localeCompare(a.event.date));
  return { upcoming, past };
}
