import { formatTokens, sortChronological, sortNewestFirst } from './core/evolution.ts';
import { DEFAULT_FILTER, filterModels } from './core/filter.ts';
import type { ModelCard, ReasoningMode, VendorId, WeightsAccess } from './core/types.ts';
import { decodeUrlState, encodeUrlState, type EddaUrlState } from './core/urlState.ts';
import { ARCHIVE_MANIFEST, MODELS, VENDOR_BY_ID } from './data/index.ts';
import { labArtImage, refreshLabArt } from './ui/art.ts';
import { buildComparePresets, renderComparator } from './ui/comparator.ts';
import { badge, byId, clear, el } from './ui/dom.ts';
import { initChrome } from './ui/theme.ts';
import { renderTimeline, TIMELINE_LANES } from './ui/timeline.ts';

const VENDOR_FILTERS: readonly { id: VendorId | 'all'; label: string }[] = [
  { id: 'all', label: 'All labs' },
  ...TIMELINE_LANES,
];

function defaultComparePair(): { compareA: string; compareB: string } {
  const presets = buildComparePresets(MODELS);
  if (presets.length > 0) {
    return { compareA: presets[0].baseId, compareB: presets[0].targetId };
  }
  const ordered = sortChronological(MODELS);
  return {
    compareA: ordered[0]?.id ?? '',
    compareB: ordered[ordered.length - 1]?.id ?? '',
  };
}

function buildGroupedModelSelect(id: string, ariaLabel: string, placeholder: string): HTMLSelectElement {
  const select = el('select', { id, class: 'select-control jump-select', 'aria-label': ariaLabel });
  select.appendChild(el('option', { value: '' }, placeholder));
  for (const lane of TIMELINE_LANES) {
    const groupModels = sortNewestFirst(MODELS.filter((m) => m.vendorId === lane.id));
    if (groupModels.length === 0) continue;
    const optgroup = el('optgroup', { label: lane.label });
    for (const model of groupModels) {
      optgroup.appendChild(el('option', { value: model.id }, `${model.name} (${model.releaseDate})`));
    }
    select.appendChild(optgroup);
  }
  return select;
}

function renderHomeJumpStrip(onQuickFilterLab: (lab: VendorId | 'all') => void): void {
  const strip = byId('home-jump-strip');
  clear(strip);

  const quickOpen = buildGroupedModelSelect('quick-open-model', 'Jump directly to any model card', 'Jump to any model card…');
  quickOpen.addEventListener('change', () => {
    if (!quickOpen.value) return;
    window.location.href = `./models/${quickOpen.value}/`;
  });

  const labChips = el(
    'div',
    { class: 'jump-lab-pills', role: 'navigation', 'aria-label': 'Filter catalog by lab' },
    ...TIMELINE_LANES.map((lane) => {
      const count = MODELS.filter((m) => m.vendorId === lane.id).length;
      const btn = el('button', { class: 'jump-pill', type: 'button' }, `${lane.label} (${count})`);
      btn.addEventListener('click', () => {
        onQuickFilterLab(lane.id);
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      });
      return btn;
    }),
  );

  strip.appendChild(
    el('div', { class: 'jump-select-wrap' }, el('span', { class: 'eyebrow' }, 'Quick open'), quickOpen),
  );
  strip.appendChild(labChips);
}

function renderHeroMetrics(): void {
  const container = byId('hero-metrics');
  clear(container);
  const archivedCount = Object.values(ARCHIVE_MANIFEST.entries).filter((e) => e.status === 'archived').length;
  const kvasirLinkedCount = MODELS.filter((m) => Boolean(m.kvasirKey)).length;
  const openCount = MODELS.filter((m) => m.specs.weights === 'open-weights').length;
  const dates = sortChronological(MODELS);
  const spanLabel =
    dates.length >= 2
      ? `${dates[0].releaseDate.slice(0, 7)} → ${dates[dates.length - 1].releaseDate.slice(0, 7)}`
      : '—';

  const items: ReadonlyArray<readonly [string, string]> = [
    [`${MODELS.length} model cards`, 'Verified primary sources'],
    [`${archivedCount} archived`, 'Local SHA-256 vault'],
    [`${kvasirLinkedCount} on Kvasir`, 'Live benchmark bridge'],
    [`${openCount} open-weights`, spanLabel],
  ];
  for (const [value, label] of items) {
    container.appendChild(
      el('div', { class: 'hero-metric' }, el('strong', {}, value), el('span', { class: 'muted mono-small' }, label)),
    );
  }
}

function compactParamLabel(model: ModelCard): string {
  if (!model.specs.parametersDisclosed) return 'Undisclosed';
  const total = model.specs.parametersTotalBillions;
  const active = model.specs.parametersActiveBillions;
  if (total && active) return `${total}B total · ${active}B active`;
  if (total) return `${total}B total`;
  return model.specs.parametersLabel.split('.')[0];
}

function compactCutoffLabel(cutoff: string): string {
  return cutoff.split('.')[0].slice(0, 32);
}

function compactSafetyLabel(level: string): string {
  const firstClause = level.split('.')[0].trim();
  return firstClause.length > 48 ? `${firstClause.slice(0, 47)}…` : firstClause;
}

function renderFeaturedCards(onPickCompare: (baseId: string, targetId: string) => void): void {
  const grid = byId('featured-grid');
  clear(grid);
  const featured = sortNewestFirst(MODELS.filter((m) => m.featured)).slice(0, 6);
  const list = featured.length > 0 ? featured : sortNewestFirst(MODELS).slice(0, 6);

  for (const model of list) {
    const vendor = VENDOR_BY_ID.get(model.vendorId);
    const archived = ARCHIVE_MANIFEST.entries[model.id]?.status === 'archived';
    const card = el(
      'article',
      { class: 'model-card model-card-featured' },
      el(
        'a',
        { class: 'card-art-link', href: `./models/${model.id}/`, tabindex: '-1', 'aria-hidden': 'true' },
        labArtImage(model.vendorId, { class: 'card-art-img' }),
      ),
      el(
        'div',
        { class: 'card-body' },
        el(
          'div',
          { class: 'card-badges' },
          badge(vendor?.shortName ?? model.vendorId, 'sky'),
          badge(model.releaseDate, 'dim'),
          badge(model.specs.weights === 'open-weights' ? 'Open Weights' : 'Proprietary', model.specs.weights === 'open-weights' ? 'cyan' : 'dim'),
          archived ? badge('Archived', 'cyan') : null,
          model.kvasirKey ? badge('Kvasir', 'sky') : null,
        ),
        el('h3', { class: 'card-title' }, el('a', { href: `./models/${model.id}/` }, model.name)),
        el('p', { class: 'card-highlight' }, model.releaseHighlight),
        el(
          'dl',
          { class: 'card-mini-specs' },
          el(
            'div',
            {},
            el('dt', {}, 'Parameters'),
            el('dd', {}, model.specs.parametersDisclosed ? compactParamLabel(model) : badge('Undisclosed', 'amber')),
          ),
          el('div', {}, el('dt', {}, 'Context'), el('dd', {}, formatTokens(model.specs.contextWindowTokens))),
          el('div', { class: 'spec-span-2' }, el('dt', {}, 'Safety posture'), el('dd', {}, compactSafetyLabel(model.safety.level))),
        ),
        el(
          'div',
          { class: 'card-footer' },
          el('a', { class: 'button primary-button', href: `./models/${model.id}/` }, 'Open card →'),
          model.predecessorId
            ? el(
                'button',
                {
                  class: 'button',
                  type: 'button',
                  'data-diff-prev': model.predecessorId,
                  'data-diff-cur': model.id,
                },
                'Diff vs previous',
              )
            : null,
        ),
      ),
    );

    card.querySelector('[data-diff-prev]')?.addEventListener('click', () => {
      if (model.predecessorId) {
        onPickCompare(model.predecessorId, model.id);
        document.getElementById('compare')?.scrollIntoView({ behavior: 'smooth' });
      }
    });

    grid.appendChild(card);
  }
}

function renderCatalogGrid(models: readonly ModelCard[], onSendToCompare: (slot: 'a' | 'b', id: string) => void): void {
  const grid = byId('catalog-grid');
  const count = byId('catalog-count');
  clear(grid);
  count.textContent = `Showing ${models.length} of ${MODELS.length} verified model cards.`;

  if (models.length === 0) {
    grid.appendChild(
      el('p', { class: 'muted empty-state' }, 'No model cards match these filters. Clear the search or reset filters.'),
    );
    return;
  }

  for (const model of models) {
    const vendor = VENDOR_BY_ID.get(model.vendorId);
    const entry = ARCHIVE_MANIFEST.entries[model.id];
    const card = el(
      'article',
      { class: 'model-card' },
      el(
        'div',
        { class: 'card-badges' },
        badge(vendor?.shortName ?? model.vendorId, 'sky'),
        badge(model.familyName, 'dim'),
        badge(model.releaseDate, 'dim'),
        entry?.status === 'archived' ? badge('Archived', 'cyan') : badge('Linked', 'amber'),
        model.kvasirKey ? badge('Kvasir', 'sky') : null,
      ),
      el('h3', { class: 'card-title' }, el('a', { href: `./models/${model.id}/` }, model.name)),
      el('p', { class: 'muted card-summary' }, model.summary),
      el(
        'dl',
        { class: 'card-mini-specs' },
        el(
          'div',
          {},
          el('dt', {}, 'Parameters'),
          el(
            'dd',
            {},
            model.specs.parametersDisclosed ? compactParamLabel(model) : badge('Undisclosed', 'amber'),
          ),
        ),
        el('div', {}, el('dt', {}, 'Architecture'), el('dd', {}, model.specs.architectureType.toUpperCase())),
        el('div', {}, el('dt', {}, 'Context'), el('dd', {}, formatTokens(model.specs.contextWindowTokens))),
        el('div', {}, el('dt', {}, 'Cutoff'), el('dd', {}, compactCutoffLabel(model.specs.knowledgeCutoff))),
      ),
      el(
        'div',
        { class: 'card-footer' },
        el('a', { class: 'button primary-button', href: `./models/${model.id}/` }, 'Model card →'),
        el('button', { class: 'button', type: 'button', 'data-slot': 'a' }, 'Diff A'),
        el('button', { class: 'button', type: 'button', 'data-slot': 'b' }, 'Diff B'),
      ),
    );

    card.querySelector('[data-slot="a"]')?.addEventListener('click', () => {
      onSendToCompare('a', model.id);
      document.getElementById('compare')?.scrollIntoView({ behavior: 'smooth' });
    });
    card.querySelector('[data-slot="b"]')?.addEventListener('click', () => {
      onSendToCompare('b', model.id);
      document.getElementById('compare')?.scrollIntoView({ behavior: 'smooth' });
    });

    grid.appendChild(card);
  }
}

function main(): void {
  initChrome(() => refreshLabArt(document));
  renderHeroMetrics();

  const validIds = new Set(MODELS.map((m) => m.id));
  const defaults = defaultComparePair();
  let state: EddaUrlState = decodeUrlState(window.location.hash, validIds, defaults);
  let selectedTimelineId: string | null = MODELS.find((m) => m.featured)?.id ?? MODELS[0]?.id ?? null;

  const status = byId('status');
  const filterBar = byId('filter-bar');
  const timelineRoot = byId('timeline-root');
  const comparatorRoot = byId('comparator-root');
  const resetBtn = byId('reset-filters');

  const syncUrl = () => {
    const nextHash = encodeUrlState(state);
    if (window.location.hash !== nextHash) {
      history.replaceState(null, '', nextHash || window.location.pathname);
    }
  };

  const announce = (message: string) => {
    status.textContent = message;
  };

  const shareCurrentDiff = async () => {
    syncUrl();
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      announce('Copied shareable comparison link to clipboard.');
    } catch {
      announce(`Link ready in address bar: ${url}`);
    }
  };

  const renderFilters = () => {
    clear(filterBar);

    const searchInput = el('input', {
      class: 'search-input',
      type: 'search',
      placeholder: 'Search models, architectures, safety notes, or milestones...',
      value: state.filter.query,
      'aria-label': 'Search model cards',
    });
    searchInput.addEventListener('input', () => {
      state = { ...state, filter: { ...state.filter, query: searchInput.value } };
      syncUrl();
      renderCatalog();
    });

    const labRow = el(
      'div',
      { class: 'chip-row', role: 'radiogroup', 'aria-label': 'Filter by lab' },
      ...VENDOR_FILTERS.map((lab) => {
        const input = el('input', {
          class: 'choice-input',
          type: 'radio',
          name: 'lab-filter',
          value: lab.id,
          checked: state.filter.vendorId === lab.id,
        });
        input.addEventListener('change', () => {
          if (!input.checked) return;
          state = { ...state, filter: { ...state.filter, vendorId: lab.id } };
          syncUrl();
          renderCatalog();
        });
        return el('label', { class: 'chip-choice' }, input, lab.label);
      }),
    );

    const weightsSelect = el(
      'select',
      { class: 'select-control', 'aria-label': 'Filter by weights access' },
      el('option', { value: 'all', selected: state.filter.weights === 'all' }, 'All weights'),
      el('option', { value: 'proprietary', selected: state.filter.weights === 'proprietary' }, 'Proprietary'),
      el('option', { value: 'open-weights', selected: state.filter.weights === 'open-weights' }, 'Open Weights'),
    );
    weightsSelect.addEventListener('change', () => {
      state = { ...state, filter: { ...state.filter, weights: weightsSelect.value as WeightsAccess | 'all' } };
      syncUrl();
      renderCatalog();
    });

    const reasoningSelect = el(
      'select',
      { class: 'select-control', 'aria-label': 'Filter by reasoning mode' },
      el('option', { value: 'all', selected: state.filter.reasoning === 'all' }, 'All reasoning modes'),
      el('option', { value: 'adaptive-effort', selected: state.filter.reasoning === 'adaptive-effort' }, 'Adaptive effort'),
      el('option', { value: 'hybrid-toggle', selected: state.filter.reasoning === 'hybrid-toggle' }, 'Hybrid toggle'),
      el('option', { value: 'fixed-cot', selected: state.filter.reasoning === 'fixed-cot' }, 'Fixed chain-of-thought'),
      el('option', { value: 'none', selected: state.filter.reasoning === 'none' }, 'Non-reasoning'),
    );
    reasoningSelect.addEventListener('change', () => {
      state = { ...state, filter: { ...state.filter, reasoning: reasoningSelect.value as ReasoningMode | 'all' } };
      syncUrl();
      renderCatalog();
    });

    const sortSelect = el(
      'select',
      { class: 'select-control', 'aria-label': 'Sort model cards' },
      el('option', { value: 'newest', selected: state.filter.sort === 'newest' }, 'Newest first'),
      el('option', { value: 'oldest', selected: state.filter.sort === 'oldest' }, 'Oldest first'),
      el('option', { value: 'context', selected: state.filter.sort === 'context' }, 'Largest context'),
    );
    sortSelect.addEventListener('change', () => {
      state = { ...state, filter: { ...state.filter, sort: sortSelect.value as 'newest' | 'oldest' | 'context' } };
      syncUrl();
      renderCatalog();
    });

    filterBar.appendChild(searchInput);
    filterBar.appendChild(labRow);
    filterBar.appendChild(el('div', { class: 'filter-selects' }, weightsSelect, reasoningSelect, sortSelect));
  };

  const renderAllTimeline = () => {
    renderTimeline(timelineRoot, MODELS, state.timelineFocus, state.timelineMode, selectedTimelineId, {
      onFocusChange: (familyId) => {
        state = { ...state, timelineFocus: familyId };
        syncUrl();
        renderAllTimeline();
      },
      onModeChange: (mode) => {
        state = { ...state, timelineMode: mode };
        syncUrl();
        renderAllTimeline();
      },
      onSelectCompare: (slot, modelId) => {
        selectedTimelineId = modelId;
        state = slot === 'a' ? { ...state, compareA: modelId } : { ...state, compareB: modelId };
        syncUrl();
        renderAllComparator();
        announce(`Updated Generation Diff ${slot === 'a' ? 'Model A' : 'Model B'}.`);
        document.getElementById('compare')?.scrollIntoView({ behavior: 'smooth' });
      },
    });
  };

  const renderAllComparator = () => {
    renderComparator(
      comparatorRoot,
      MODELS,
      state.compareA,
      state.compareB,
      (nextA, nextB) => {
        state = { ...state, compareA: nextA, compareB: nextB };
        syncUrl();
        renderAllComparator();
      },
      () => {
        void shareCurrentDiff();
      },
    );
  };

  const renderCatalog = () => {
    const filtered = filterModels(MODELS, state.filter);
    renderCatalogGrid(filtered, (slot, id) => {
      state = slot === 'a' ? { ...state, compareA: id } : { ...state, compareB: id };
      syncUrl();
      renderAllComparator();
      announce(`Updated Generation Diff ${slot === 'a' ? 'Model A' : 'Model B'}.`);
    });
  };

  resetBtn.addEventListener('click', () => {
    state = { ...state, filter: { ...DEFAULT_FILTER } };
    syncUrl();
    renderFilters();
    renderCatalog();
  });

  renderHomeJumpStrip((lab) => {
    state = { ...state, filter: { ...state.filter, vendorId: lab } };
    syncUrl();
    renderFilters();
    renderCatalog();
  });

  renderFeaturedCards((baseId, targetId) => {
    state = { ...state, compareA: baseId, compareB: targetId };
    syncUrl();
    renderAllComparator();
  });

  renderFilters();
  renderAllTimeline();
  renderAllComparator();
  renderCatalog();

  if (state.autoScrollTarget === 'compare') {
    requestAnimationFrame(() => {
      document.getElementById('compare')?.scrollIntoView({ behavior: 'auto' });
    });
  }
}

main();
