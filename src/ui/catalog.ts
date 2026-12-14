import { formatTokens, sortNewestFirst } from '../core/evolution.ts';
import { DEFAULT_FILTER, filterModels, nameMatch, type CatalogFilter } from '../core/filter.ts';
import { nextNotice, splitNotices } from '../core/notices.ts';
import type { ModelCard, ModelStatus } from '../core/types.ts';
import { ARCHIVE_MANIFEST, MODEL_BY_ID, MODELS, VENDOR_BY_ID } from '../data/index.ts';
import { modelLink, NOTICE_KIND, SERVICE } from './changes.ts';
import { badge, byId, el } from './dom.ts';

const STATUS: Record<ModelStatus, string> = { current: 'Current', legacy: 'Legacy', deprecated: 'Deprecated' };

export function renderOverview(today: string) {
  const latest = sortNewestFirst(MODELS)[0];
  const { upcoming, past } = splitNotices(MODELS, today);
  const next = upcoming[0];
  const sameDate = upcoming.filter(({ model, event }) => model === next.model && event.date === next.event.date);
  const archived = MODELS.filter((model) => ARCHIVE_MANIFEST.entries[model.id]?.status === 'archived').length;
  const covered = MODELS.filter((model) => model.lifecycleEvents?.length).length;
  byId('archive-metrics').textContent =
    `${MODELS.length} model cards · ${VENDOR_BY_ID.size} labs · ${archived} archived`;
  byId('coverage').textContent = `${upcoming.length + past.length} sourced notices across ${covered} of ${MODELS.length} models.`;
  byId('archive-highlights').replaceChildren(
    el('div', { class: 'highlight latest' },
      el('div', { class: 'highlight-meta' }, el('span', { class: 'eyebrow' }, 'Latest release'), latest.releaseDate),
      el('strong', {}, latest.name),
      el('div', { class: 'highlight-links' },
        modelLink(latest, 'Open card'),
        latest.predecessorId ? el('a', { href: `#view=compare&a=${latest.predecessorId}&b=${latest.id}` },
          'Compare with predecessor') : null,
      ),
    ),
    el('div', { class: 'highlight next' },
      el('div', { class: 'highlight-meta' }, el('span', { class: 'eyebrow' }, 'Next change'), next?.event.date),
      el('strong', {}, next ? modelLink(next.model) : 'No scheduled notices'),
      el('div', { class: 'highlight-links' },
        ...sameDate.map(({ event }) => el('span', {}, `${SERVICE[event.surface]} · ${NOTICE_KIND[event.kind]}`)),
        el('a', { href: '#view=changes' }, 'View all changes'),
      ),
    ),
  );
}

function changeLink(model: ModelCard, today: string) {
  const next = nextNotice(model, today);
  if (!next) return el('span', { class: 'muted no-notice' }, 'None listed');
  const sameDay = (model.lifecycleEvents ?? []).filter((event) => event.date === next.date);
  return el('a', { class: 'change-link', href: `./models/${model.id}/#availability-heading` },
    el('time', { datetime: next.date }, next.date),
    ...sameDay.map((event) => el('span', {}, `${SERVICE[event.surface]} · ${NOTICE_KIND[event.kind]}`)),
  );
}

function statusBadge(model: ModelCard) {
  return badge(STATUS[model.status], model.status === 'deprecated' ? 'amber' : 'dim');
}

function showMatch(filter: CatalogFilter, results: ModelCard[], today: string): string | null {
  const panel = byId('search-match');
  panel.hidden = true;
  panel.replaceChildren();
  if (!filter.query.trim()) return null;
  const [first, second] = results;
  const match = first && nameMatch(first, filter.query);
  if (match !== 'exact') {
    const all = filterModels(MODELS, { ...DEFAULT_FILTER, query: filter.query }, today);
    const hiddenExact = all.length && nameMatch(all[0], filter.query) === 'exact';
    if (hiddenExact || (!match && all.length > results.length)) {
      const hidden = all.length - results.length;
      const notice = hiddenExact
        ? `Your filters exclude ${all[0].name}.`
        : results.length === 0
          ? `Your filters hide ${hidden === 1 ? '1 result' : `all ${hidden} results`}.`
          : `Your filters hide ${hidden} more ${hidden === 1 ? 'result' : 'results'}.`;
      panel.setAttribute('aria-label', 'Filter notice');
      panel.append(
        el('p', {}, notice),
        el('button', { type: 'button', class: 'button', id: 'search-all' }, 'Search all models'),
      );
      panel.hidden = false;
      return notice;
    }
  }
  if (!match || (second && nameMatch(second, filter.query) === match)) return null;
  const parent = first.predecessorId && MODEL_BY_ID.get(first.predecessorId);
  panel.setAttribute('aria-label', 'Best match');
  panel.append(
    el('div', { class: 'highlight-meta' }, statusBadge(first), first.releaseDate),
    el('strong', {}, first.name),
    el('div', { class: 'highlight-links' },
      modelLink(first, 'Open card'),
      parent ? el('a', { id: 'match-parent', href: `#view=compare&a=${parent.id}&b=${first.id}` },
        `Compare with ${parent.name}`) : null,
      el('button', { type: 'button', class: 'button', 'data-model': first.id }, 'Set as base'),
    ),
  );
  panel.hidden = false;
  return null;
}

export function renderRows(filter: CatalogFilter, today: string) {
  const results = filterModels(MODELS, filter, today);
  const filterNotice = showMatch(filter, results, today);
  byId('archive-highlights').hidden = results.length !== MODELS.length || Boolean(filter.query.trim());
  const extras = [filter.notices, filter.weights, filter.reasoning, filter.disclosure].filter((v) => v !== 'all');
  byId('extra-count').textContent = extras.length ? ` (${extras.length})` : '';
  byId('catalog-count').textContent = results.length
    ? `${results.length} of ${MODELS.length} model cards${filter.query.trim() ? ' · Name matches first' : ''}${filterNotice ? ` · ${filterNotice}` : ''}`
    : filterNotice
      ? `No results with the current search and filters. ${filterNotice}`
      : 'No results with the current search and filters.';
  byId('catalog-table').hidden = !results.length;
  byId('catalog-rows').replaceChildren(...results.map((model) => {
    const vendor = VENDOR_BY_ID.get(model.vendorId)!;
    const family = model.familyName.startsWith(vendor.shortName)
      ? model.familyName : `${vendor.shortName} · ${model.familyName}`;
    return el('tr', {},
      el('th', { scope: 'row' },
        modelLink(model),
        el('span', { class: 'family-name muted' },
          family,
          filter.sort === 'context' ? ` · Context ${formatTokens(model.specs.contextWindowTokens)}` : null),
      ),
      el('td', { class: 'release-date' }, el('time', { datetime: model.releaseDate }, model.releaseDate)),
      el('td', { class: 'catalog-status' }, statusBadge(model)),
      el('td', { class: 'catalog-notice' }, changeLink(model, today)),
      el('td', { class: 'compare-cell' },
        el('button', { type: 'button', class: 'button', 'data-model': model.id }, 'Compare')),
    );
  }));
}
