import { splitNotices, type Notice, type NoticeFilter } from '../core/notices.ts';
import type { LifecycleEventKind, LifecycleSurface, ModelCard } from '../core/types.ts';
import { MODEL_BY_ID, MODELS } from '../data/index.ts';
import { badge, byId, el, extLink } from './dom.ts';

// Event categories describe the notice. The vendor note specifies its scope and certainty.
export const NOTICE_KIND: Record<LifecycleEventKind, string> = {
  'announced-deprecation': 'Deprecation announcement',
  deprecated: 'Deprecation',
  removed: 'Removal',
  shutdown: 'Shutdown',
  routed: 'Routing',
  restored: 'Restoration',
};

export const SERVICE: Record<LifecycleSurface, string> = {
  api: 'API',
  'consumer-app': 'Consumer App',
  cloud: 'Cloud',
  'open-weights': 'Open Weights',
};

function noticeRow({ model, event }: Notice) {
  const replacement = event.replacementId ? MODEL_BY_ID.get(event.replacementId) : undefined;
  const name = replacement ? modelLink(replacement) : event.replacementName;
  return el('li', { class: 'notice-row' },
    el('time', { datetime: event.date }, event.date),
    el('div', { class: 'notice-description' },
      el('div', { class: 'card-badges' }, modelLink(model),
        badge(SERVICE[event.surface]), badge(NOTICE_KIND[event.kind], event.kind === 'restored' ? 'cyan' : 'amber')),
      el('p', {}, event.note),
      el('p', { class: 'notice-source muted' },
        name ? el('span', {}, 'Replacement · ', name) : null,
        extLink(`${event.sourceLabel} ↗`, event.sourceUrl),
        `Verified ${event.verifiedAt}`),
    ),
  );
}

export function modelLink(model: ModelCard, label = model.name) {
  return el('a', { href: `./models/${model.id}/` }, label);
}

export function renderChanges(filter: NoticeFilter, today: string) {
  const { upcoming, past } = splitNotices(MODELS, today, filter);
  byId('notice-count').textContent = `${upcoming.length} upcoming · ${past.length} past · Dates relative to ${today} UTC`;
  for (const [id, rows] of Object.entries({ upcoming, past })) {
    const list = byId(id);
    list.replaceChildren(...rows.map(noticeRow));
    if (!rows.length) list.append(el('li', { class: 'muted' }, 'No matching notices.'));
  }
}
