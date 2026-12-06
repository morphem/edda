import { compareModels, formatTokens, sortChronological } from '../core/evolution.ts';
import type { CapabilitySupport, ModelCard } from '../core/types.ts';
import { badge, clear, el, svg, type SemanticTone } from './dom.ts';

export interface ComparePreset {
  label: string;
  baseId: string;
  targetId: string;
}

export function buildComparePresets(models: readonly ModelCard[]): ComparePreset[] {
  const byFamily = new Map<string, ModelCard[]>();
  for (const model of sortChronological(models)) {
    const list = byFamily.get(model.familyId) ?? [];
    list.push(model);
    byFamily.set(model.familyId, list);
  }

  const presets: ComparePreset[] = [];
  for (const [, list] of byFamily) {
    if (list.length >= 2) {
      const first = list[0];
      const last = list[list.length - 1];
      presets.push({
        label: `${first.familyName}: ${first.shortName} → ${last.shortName}`,
        baseId: first.id,
        targetId: last.id,
      });
    }
  }
  return presets.slice(0, 6);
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
  clear(container);
  const ordered = sortChronological(models);
  const byId = new Map(ordered.map((m) => [m.id, m]));
  const first = byId.get(selectedA) ?? ordered[0];
  const second = byId.get(selectedB) ?? ordered[ordered.length - 1];
  if (!first || !second) return;

  const presets = buildComparePresets(ordered);

  // Quick lineage jump presets
  if (presets.length > 0) {
    const presetRow = el(
      'div',
      { class: 'preset-row', role: 'group', 'aria-label': 'Quick lineage comparisons' },
      el('span', { class: 'eyebrow preset-label' }, 'Lineage jumps'),
      ...presets.map((preset) => {
        const active =
          (first.id === preset.baseId && second.id === preset.targetId) ||
          (first.id === preset.targetId && second.id === preset.baseId);
        const btn = el(
          'button',
          {
            class: active ? 'button preset-button preset-active' : 'button preset-button',
            type: 'button',
          },
          preset.label,
        );
        btn.addEventListener('click', () => onChange(preset.baseId, preset.targetId));
        return btn;
      }),
    );
    container.appendChild(presetRow);
  }

  // Model pickers
  const selectA = buildSelect('compare-a', 'Base model (earlier)', ordered, first.id);
  const selectB = buildSelect('compare-b', 'Target model (later)', ordered, second.id);
  selectA.addEventListener('change', () => onChange(selectA.value, selectB.value));
  selectB.addEventListener('change', () => onChange(selectA.value, selectB.value));

  const swapBtn = el('button', { class: 'button', type: 'button' }, 'Swap');
  swapBtn.addEventListener('click', () => onChange(selectB.value, selectA.value));

  const shareBtn = el('button', { class: 'button primary-button', type: 'button' }, 'Copy diff link');
  shareBtn.addEventListener('click', onShare);

  container.appendChild(
    el(
      'div',
      { class: 'compare-controls' },
      el('label', { class: 'field-group' }, el('span', { class: 'eyebrow' }, 'Model A'), selectA),
      el('label', { class: 'field-group' }, el('span', { class: 'eyebrow' }, 'Model B'), selectB),
      el('div', { class: 'compare-buttons' }, swapBtn, shareBtn),
    ),
  );

  if (first.id === second.id) {
    container.appendChild(
      el('p', { class: 'muted compare-notice' }, 'Pick two different models to inspect their generational diff.'),
    );
    return;
  }

  const diff = compareModels(first, second);

  // Elapsed banner
  const summaryCards = el(
    'div',
    { class: 'diff-summary-grid' },
    el(
      'article',
      { class: 'stat-card' },
      el('p', { class: 'eyebrow' }, 'Time span'),
      el('p', { class: 'stat-value' }, diff.elapsedLabel),
      el('p', { class: 'muted' }, `${diff.base.releaseDate} → ${diff.target.releaseDate}`),
    ),
    el(
      'article',
      { class: 'stat-card' },
      el('p', { class: 'eyebrow' }, 'Capability unlocks'),
      el('p', { class: 'stat-value stat-cyan' }, String(diff.unlockedCapabilities.length)),
      el(
        'p',
        { class: 'muted' },
        diff.unlockedCapabilities.length > 0
          ? diff.unlockedCapabilities.map((c) => c.label).slice(0, 2).join(' · ')
          : 'Same tracked capability tier',
      ),
    ),
    el(
      'article',
      { class: 'stat-card' },
      el('p', { class: 'eyebrow' }, 'Context scaling'),
      el(
        'p',
        { class: 'stat-value stat-sky' },
        diff.contextRatio != null ? `${Number(diff.contextRatio.toFixed(1))}×` : 'N/A',
      ),
      el(
        'p',
        { class: 'muted' },
        `${formatTokens(diff.base.specs.contextWindowTokens)} → ${formatTokens(diff.target.specs.contextWindowTokens)}`,
      ),
    ),
    el(
      'article',
      { class: 'stat-card' },
      el('p', { class: 'eyebrow' }, 'Shared benchmarks'),
      el('p', { class: 'stat-value' }, String(diff.sharedBenchmarks.length)),
      el('p', { class: 'muted' }, 'Vendor-reported in both cards'),
    ),
  );
  container.appendChild(summaryCards);

  // Capability evolution track matrix
  const capSection = el(
    'section',
    { class: 'diff-panel', 'aria-labelledby': 'diff-cap-heading' },
    el('h3', { id: 'diff-cap-heading' }, 'Evolutionary capability tracks'),
    el('p', { class: 'muted' }, `Verified capabilities moving from ${diff.base.name} to ${diff.target.name}.`),
    el(
      'div',
      { class: 'cap-diff-grid' },
      ...diff.capabilityDeltas.map((row) =>
        el(
          'div',
          { class: `cap-diff-row cap-diff-${row.direction}` },
          el('span', { class: 'cap-diff-label' }, row.label),
          el(
            'div',
            { class: 'cap-diff-badges' },
            badge(SUPPORT_LABEL[row.base], SUPPORT_TONE[row.base]),
            el('span', { class: 'muted', 'aria-hidden': 'true' }, '→'),
            badge(SUPPORT_LABEL[row.target], SUPPORT_TONE[row.target]),
            row.direction === 'gained'
              ? badge('Unlocked', 'cyan')
              : row.direction === 'lost'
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
    ['Input modalities', diff.base.specs.modalitiesIn.join(', '), diff.target.specs.modalitiesIn.join(', '), diff.newModalitiesIn.length > 0],
    ['Reasoning control', diff.base.specs.reasoningNote, diff.target.specs.reasoningNote, diff.base.specs.reasoningMode !== diff.target.specs.reasoningMode],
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
    el('section', { class: 'diff-panel' }, el('h3', {}, 'Technical specification diff'), specTable),
  );

  // Shared vendor-reported benchmark shifts (SVG slope/bar comparison)
  if (diff.sharedBenchmarks.length > 0) {
    container.appendChild(renderBenchmarkDiffChart(diff.base, diff.target, diff.sharedBenchmarks));
  }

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

function formatSpecCell(text: string): Node {
  if (/^undisclosed/i.test(text.trim())) {
    return badge(text, 'amber');
  }
  return document.createTextNode(text);
}

function buildSelect(id: string, ariaLabel: string, models: readonly ModelCard[], selectedId: string): HTMLSelectElement {
  const select = el('select', { id, class: 'select-control', 'aria-label': ariaLabel });
  for (const model of models) {
    const option = el('option', { value: model.id, selected: model.id === selectedId }, `${model.name} (${model.releaseDate})`);
    select.appendChild(option);
  }
  return select;
}

function renderBenchmarkDiffChart(
  base: ModelCard,
  target: ModelCard,
  rows: ReadonlyArray<{
    name: string;
    unit: '%' | 'elo' | 'score';
    baseValue: number;
    targetValue: number;
    delta: number;
    baseMode?: string;
    targetMode?: string;
  }>,
): HTMLElement {
  const width = 840;
  const labelW = 265;
  const barW = 390;
  const rowH = 52;
  const height = rows.length * rowH + 24;

  const chart = svg('svg', {
    class: 'bench-diff-svg',
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': `Vendor-reported benchmark shift from ${base.name} to ${target.name}`,
  });

  rows.forEach((row, idx) => {
    const y = 14 + idx * rowH;
    const maxScale = row.unit === '%' ? 100 : Math.max(row.baseValue, row.targetValue, 100);
    const xBase = Math.round(labelW + (row.baseValue / maxScale) * barW);
    const xTarget = Math.round(labelW + (row.targetValue / maxScale) * barW);
    const gained = row.delta >= 0;
    const shortName = row.name.length > 32 ? `${row.name.slice(0, 31)}…` : row.name;

    const labelEl = svg('text', { class: 'bench-label', x: 0, y: y + 18 }, shortName);
    labelEl.appendChild(svg('title', {}, row.name));
    chart.appendChild(labelEl);
    chart.appendChild(svg('line', { class: 'bench-track', x1: labelW, y1: y + 14, x2: labelW + barW, y2: y + 14 }));
    chart.appendChild(
      svg('line', {
        class: gained ? 'bench-span-gain' : 'bench-span-loss',
        x1: Math.min(xBase, xTarget),
        y1: y + 14,
        x2: Math.max(xBase, xTarget),
        y2: y + 14,
      }),
    );
    chart.appendChild(svg('circle', { class: 'bench-dot-base', cx: xBase, cy: y + 14, r: 5.5 }));
    chart.appendChild(svg('circle', { class: gained ? 'bench-dot-gain' : 'bench-dot-loss', cx: xTarget, cy: y + 14, r: 6 }));

    const suffix = row.unit === '%' ? '%' : '';
    const sign = row.delta > 0 ? '+' : '';
    chart.appendChild(
      svg(
        'text',
        { class: gained ? 'bench-delta-gain' : 'bench-delta-loss', x: labelW + barW + 14, y: y + 18 },
        `${row.baseValue}${suffix} → ${row.targetValue}${suffix} (${sign}${row.delta}${suffix})`,
      ),
    );
  });

  return el(
    'section',
    { class: 'diff-panel' },
    el('h3', {}, 'Vendor-reported benchmark shift'),
    el(
      'p',
      { class: 'muted' },
      'Scores come directly from each official card and may use different harnesses or effort levels. Compare live independent scores on Kvasir.',
    ),
    el('div', { class: 'bench-scroll' }, chart),
    el(
      'ul',
      { class: 'legend', 'aria-label': 'Benchmark chart key' },
      el('li', { 'data-tone': 'dim' }, `Hollow dot: ${base.shortName}`),
      el('li', { 'data-tone': 'cyan' }, `Filled cyan dot: ${target.shortName} gain`),
      el('li', { 'data-tone': 'violet' }, `Filled violet dot: ${target.shortName} drop`),
    ),
  );
}
