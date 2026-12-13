import { compareModels, sortNewestFirst, type GenerationDiff } from '../core/evolution.ts';
import type { CapabilitySupport, ModelCard, VendorBenchmark } from '../core/types.ts';
import { TIMELINE_LANES } from './timeline.ts';
import { badge, clear, el, extLink, type SemanticTone } from './dom.ts';

export function buildComparePresets(models: readonly ModelCard[]) {
  const byId = new Map(models.map((model) => [model.id, model]));
  return sortNewestFirst(models).flatMap((target) => {
    const base = target.predecessorId && byId.get(target.predecessorId);
    if (!base) return [];
    return [{
      label: `${base.name} → ${target.name}`,
      baseId: base.id,
      targetId: target.id,
    }];
  });
}

function modelPicker(id: string, models: readonly ModelCard[], selected: string) {
  const select = el('select', { id, class: 'select-control' });
  for (const lane of TIMELINE_LANES) {
    const group = el('optgroup', { label: lane.label });
    for (const model of models) {
      if (model.vendorId !== lane.id) continue;
      group.append(el('option', { value: model.id, selected: model.id === selected }, `${model.name} (${model.releaseDate})`));
    }
    if (group.childElementCount) select.append(group);
  }
  return select;
}

function sourceLine(model: ModelCard) {
  return el('p', { class: 'diff-source muted' },
    extLink(`${model.name} ↗`, model.source.primaryUrl),
    ` · Verified ${model.source.verifiedAt} · `,
    el('a', { href: `./models/${model.id}/#sources-heading`, 'aria-label': `All sources for ${model.name}` }, 'All sources'),
  );
}

function releaseSummary(diff: GenerationDiff, direct: boolean) {
  const { base, target } = diff;
  const changes = direct ? target.deltaFromPredecessor : [];
  const heading = direct ? `${base.name} → ${target.name}` : `${base.name} and ${target.name}`;
  const relation = direct ? 'Direct successor' : diff.sameFamily ? 'Same family' : 'Different families';
  const summary = el('section', { class: 'diff-summary' },
    el('p', { class: 'eyebrow' }, `${relation} · ${diff.elapsedLabel}`),
    el('h3', {}, heading),
  );
  if (changes.length) {
    summary.append(
      el('div', { class: 'diff-columns' },
        el('div', { class: 'diff-change' }, el('h4', {}, 'What changed'), el('p', {}, changes[0])),
        el('div', { class: 'diff-limit' }, el('h4', {}, `${target.shortName} limitation`),
          el('p', {}, target.safety.limitations[0] ?? 'Undisclosed')),
      ),
    );
    if (changes.length > 1) {
      summary.append(el('details', {},
        el('summary', {}, `More release notes (${changes.length - 1})`),
        el('ul', { class: 'bullet-list' }, ...changes.slice(1).map((text) => el('li', {}, text))),
      ));
    }
  } else {
    summary.append(el('div', { class: 'diff-columns' }, ...[base, target].map((model) =>
      el('div', { class: 'diff-change' },
        el('h4', {}, model.name), el('p', {}, model.releaseHighlight),
        el('p', {}, el('strong', {}, 'Limitation · '), model.safety.limitations[0] ?? 'Undisclosed'),
      ),
    )));
  }
  summary.append(el('div', { class: 'diff-sources' }, sourceLine(base), sourceLine(target)));
  return summary;
}

function vendorResults(diff: GenerationDiff) {
  const { base, target, sharedBenchmarks } = diff;
  const section = el('section', { class: 'diff-panel' },
    el('h3', {}, 'Vendor-reported benchmarks'),
    el('p', { class: 'muted' }, sharedBenchmarks.length
      ? 'These results share a test name and unit. Methods and effort can differ. Check the notes before you compare scores.'
      : 'No entries in these two benchmark lists share an exact name and unit. Check each card for separate results.'),
  );
  const runs = (model: ModelCard, entries: VendorBenchmark[]) => el('div', { class: 'diff-runs' },
    el('h4', {}, model.name),
    ...entries.map((run) => el('div', {},
      el('strong', {}, `${run.value}${run.unit === '%' ? '%' : ' ' + run.unit}`),
      ` · ${run.mode || 'Mode undisclosed'}`,
      run.note ? el('p', { class: 'muted' }, run.note) : null,
    )),
  );
  for (const group of sharedBenchmarks) {
    section.append(el('details', {},
      el('summary', {}, group.name),
      el('div', { class: 'diff-columns' }, runs(base, group.base), runs(target, group.target)),
    ));
  }
  return section;
}

const SUPPORT_LABEL: Record<CapabilitySupport, string> = {
  absent: 'Absent',
  preview: 'Preview',
  supported: 'Supported',
};

const SUPPORT_TONE: Record<CapabilitySupport, SemanticTone> = {
  absent: 'dim',
  preview: 'amber',
  supported: 'cyan',
};

export function renderComparator(
  container: HTMLElement,
  models: readonly ModelCard[],
  selectedA: string,
  selectedB: string,
  onChange: (nextA: string, nextB: string) => void,
  onShare: () => void,
): void {
  const ordered = sortNewestFirst(models);
  const first = ordered.find((m) => m.id === selectedA) ?? ordered.at(-1);
  const second = ordered.find((m) => m.id === selectedB) ?? ordered[0];
  if (!first || !second) return;
  const previous = container.contains(document.activeElement) ? document.activeElement?.id : null;
  clear(container);
  const selectA = modelPicker('compare-a', ordered, first.id);
  const selectB = modelPicker('compare-b', ordered, second.id);
  const pairs = el('select', { id: 'release-pair', class: 'select-control' },
    el('option', { value: '', selected: true, disabled: true }, 'Select a release pair'),
  );
  for (const pair of buildComparePresets(models)) {
    const active = (pair.baseId === first.id && pair.targetId === second.id)
      || (pair.baseId === second.id && pair.targetId === first.id);
    pairs.append(el('option', { value: pair.targetId, selected: active }, pair.label));
  }
  pairs.addEventListener('change', () => {
    const target = ordered.find((model) => model.id === pairs.value);
    if (target?.predecessorId) onChange(target.predecessorId, target.id);
  });
  selectA.addEventListener('change', () => onChange(selectA.value, selectB.value));
  selectB.addEventListener('change', () => onChange(selectA.value, selectB.value));
  const share = el('button', { class: 'button primary-button', type: 'button' }, 'Copy diff link');
  share.disabled = first.id === second.id;
  share.addEventListener('click', onShare);
  const field = (label: string, select: HTMLSelectElement) =>
    el('div', { class: 'field-group' }, el('label', { class: 'eyebrow', for: select.id }, label), select);
  container.append(el('div', { class: 'compare-controls' },
    field('Model A', selectA), field('Model B', selectB), field('Direct successors', pairs), share,
  ));
  // Restore focus after a keyboard selection.
  if (previous) document.getElementById(previous)?.focus({ preventScroll: true });

  if (first.id === second.id) {
    container.append(el('p', { role: 'status' }, 'Select two different models.'));
    return;
  }

  const diff = compareModels(first, second);
  const gains = diff.unlockedCapabilities.length;
  const losses = diff.capabilityDeltas.filter((row) => row.direction === 'lost').length;
  const direct = diff.target.predecessorId === diff.base.id;
  const context = diff.contextRatio == null ? 'Undisclosed' : `${Number(diff.contextRatio.toFixed(2))}×`;
  container.append(releaseSummary(diff, direct));

  // Capability evolution track matrix
  const capSection = el(
    'details', { class: 'diff-panel' },
    el('summary', {}, 'Capability tracks · ', direct
      ? `${gains} gained · ${losses} reduced`
      : `${gains + losses} of ${diff.capabilityDeltas.length} differ`),
    el('p', { class: 'muted' }, `${diff.base.name} → ${diff.target.name}`),
    el(
      'div',
      { class: 'cap-diff-grid' },
      ...diff.capabilityDeltas.map((row) =>
        el(
          'div',
          { class: direct ? `cap-diff-row cap-diff-${row.direction}` : 'cap-diff-row' },
          el('span', { class: 'cap-diff-label' }, row.label),
          el(
            'div',
            { class: 'cap-diff-badges' },
            badge(SUPPORT_LABEL[row.base], SUPPORT_TONE[row.base]),
            el('span', { class: 'muted', 'aria-hidden': 'true' }, '→'),
            badge(SUPPORT_LABEL[row.target], SUPPORT_TONE[row.target]),
            direct && row.direction === 'gained'
              ? badge('Increased', 'cyan')
              : direct && row.direction === 'lost'
                ? badge('Reduced', 'violet')
                : null,
          ),
        ),
      ),
    ),
  );
  container.appendChild(capSection);

  // Technical spec diff table (responsive-table pattern)
  const specRows: ReadonlyArray<readonly [string, string, string, boolean]> = [
    ['Release date', diff.base.releaseDate, diff.target.releaseDate, false],
    ['Architecture', diff.base.specs.architectureDetails, diff.target.specs.architectureDetails, diff.base.specs.architectureDetails !== diff.target.specs.architectureDetails],
    ['Parameters', diff.base.specs.parametersLabel, diff.target.specs.parametersLabel, diff.base.specs.parametersLabel !== diff.target.specs.parametersLabel],
    ['Weights & license', `${diff.base.specs.weights === 'open-weights' ? 'Open Weights' : 'Proprietary'} (${diff.base.specs.license})`, `${diff.target.specs.weights === 'open-weights' ? 'Open Weights' : 'Proprietary'} (${diff.target.specs.license})`, diff.base.specs.weights !== diff.target.specs.weights],
    ['Context window', diff.base.specs.contextLabel, diff.target.specs.contextLabel, diff.base.specs.contextWindowTokens !== diff.target.specs.contextWindowTokens],
    ['Max output', diff.base.specs.outputLabel, diff.target.specs.outputLabel, diff.base.specs.maxOutputTokens !== diff.target.specs.maxOutputTokens],
    ['Knowledge cutoff', diff.base.specs.knowledgeCutoff, diff.target.specs.knowledgeCutoff, diff.base.specs.knowledgeCutoff !== diff.target.specs.knowledgeCutoff],
    ['Input modalities', diff.base.specs.modalitiesIn.join(', '), diff.target.specs.modalitiesIn.join(', '), diff.newModalitiesIn.length > 0 || diff.base.specs.modalitiesIn.length !== diff.target.specs.modalitiesIn.length],
    ['Output modalities', diff.base.specs.modalitiesOut.join(', '), diff.target.specs.modalitiesOut.join(', '), diff.newModalitiesOut.length > 0 || diff.base.specs.modalitiesOut.length !== diff.target.specs.modalitiesOut.length],
    ['Reasoning control', diff.base.specs.reasoningNote, diff.target.specs.reasoningNote, diff.base.specs.reasoningMode !== diff.target.specs.reasoningMode],
    ['Training disclosure', formatDisclosure(diff.base.specs.trainingDisclosure), formatDisclosure(diff.target.specs.trainingDisclosure), diff.base.specs.trainingDisclosure !== diff.target.specs.trainingDisclosure],
    ['Safety posture', `${diff.base.safety.framework} · ${diff.base.safety.level}`, `${diff.target.safety.framework} · ${diff.target.safety.level}`, diff.base.safety.level !== diff.target.safety.level],
  ];

  const specTable = el(
    'div',
    { class: 'table-wrapper', tabindex: '0', role: 'region', 'aria-labelledby': 'diff-spec-caption' },
    el(
      'table',
      { class: 'data-table diff-spec-table' },
      el('caption', { id: 'diff-spec-caption' }, `Technical specification comparison: ${diff.base.name} vs ${diff.target.name}`),
      el(
        'thead',
        {},
        el(
          'tr',
          {},
          el('th', { scope: 'col' }, 'Specification'),
          el('th', { scope: 'col' }, `${diff.base.name} (${diff.base.releaseDate})`),
          el('th', { scope: 'col' }, `${diff.target.name} (${diff.target.releaseDate})`),
        ),
      ),
      el(
        'tbody',
        {},
        ...specRows.map(([label, baseVal, targetVal, changed]) =>
          el(
            'tr',
            { class: changed ? 'row-changed' : undefined },
            el('th', { scope: 'row' }, label),
            el('td', { 'data-label': diff.base.shortName }, formatSpecCell(baseVal)),
            el('td', { 'data-label': diff.target.shortName }, formatSpecCell(targetVal)),
          ),
        ),
      ),
    ),
  );
  container.appendChild(
    el('details', { class: 'diff-panel' },
      el('summary', {}, `Technical specifications · Context ratio ${context}`), specTable),
  );

  container.append(vendorResults(diff));

  // Open full model pages footer
  container.appendChild(
    el(
      'div',
      { class: 'diff-links-row' },
      el('a', { class: 'button', href: `./models/${diff.base.id}/` }, `Open ${diff.base.name} card →`),
      el('a', { class: 'button primary-button', href: `./models/${diff.target.id}/` }, `Open ${diff.target.name} card →`),
      el(
        'a',
        { class: 'button', href: 'https://kvasir.blinkneuron.eu', target: '_blank', rel: 'noopener noreferrer' },
        'Check live independent benchmarks on Kvasir ↗',
      ),
    ),
  );
}

function formatDisclosure(level: ModelCard['specs']['trainingDisclosure']): string {
  if (level === 'detailed') return 'Detailed disclosure';
  if (level === 'partial') return 'Partial disclosure';
  return 'Undisclosed';
}

function formatSpecCell(text: string): Node {
  if (/^undisclosed/i.test(text.trim())) {
    return badge(text, 'amber');
  }
  return document.createTextNode(text);
}
