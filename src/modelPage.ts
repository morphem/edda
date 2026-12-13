import { formatElapsedSpan, formatTokens, sortNewestFirst } from './core/evolution.ts';
import type { LifecycleEventKind, LifecycleSurface, ModelCard, ModelLifecycleEvent } from './core/types.ts';
import { ARCHIVE_MANIFEST, MODEL_BY_ID, MODELS, VENDOR_BY_ID } from './data/index.ts';
import { labArtImage, refreshLabArt } from './ui/art.ts';
import {
  renderCapabilityTrackGrid,
  renderContextScaleSvg,
  renderLineageStrip,
  renderModalityFlowSvg,
  renderVendorBenchmarksSvg,
} from './ui/cardVisuals.ts';
import { badge, byId, clear, el, extLink } from './ui/dom.ts';
import { initChrome } from './ui/theme.ts';
import { TIMELINE_LANES } from './ui/timeline.ts';


const LIFECYCLE_KIND_LABEL: Record<LifecycleEventKind, string> = {
  'announced-deprecation': 'Deprecation Announced',
  deprecated: 'Deprecated',
  removed: 'Removed',
  shutdown: 'Shut Down',
  routed: 'Routed to Replacement',
  restored: 'Restored',
};

const LIFECYCLE_SURFACE_LABEL: Record<LifecycleSurface, string> = {
  api: 'API',
  'consumer-app': 'Consumer App',
  cloud: 'Cloud',
  'open-weights': 'Open Weights',
};

const TODAY_ISO = new Date().toISOString().slice(0, 10);

function lifecycleTone(event: ModelLifecycleEvent): 'cyan' | 'amber' {
  return event.kind === 'restored' ? 'cyan' : 'amber';
}

function replacementNode(event: ModelLifecycleEvent): Node | string | null {
  const replacement = event.replacementId ? MODEL_BY_ID.get(event.replacementId) : undefined;
  if (replacement) return el('a', { href: `../${replacement.id}/` }, replacement.name);
  return event.replacementName ?? null;
}

/** One-line hero summary: the next scheduled event, else the latest past event. */
function renderLifecycleSummary(events: readonly ModelLifecycleEvent[]): HTMLElement {
  const upcoming = events.find((e) => e.date > TODAY_ISO);
  const event = upcoming ?? events[events.length - 1];
  return el(
    'p',
    { class: 'lifecycle-callout' },
    el('strong', {}, upcoming ? 'Scheduled ' : 'Latest change '),
    el('time', { datetime: event.date }, event.date),
    el('strong', {}, `: ${LIFECYCLE_KIND_LABEL[event.kind]} (${LIFECYCLE_SURFACE_LABEL[event.surface]}). `),
    `${event.note} `,
    el('a', { href: '#availability-heading' }, 'Full availability history'),
  );
}

function renderLifecycleHistory(events: readonly ModelLifecycleEvent[]): HTMLElement {
  return el(
    'section',
    { class: 'page-section', 'aria-labelledby': 'availability-heading' },
    el('p', { class: 'eyebrow' }, 'Lifecycle'),
    el('h2', { id: 'availability-heading' }, 'Availability history'),
    el(
      'ol',
      { class: 'lifecycle-list' },
      ...events.map((event) => {
        const replacement = replacementNode(event);
        return el(
          'li',
          { class: 'lifecycle-item', 'data-tone': lifecycleTone(event) },
          el(
            'div',
            { class: 'card-badges' },
            el('time', { class: 'lifecycle-date', datetime: event.date }, event.date),
            badge(LIFECYCLE_KIND_LABEL[event.kind], lifecycleTone(event)),
            badge(LIFECYCLE_SURFACE_LABEL[event.surface], 'dim'),
            event.date > TODAY_ISO ? badge('Scheduled', 'amber') : null,
          ),
          el('p', {}, event.note),
          el(
            'p',
            { class: 'muted' },
            replacement ? 'Replacement: ' : null,
            replacement,
            replacement ? ' · ' : null,
            extLink(`${event.sourceLabel} ↗`, event.sourceUrl),
            ` · Verified ${event.verifiedAt}`,
          ),
        );
      }),
    ),
  );
}

function buildModelSelectGrouped(
  id: string,
  ariaLabel: string,
  currentId: string,
  mode: 'jump' | 'compare',
): HTMLSelectElement {
  const select = el('select', { id, class: 'select-control jump-select', 'aria-label': ariaLabel });
  if (mode === 'compare') {
    select.appendChild(el('option', { value: '' }, 'Compare with any model…'));
  }
  for (const lane of TIMELINE_LANES) {
    const list = sortNewestFirst(MODELS.filter((m) => m.vendorId === lane.id));
    if (list.length === 0) continue;
    const group = el('optgroup', { label: lane.label });
    for (const candidate of list) {
      if (mode === 'compare' && candidate.id === currentId) continue;
      group.appendChild(
        el(
          'option',
          { value: candidate.id, selected: mode === 'jump' && candidate.id === currentId },
          `${candidate.name} (${candidate.releaseDate})`,
        ),
      );
    }
    select.appendChild(group);
  }
  return select;
}

function renderJumpStrip(model: ModelCard): void {
  const strip = document.getElementById('model-jump-strip');
  if (!strip) return;
  clear(strip);

  const jumpSelect = buildModelSelectGrouped('jump-model-select', 'Switch to another model card', model.id, 'jump');
  jumpSelect.addEventListener('change', () => {
    if (jumpSelect.value && jumpSelect.value !== model.id) {
      window.location.href = `../${jumpSelect.value}/`;
    }
  });

  const compareSelect = buildModelSelectGrouped(
    'compare-other-select',
    `Compare ${model.name} against another model`,
    model.id,
    'compare',
  );
  const compareBtn = el('button', { class: 'button primary-button jump-compare-btn', type: 'button', disabled: true }, 'Compare →');
  compareSelect.addEventListener('change', () => {
    compareBtn.disabled = !compareSelect.value;
  });
  compareBtn.addEventListener('click', () => {
    if (!compareSelect.value) return;
    window.location.href = `../../#a=${encodeURIComponent(model.id)}&b=${encodeURIComponent(compareSelect.value)}&view=compare`;
  });

  strip.appendChild(
    el(
      'div',
      { class: 'jump-select-wrap' },
      el('span', { class: 'eyebrow' }, 'Switch model'),
      jumpSelect,
    ),
  );
  strip.appendChild(
    el(
      'div',
      { class: 'jump-compare-wrap' },
      el('span', { class: 'eyebrow' }, 'Cross-family diff'),
      compareSelect,
      compareBtn,
    ),
  );
}

function renderModelPage(): void {
  initChrome(() => refreshLabArt(document));
  const root = byId('model-page-root');
  const modelId = document.body.dataset.modelId ?? '';
  const model = MODEL_BY_ID.get(modelId);
  clear(root);

  if (!model) {
    root.appendChild(
      el(
        'section',
        { class: 'page-section' },
        el('h1', {}, 'Model card not found'),
        el('p', { class: 'muted' }, `No verified card exists for "${modelId}".`),
        el('a', { class: 'button primary-button', href: '../../' }, 'Return to Edda catalog'),
      ),
    );
    return;
  }

  renderJumpStrip(model);

  const vendor = VENDOR_BY_ID.get(model.vendorId);
  const predecessor = model.predecessorId ? MODEL_BY_ID.get(model.predecessorId) : undefined;
  const archiveEntry = ARCHIVE_MANIFEST.entries[model.id];
  const kvasirMapUrl = model.kvasirKey
    ? `https://kvasir.blinkneuron.eu/?model=${encodeURIComponent(model.kvasirKey)}#map`
    : 'https://kvasir.blinkneuron.eu/#map';
  const kvasirTableUrl = model.kvasirKey
    ? `https://kvasir.blinkneuron.eu/?model=${encodeURIComponent(model.kvasirKey)}#models`
    : 'https://kvasir.blinkneuron.eu/#models';

  // Top breadcrumb & hero dossier header with theme-aware lab macro banner
  const hero = el(
    'section',
    { class: 'model-hero model-hero-with-art', 'aria-labelledby': 'model-title' },
    labArtImage(model.vendorId, { class: 'model-hero-art', fetchpriority: 'high' }),
    el(
      'div',
      { class: 'model-hero-inner' },
      el(
        'nav',
        { class: 'breadcrumb', 'aria-label': 'Breadcrumb' },
        el('a', { href: '../../' }, 'Edda'),
        el('span', { 'aria-hidden': 'true' }, '/'),
        el('a', { href: `../../#lab=${model.vendorId}` }, vendor?.name ?? model.vendorId),
        el('span', { 'aria-hidden': 'true' }, '/'),
        el('span', { 'aria-current': 'page' }, model.name),
      ),
      el(
        'div',
        { class: 'card-badges' },
        badge(vendor?.name ?? model.vendorId, 'sky'),
        badge(model.familyName, 'dim'),
        badge(`Released ${model.releaseDate}`, 'dim'),
        badge(model.status === 'current' ? 'Current' : model.status === 'legacy' ? 'Legacy' : 'Deprecated', model.status === 'current' ? 'cyan' : 'amber'),
        badge(model.specs.weights === 'open-weights' ? 'Open Weights' : 'Proprietary', model.specs.weights === 'open-weights' ? 'cyan' : 'dim'),
        archiveEntry?.status === 'archived'
          ? badge(`Archived ${archiveEntry.fetchedAt}`, 'cyan')
          : badge('Primary URL Verified', 'amber'),
        model.kvasirKey ? badge(`Kvasir: ${model.kvasirKey}`, 'sky') : null,
      ),
      el('h1', { id: 'model-title' }, model.name),
      el('p', { class: 'hero-description' }, model.summary),
      el('p', { class: 'release-callout' }, el('strong', {}, 'Release milestone: '), model.releaseHighlight),
      model.lifecycleEvents?.length ? renderLifecycleSummary(model.lifecycleEvents) : null,
      el(
        'div',
        { class: 'hero-actions-row' },
        extLink(`Open official ${model.source.primaryLabel} ↗`, model.source.primaryUrl, 'button primary-button'),
        predecessor
          ? el(
              'a',
              { class: 'button', href: `../../#a=${predecessor.id}&b=${model.id}&view=compare` },
              `Compare vs ${predecessor.shortName} (+${formatElapsedSpan(predecessor.releaseDate, model.releaseDate)})`,
            )
          : null,
        extLink(model.kvasirKey ? 'View on Kvasir chart ↗' : 'Live benchmarks on Kvasir ↗', kvasirMapUrl, 'button'),
        model.kvasirKey ? extLink('Kvasir pricing & table ↗', kvasirTableUrl, 'button') : null,
      ),
    ),
  );
  root.appendChild(hero);

  root.appendChild(
    el(
      'section',
      { class: 'page-section', 'aria-labelledby': 'evidence-heading' },
      el('h2', { id: 'evidence-heading' }, 'Release evidence'),
      el('div', { class: 'card-badges' },
        extLink(model.source.primaryLabel, model.source.primaryUrl),
        el('span', { class: 'muted' }, `Verified ${model.source.verifiedAt}`),
        el('a', { href: '#sources-heading' }, 'All sources ↓'),
      ),
      el('div', { class: 'two-col-grid' },
        predecessor && model.deltaFromPredecessor.length > 0
          ? el(
              'div',
              { class: 'notes-box delta-box' },
              el(
                'h3',
                {},
                `Changes from ${predecessor.name} (+${formatElapsedSpan(predecessor.releaseDate, model.releaseDate)})`,
              ),
              el('ul', { class: 'bullet-list' }, ...model.deltaFromPredecessor.map((item) => el('li', {}, item))),
            )
          : null,
        el(
          'div',
          { class: 'notes-box limitation-box' },
          el('h3', {}, 'Vendor-stated limitations & caveats'),
          el('ul', { class: 'bullet-list' }, ...model.safety.limitations.map((l) => el('li', {}, l))),
        ),
      ),
    ),
  );

  // Reserved extensible showcase slot for future per-model interactive animations/demos
  root.appendChild(el('div', { id: 'model-showcase-slot', class: 'showcase-slot', hidden: true }));

  // Lineage evolution rail
  root.appendChild(renderLineageStrip(model, MODELS));

  if (model.lifecycleEvents?.length) root.appendChild(renderLifecycleHistory(model.lifecycleEvents));

  // Technical specification dossier
  const specRows: ReadonlyArray<readonly [string, string | Node]> = [
    ['Architecture', model.specs.architectureDetails],
    [
      'Parameters',
      model.specs.parametersDisclosed
        ? model.specs.parametersLabel
        : badge(model.specs.parametersLabel, 'amber'),
    ],
    [
      'Weights & license',
      (() => {
        const prefix = model.specs.weights === 'open-weights' ? 'Open Weights' : 'Proprietary';
        const lic = model.specs.license.trim();
        return lic.toLowerCase().startsWith(prefix.toLowerCase()) ? lic : `${prefix} · ${lic}`;
      })(),
    ],
    ['Context window', `${model.specs.contextLabel} (${formatTokens(model.specs.contextWindowTokens)})`],
    ['Max output', `${model.specs.outputLabel} (${formatTokens(model.specs.maxOutputTokens)})`],
    ['Knowledge cutoff', model.specs.knowledgeCutoff],
    ['Input modalities', model.specs.modalitiesIn.join(', ')],
    ['Output modalities', model.specs.modalitiesOut.join(', ')],
    ['Reasoning control', model.specs.reasoningNote],
    [
      'Training disclosure',
      badge(
        model.specs.trainingDisclosure === 'detailed'
          ? 'Detailed disclosure'
          : model.specs.trainingDisclosure === 'partial'
            ? 'Partial disclosure'
            : 'Undisclosed',
        model.specs.trainingDisclosure === 'detailed' ? 'cyan' : 'amber',
      ),
    ],
  ];

  root.appendChild(
    el(
      'section',
      { class: 'page-section', 'aria-labelledby': 'specs-heading' },
      el('p', { class: 'eyebrow' }, 'Technical dossier'),
      el('h2', { id: 'specs-heading' }, 'Architecture, parameters & training'),
      el(
        'div',
        { class: 'visuals-grid' },
        renderContextScaleSvg(model, MODELS),
        renderModalityFlowSvg(model),
      ),
      el(
        'dl',
        { class: 'spec-sheet' },
        ...specRows.map(([term, value]) => el('div', { class: 'spec-row' }, el('dt', {}, term), el('dd', {}, value))),
      ),
      el(
        'div',
        { class: 'notes-box' },
        el('h3', {}, 'Training & architecture notes from official sources'),
        el('ul', { class: 'bullet-list' }, ...model.specs.trainingNotes.map((note) => el('li', {}, note))),
      ),
    ),
  );

  // Evolutionary capabilities & milestones
  root.appendChild(
    el(
      'section',
      { class: 'page-section', 'aria-labelledby': 'cap-heading' },
      el('p', { class: 'eyebrow' }, 'Capabilities & generational jumps'),
      el('h2', { id: 'cap-heading' }, 'What this model unlocked'),
      renderCapabilityTrackGrid(model),
      el(
        'div',
        { class: 'milestone-grid' },
        ...model.milestones.map((m) =>
          el(
            'article',
            { class: `milestone-card milestone-${m.kind}` },
            el(
              'div',
              { class: 'card-badges' },
              badge(m.area, 'sky'),
              badge(
                m.kind === 'new' ? 'New capability' : m.kind === 'upgraded' ? 'Upgraded' : 'Known limitation',
                m.kind === 'limitation' ? 'violet' : 'cyan',
              ),
            ),
            el('h3', {}, m.title),
            el('p', { class: 'muted' }, m.detail),
          ),
        ),
      ),
    ),
  );

  // Safety, alignment & limitations
  root.appendChild(
    el(
      'section',
      { class: 'page-section', 'aria-labelledby': 'safety-heading' },
      el('p', { class: 'eyebrow' }, 'System Card governance'),
      el('h2', { id: 'safety-heading' }, 'Safety evaluations, behavior & limitations'),
      el('div', { class: 'card-badges' }, badge(model.safety.framework, 'sky')),
      el('p', { class: 'safety-level-note' }, el('strong', {}, 'Classification: '), model.safety.level),
      el(
        'div',
        { class: 'notes-box' },
        el('h3', {}, 'Behavioral & safety findings'),
        el('ul', { class: 'bullet-list' }, ...model.safety.findings.map((f) => el('li', {}, f))),
        el('a', { href: '#evidence-heading' }, 'Review vendor-stated limitations ↑'),
      ),
    ),
  );

  // Vendor-reported benchmarks (secondary context) + Kvasir bridge box
  root.appendChild(
    el(
      'section',
      { class: 'page-section', 'aria-labelledby': 'bench-heading' },
      el('p', { class: 'eyebrow' }, 'Secondary context · Vendor-reported'),
      el('h2', { id: 'bench-heading' }, 'Official card benchmarks'),
      el(
        'p',
        { class: 'muted' },
        'These figures are quoted directly from the vendor model card or technical report. Harnesses, prompt templates, and reasoning budgets differ across labs. Use Kvasir for live independent benchmarks and cost per task.',
      ),
      renderVendorBenchmarksSvg(model),
      el(
        'div',
        { class: 'notes-box kvasir-bridge-box' },
        el('h3', {}, 'Live independent comparison on Kvasir'),
        el(
          'p',
          { class: 'muted' },
          model.kvasirKey
            ? `Canonical Kvasir key: ${model.kvasirKey}. Inspect live Artificial Analysis Intelligence Index, coding-agent runs, cost per task, and latency across effort levels.`
            : 'This historical release is no longer on the live Kvasir board, or uses an earlier benchmark series. Open Kvasir to compare current replacements.',
        ),
        el(
          'div',
          { class: 'hero-actions-row' },
          extLink('Open Kvasir live chart ↗', kvasirMapUrl, 'button primary-button'),
          extLink('Open Kvasir model table ↗', kvasirTableUrl, 'button'),
        ),
      ),
    ),
  );

  // Primary source provenance & local archive checksum
  root.appendChild(
    el(
      'section',
      { class: 'page-section', 'aria-labelledby': 'sources-heading' },
      el('p', { class: 'eyebrow' }, 'Provenance & preservation'),
      el('h2', { id: 'sources-heading' }, 'Primary sources & archive record'),
      el(
        'div',
        { class: 'notes-box provenance-box' },
        el(
          'dl',
          { class: 'spec-sheet' },
          el('div', { class: 'spec-row' }, el('dt', {}, 'Primary document'), el('dd', {}, extLink(model.source.primaryLabel, model.source.primaryUrl))),
          el('div', { class: 'spec-row' }, el('dt', {}, 'Card publication date'), el('dd', {}, model.cardDate)),
          el('div', { class: 'spec-row' }, el('dt', {}, 'Verified in Edda'), el('dd', {}, model.source.verifiedAt)),
          el(
            'div',
            { class: 'spec-row' },
            el('dt', {}, 'Local archive status'),
            el(
              'dd',
              {},
              archiveEntry?.status === 'archived'
                ? el(
                    'span',
                    { class: 'archive-proof' },
                    badge('Archived locally', 'cyan'),
                    el(
                      'code',
                      {},
                      `${archiveEntry.filename} · ${(archiveEntry.bytes / 1024).toFixed(1)} KB · sha256:${archiveEntry.sha256.slice(0, 16)}…`,
                    ),
                  )
                : badge(archiveEntry?.note ?? 'Primary HTTPS URL linked (local snapshot pending)', 'amber'),
            ),
          ),
        ),
        model.source.secondaryUrls.length > 0
          ? el(
              'div',
              { class: 'secondary-sources' },
              el('p', { class: 'eyebrow' }, 'Supporting official links'),
              el(
                'ul',
                { class: 'source-list' },
                ...model.source.secondaryUrls.map((item) => el('li', {}, extLink(item.label, item.url))),
              ),
            )
          : null,
      ),
    ),
  );
}

renderModelPage();
