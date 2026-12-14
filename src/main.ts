import { DEFAULT_FILTER } from './core/filter.ts';
import { decodeUrlState, encodeUrlState, VIEWS, type View } from './core/urlState.ts';
import { MODEL_BY_ID, MODELS } from './data/index.ts';
import { renderOverview, renderRows } from './ui/catalog.ts';
import { renderChanges, SERVICE } from './ui/changes.ts';
import { buildComparePresets, renderComparator } from './ui/comparator.ts';
import { byId, el } from './ui/dom.ts';
import { initChrome } from './ui/theme.ts';
import { renderTimeline, TIMELINE_LANES } from './ui/timeline.ts';

initChrome();

const families = new Map(MODELS.map((model) => [model.familyId, model.familyName]));
const familyIds = new Set(families.keys());
const validIds = new Set(MODEL_BY_ID.keys());
const latestPair = buildComparePresets(MODELS)[0];
const defaults = { compareA: latestPair.baseId, compareB: latestPair.targetId };
const readLocation = () => decodeUrlState(location.hash, validIds, defaults, familyIds);
const today = () => new Date().toISOString().slice(0, 10);
const state = readLocation();
let baseId: string | null = null;
let selectedTimelineId: string | null = defaults.compareB;
let explicitNavigation = false;

function setOptions(id: string, all: string, items: [string, string][]) {
  byId(id).replaceChildren(el('option', { value: 'all' }, all),
    ...items.map(([value, name]) => el('option', { value }, name)));
}

for (const id of ['lab', 'change-lab']) {
  setOptions(id, 'All labs', TIMELINE_LANES.map((lane) => [lane.id, lane.label]));
}
setOptions('family', 'All families', [...families].sort((a, b) => a[1].localeCompare(b[1])));
setOptions('service', 'All services', Object.entries(SERVICE));

const links = document.querySelectorAll<HTMLAnchorElement>('.home-nav a');
const title = document.title;
function updateLinks() {
  for (const link of links) {
    const view = link.dataset.view as View;
    link.href = encodeUrlState({ ...state, view });
    if (view === state.view) {
      link.setAttribute('aria-current', 'page');
      document.title = view === 'catalog' ? title : `${link.textContent} · Edda`;
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

// View links create history entries. Typing and refining a view replace its current entry.
function syncUrl() {
  history.replaceState(null, '', encodeUrlState(state));
  updateLinks();
}

const query = byId<HTMLInputElement>('model-query');
const featured = byId<HTMLInputElement>('featured-only');
const filters = {
  vendorId: 'lab', familyId: 'family', status: 'model-status', sort: 'sort',
  weights: 'weights', reasoning: 'reasoning', disclosure: 'disclosure', notices: 'notices',
} as const;
const filterKeys = Object.keys(filters) as (keyof typeof filters)[];

function updateTray() {
  const base = baseId ? MODEL_BY_ID.get(baseId) : null;
  const message = base ? `Base: ${base.name} — select a second model to compare.` : '';
  byId('compare-tray').hidden = !base;
  byId('tray-message').textContent = message;
  byId('tray-status').textContent = message;
  const parent = document.getElementById('match-parent');
  if (parent) parent.hidden = Boolean(base);
  for (const button of document.querySelectorAll<HTMLButtonElement>('#catalog button[data-model]')) {
    const model = MODEL_BY_ID.get(button.dataset.model!)!;
    const selected = model === base;
    const initial = button.closest('#search-match') ? 'Set as base' : 'Compare';
    button.textContent = selected ? 'Clear base' : base ? 'Compare now' : initial;
    button.setAttribute('aria-label', `${button.textContent} · ${model.name}`);
    if (selected) button.dataset.base = 'true';
    else delete button.dataset.base;
  }
}

function showResults() {
  renderRows(state.filter, today());
  updateTray();
}

function showCatalog() {
  query.value = state.filter.query;
  featured.checked = state.filter.featured;
  for (const key of filterKeys) {
    byId<HTMLSelectElement>(filters[key]).value = state.filter[key];
  }
  showResults();
}

query.addEventListener('input', () => {
  state.filter.query = query.value;
  syncUrl();
  showResults();
});
featured.addEventListener('change', () => {
  state.filter.featured = featured.checked;
  syncUrl();
  showResults();
});
for (const key of filterKeys) {
  const select = byId<HTMLSelectElement>(filters[key]);
  select.addEventListener('change', () => {
    state.filter = { ...state.filter, [key]: select.value };
    syncUrl();
    showResults();
  });
}

byId('reset-filters').addEventListener('click', () => {
  state.filter = { ...DEFAULT_FILTER };
  syncUrl();
  showCatalog();
});

byId('search-match').addEventListener('click', (event) => {
  if ((event.target as Element).id === 'search-all') {
    state.filter = { ...DEFAULT_FILTER, query: query.value, sort: state.filter.sort };
    syncUrl();
    showCatalog();
    query.focus();
  }
});

byId('tray-search').addEventListener('click', () => {
  query.focus();
  query.select();
});
byId('tray-clear').addEventListener('click', () => {
  baseId = null;
  updateTray();
  query.focus();
});
byId('catalog').addEventListener('click', (event) => {
  const button = (event.target as Element).closest<HTMLButtonElement>('button[data-model]');
  if (!button) return;
  const id = button.dataset.model!;
  if (baseId && baseId !== id) {
    const nextHash = encodeUrlState({ ...state, view: 'compare', compareA: baseId, compareB: id });
    if (nextHash !== location.hash) explicitNavigation = true;
    location.hash = nextHash;
    baseId = null;
  } else {
    baseId = baseId === id ? null : id;
    updateTray();
  }
});

const service = byId<HTMLSelectElement>('service');
const lab = byId<HTMLSelectElement>('change-lab');
for (const control of [service, lab]) {
  control.addEventListener('change', () => {
    state.changes = {
      service: service.value as typeof state.changes.service,
      vendorId: lab.value as typeof state.changes.vendorId,
    };
    syncUrl();
    renderChanges(state.changes, today());
  });
}

function showTimeline() {
  renderTimeline(byId('timeline-root'), MODELS, state.timelineFocus, state.timelineMode, selectedTimelineId, {
    onInspect(id) { selectedTimelineId = id; },
    onFocusChange(family) {
      state.timelineFocus = family;
      syncUrl();
      showTimeline();
      byId('timeline-family').focus();
    },
    onModeChange(mode) {
      state.timelineMode = mode;
      syncUrl();
      showTimeline();
      document.querySelector<HTMLInputElement>('[name="timeline-mode"]:checked')?.focus();
    },
    onSelectCompare(slot, id) {
      selectedTimelineId = id;
      const nextHash = encodeUrlState({ ...state, view: 'compare', [slot === 'a' ? 'compareA' : 'compareB']: id });
      if (nextHash !== location.hash) explicitNavigation = true;
      location.hash = nextHash;
    },
  });
}

async function share() {
  syncUrl();
  const url = location.href;
  try {
    await navigator.clipboard.writeText(url);
    byId('status').textContent = 'Copied the comparison link.';
  } catch {
    byId('status').textContent = `Copy the link from the address bar. ${url}`;
  }
}

function showComparison() {
  byId('status').textContent = '';
  renderComparator(byId('comparator-root'), MODELS, state.compareA, state.compareB, (a, b) => {
    state.compareA = a;
    state.compareB = b;
    syncUrl();
    showComparison();
  }, share);
}

function showView() {
  // Normalize old section links before the browser scrolls to the matching element.
  if (location.hash && !location.hash.includes('=') && location.hash !== '#main') {
    history.replaceState(null, '', encodeUrlState(state));
  }
  renderOverview(today());
  updateLinks();
  for (const view of VIEWS) byId(view).hidden = view !== state.view;
  switch (state.view) {
    case 'catalog':
      showCatalog();
      break;
    case 'changes':
      service.value = state.changes.service;
      lab.value = state.changes.vendorId;
      renderChanges(state.changes, today());
      break;
    case 'timeline': showTimeline(); break;
    case 'compare': showComparison(); break;
  }
}

document.querySelector('.skip-link')?.addEventListener('click', (event) => {
  event.preventDefault();
  byId('main').focus();
});

document.addEventListener('click', (event) => {
  const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
  const href = anchor?.getAttribute('href');
  if (href && href !== '#main' && href !== location.hash) {
    explicitNavigation = true;
  }
});

window.addEventListener('hashchange', () => {
  if (location.hash === '#main') return;
  const shouldResetPosition = explicitNavigation;
  explicitNavigation = false;
  const next = readLocation();
  state.view = next.view;
  switch (next.view) {
    case 'catalog': state.filter = next.filter; break;
    case 'changes': state.changes = next.changes; break;
    case 'timeline':
      state.timelineFocus = next.timelineFocus;
      state.timelineMode = next.timelineMode;
      break;
    case 'compare':
      state.compareA = next.compareA;
      state.compareB = next.compareB;
      break;
  }
  showView();
  if (shouldResetPosition) {
    document.querySelector<HTMLAnchorElement>('.home-nav [aria-current]')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
});

showView();
