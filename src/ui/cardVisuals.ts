import {
  CAPABILITY_TRACK_LABELS,
  CAPABILITY_TRACK_ORDER,
  formatElapsedSpan,
  parseIsoDateMs,
  formatTokens,
  getLineageBranches,
} from '../core/evolution.ts';
import type { CapabilitySupport, ModelCard } from '../core/types.ts';
import { badge, el, svg, type SemanticTone } from './dom.ts';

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

export function renderContextScaleSvg(model: ModelCard, allModels: readonly ModelCard[]): HTMLElement {
  const maxContext = Math.max(...allModels.map((m) => m.specs.contextWindowTokens ?? 0), 1_000_000);
  const maxOutput = Math.max(...allModels.map((m) => m.specs.maxOutputTokens ?? 0), 128_000);

  const width = 640;
  const height = 112;
  const labelW = 148;
  const trackW = 360;

  const ctxTokens = model.specs.contextWindowTokens;
  const outTokens = model.specs.maxOutputTokens;
  // Use log10 scaling so 128K, 200K, 1M, and 2M stay readable on one axis.
  const logRatio = (val: number | null, max: number) => {
    if (!val || val <= 0) return 0;
    const minLog = Math.log10(8_000);
    const maxLog = Math.log10(Math.max(max, 16_000));
    return Math.min(1, Math.max(0.06, (Math.log10(val) - minLog) / Math.max(maxLog - minLog, 0.1)));
  };

  const ctxW = Math.round(logRatio(ctxTokens, maxContext) * trackW);
  const outW = Math.round(logRatio(outTokens, maxOutput) * trackW);

  const chart = svg('svg', {
    class: 'scale-svg',
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': `Context window ${formatTokens(ctxTokens)} and max output ${formatTokens(outTokens)} on a logarithmic catalog scale`,
  });

  // Context bar
  chart.appendChild(svg('text', { class: 'scale-label', x: 0, y: 34 }, 'Context window'));
  chart.appendChild(svg('rect', { class: 'scale-track', x: labelW, y: 20, width: trackW, height: 18, rx: 4 }));
  if (ctxW > 0) {
    chart.appendChild(svg('rect', { class: 'scale-fill-cyan', x: labelW, y: 20, width: ctxW, height: 18, rx: 4 }));
  }
  chart.appendChild(
    svg('text', { class: 'scale-value', x: labelW + trackW + 14, y: 34 }, formatTokens(ctxTokens)),
  );

  // Output bar
  chart.appendChild(svg('text', { class: 'scale-label', x: 0, y: 80 }, 'Max output'));
  chart.appendChild(svg('rect', { class: 'scale-track', x: labelW, y: 66, width: trackW, height: 18, rx: 4 }));
  if (outW > 0) {
    chart.appendChild(svg('rect', { class: 'scale-fill-sky', x: labelW, y: 66, width: outW, height: 18, rx: 4 }));
  }
  chart.appendChild(
    svg('text', { class: 'scale-value', x: labelW + trackW + 14, y: 80 }, formatTokens(outTokens)),
  );

  return el(
    'div',
    { class: 'visual-card' },
    el('p', { class: 'eyebrow' }, 'Token capacity (log scale vs catalog frontier)'),
    chart,
    el(
      'p',
      { class: 'muted mono-small' },
      `Catalog max context: ${formatTokens(maxContext)} · Catalog max output: ${formatTokens(maxOutput)}`,
    ),
  );
}

export function renderModalityFlowSvg(model: ModelCard): HTMLElement {
  const width = 640;
  const height = 160;
  const inputs = model.specs.modalitiesIn;
  const outputs = model.specs.modalitiesOut;

  const chart = svg('svg', {
    class: 'flow-svg',
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': `Modality pipeline: inputs ${inputs.join(', ')} through ${model.specs.reasoningMode} reasoning to outputs ${outputs.join(', ')}`,
  });

  const centerX = 320;
  const centerY = 80;

  // Input nodes on left
  inputs.forEach((mod, idx) => {
    const y = Math.round(((idx + 1) / (inputs.length + 1)) * height);
    chart.appendChild(
      svg('path', {
        class: 'flow-edge-in',
        d: `M 122 ${y} C 185 ${y}, 190 ${centerY}, 240 ${centerY}`,
      }),
    );
    chart.appendChild(svg('rect', { class: 'flow-pill', x: 12, y: y - 13, width: 110, height: 26, rx: 6 }));
    chart.appendChild(svg('text', { class: 'flow-text', x: 67, y: y + 4, 'text-anchor': 'middle' }, mod.toUpperCase()));
  });

  // Output nodes on right
  outputs.forEach((mod, idx) => {
    const y = Math.round(((idx + 1) / (outputs.length + 1)) * height);
    chart.appendChild(
      svg('path', {
        class: 'flow-edge-out',
        d: `M 400 ${centerY} C 450 ${centerY}, 455 ${y}, 518 ${y}`,
      }),
    );
    chart.appendChild(svg('rect', { class: 'flow-pill-out', x: 518, y: y - 13, width: 110, height: 26, rx: 6 }));
    chart.appendChild(svg('text', { class: 'flow-text', x: 573, y: y + 4, 'text-anchor': 'middle' }, mod.toUpperCase()));
  });

  // Center architecture / reasoning core box
  chart.appendChild(svg('rect', { class: 'flow-core', x: 240, y: 36, width: 160, height: 88, rx: 10 }));
  chart.appendChild(
    svg('text', { class: 'flow-core-title', x: centerX, y: 72, 'text-anchor': 'middle' }, model.specs.architectureType.toUpperCase()),
  );
  chart.appendChild(
    svg('text', { class: 'flow-core-sub', x: centerX, y: 96, 'text-anchor': 'middle' }, model.specs.reasoningMode.replace('-', ' ')),
  );

  return el(
    'div',
    { class: 'visual-card' },
    el('p', { class: 'eyebrow' }, 'Input → core → output modality map'),
    chart,
    el('p', { class: 'muted mono-small' }, model.specs.reasoningNote),
  );
}

export function renderLineageStrip(model: ModelCard, allModels: readonly ModelCard[]): HTMLElement {
  const { path, siblings, children } = getLineageBranches(allModels, model);
  const parent = path.at(-2);
  function card(step: ModelCard, from?: ModelCard) {
    const current = step.id === model.id;
    const days = from ? (parseIsoDateMs(step.releaseDate) - parseIsoDateMs(from.releaseDate)) / 86_400_000 : 0;
    const span = !from
      ? ''
      : days === 0
        ? 'Same day as'
        : days === 1
          ? '1 day after'
          : days < 45
            ? `${days} days after`
            : `${formatElapsedSpan(from.releaseDate, step.releaseDate)} (${days} days) after`;
    return el(
      'li',
      { class: current ? 'lineage-node lineage-node-current' : 'lineage-node', 'data-model': step.id },
      el(
        current ? 'span' : 'a',
        { class: 'lineage-card', href: current ? undefined : `../${step.id}/`, 'aria-current': current ? 'page' : undefined },
        el('span', { class: 'mono-small' }, step.releaseDate),
        el('strong', {}, step.name),
        from ? el('span', { class: 'lineage-gap' }, `${span} ${from.name}`) : null,
        el('span', { class: 'lineage-highlight-text' }, step.releaseHighlight),
      ),
    );
  }
  return el(
    'section',
    { class: 'lineage-strip', 'aria-labelledby': 'lineage-heading' },
    el(
      'div',
      { class: 'lineage-strip-head' },
      el('div', {}, el('p', { class: 'eyebrow' }, 'Family evolution'), el('h2', { id: 'lineage-heading' }, `${model.familyName} lineage`)),
      model.predecessorId
        ? el(
            'a',
            { class: 'button primary-button', href: `../../#a=${model.predecessorId}&b=${model.id}` },
            'Diff against predecessor →',
          )
        : null,
    ),
    el('h3', {}, path.length > 1 ? 'Ancestor path to this model' : 'First model in this lineage'),
    el('ol', { class: 'lineage-nodes' }, ...path.map((step, i) => card(step, path[i - 1]))),
    siblings.length && parent ? el('h3', {}, `Parallel branches from ${parent.name}`) : null,
    siblings.length && parent ? el('ul', { class: 'lineage-nodes siblings' }, ...siblings.map((step) => card(step, parent))) : null,
    children.length ? el('h3', {}, `Direct successors of ${model.name}`) : null,
    children.length ? el('ul', { class: 'lineage-nodes successors' }, ...children.map((step) => card(step, model))) : null,
  );
}

export function renderCapabilityTrackGrid(model: ModelCard): HTMLElement {
  return el(
    'div',
    { class: 'cap-grid' },
    ...CAPABILITY_TRACK_ORDER.map((key) => {
      const level = model.capabilityTracks[key];
      return el(
        'div',
        { class: 'cap-tile' },
        el('span', { class: 'cap-tile-name' }, CAPABILITY_TRACK_LABELS[key]),
        badge(SUPPORT_LABEL[level], SUPPORT_TONE[level]),
      );
    }),
  );
}

export function renderVendorBenchmarksSvg(model: ModelCard): HTMLElement {
  if (model.benchmarks.length === 0) {
    return el('p', { class: 'muted' }, 'No comparable benchmark figures were listed on this primary card.');
  }

  const width = 780;
  const labelW = 290;
  const barW = 360;
  const rowH = 48;
  const height = model.benchmarks.length * rowH + 16;

  const chart = svg('svg', {
    class: 'bench-svg',
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': `Vendor-reported benchmarks for ${model.name}`,
  });

  model.benchmarks.forEach((bench, idx) => {
    const y = 10 + idx * rowH;
    const maxScale = bench.unit === '%' ? 100 : Math.max(bench.value * 1.15, 100);
    const fillW = Math.max(6, Math.round((bench.value / maxScale) * barW));
    const suffix = bench.unit === '%' ? '%' : '';
    const shortName = bench.name.length > 34 ? `${bench.name.slice(0, 33)}…` : bench.name;
    const shortMode = bench.mode && bench.mode.length > 42 ? `${bench.mode.slice(0, 41)}…` : bench.mode;

    const labelEl = svg('text', { class: 'bench-label', x: 0, y: y + 16 }, shortName);
    labelEl.appendChild(svg('title', {}, bench.name));
    chart.appendChild(labelEl);
    if (shortMode) {
      const modeEl = svg('text', { class: 'bench-mode', x: 0, y: y + 33 }, shortMode);
      modeEl.appendChild(svg('title', {}, bench.mode));
      chart.appendChild(modeEl);
    }
    chart.appendChild(svg('rect', { class: 'scale-track', x: labelW, y: y + 6, width: barW, height: 14, rx: 4 }));
    chart.appendChild(svg('rect', { class: 'scale-fill-cyan', x: labelW, y: y + 6, width: fillW, height: 14, rx: 4 }));
    chart.appendChild(
      svg('text', { class: 'scale-value', x: labelW + barW + 14, y: y + 18 }, `${bench.value}${suffix}`),
    );
  });

  return el('div', { class: 'bench-scroll' }, chart);
}
