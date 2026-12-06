import { computeTimelineLayout, formatElapsedSpan, formatTokens, parseIsoDateMs } from '../core/evolution.ts';
import type { ModelCard, VendorId } from '../core/types.ts';
import { badge, clear, el, svg } from './dom.ts';

export const TIMELINE_LANES: readonly { id: VendorId; label: string }[] = [
  { id: 'anthropic', label: 'Anthropic' },
  { id: 'openai', label: 'OpenAI' },
  { id: 'google', label: 'Google' },
  { id: 'meta', label: 'Meta' },
  { id: 'xai', label: 'xAI' },
  { id: 'deepseek', label: 'DeepSeek' },
  { id: 'qwen', label: 'Alibaba Qwen' },
  { id: 'zhipu', label: 'Zhipu AI' },
  { id: 'moonshot', label: 'Moonshot AI' },
  { id: 'minimax', label: 'MiniMax' },
];

export type TimelineMode = 'lanes' | 'unified';

export interface TimelineCallbacks {
  onFocusChange: (familyId: string) => void;
  onModeChange: (mode: TimelineMode) => void;
  onSelectCompare: (slot: 'a' | 'b', modelId: string) => void;
}

export function renderTimeline(
  container: HTMLElement,
  models: readonly ModelCard[],
  focusFamily: string,
  mode: TimelineMode,
  selectedId: string | null,
  callbacks: TimelineCallbacks,
): void {
  clear(container);

  const families = Array.from(
    new Map(models.map((m) => [m.familyId, { id: m.familyId, name: m.familyName }])).values(),
  ).sort((a, b) => a.name.localeCompare(b.name));

  // Toolbar: Layout mode switch (Swimlanes vs Unified axis) + Lineage focus chips
  const modeSwitch = el(
    'div',
    { class: 'timeline-mode-switch', role: 'radiogroup', 'aria-label': 'Timeline layout mode' },
    createRadioOption('timeline-mode', 'lanes', 'Swimlanes by lab', mode === 'lanes', () => callbacks.onModeChange('lanes')),
    createRadioOption('timeline-mode', 'unified', 'Unified axis', mode === 'unified', () => callbacks.onModeChange('unified')),
  );

  const focusBar = el(
    'div',
    { class: 'timeline-focus-bar', role: 'radiogroup', 'aria-label': 'Highlight model lineage' },
    createRadioOption('timeline-focus', 'all', 'All lineages', focusFamily === 'all', () => callbacks.onFocusChange('all')),
    ...families.map((fam) =>
      createRadioOption('timeline-focus', fam.id, fam.name, focusFamily === fam.id, () => callbacks.onFocusChange(fam.id)),
    ),
  );

  container.appendChild(el('div', { class: 'timeline-toolbar' }, modeSwitch, focusBar));

  const width = 1220;
  const padLeft = mode === 'lanes' ? 140 : 54;
  const padRight = 64;
  const padTop = 36;
  const laneHeight = 54;
  const padBottom = 50;
  const height = mode === 'lanes' ? padTop + TIMELINE_LANES.length * laneHeight + padBottom : 364;
  const plotWidth = width - padLeft - padRight;

  const layout = computeTimelineLayout(
    models,
    TIMELINE_LANES.map((l) => l.id),
  );
  const pointById = new Map(layout.points.map((p) => [p.model.id, p]));

  const coords = new Map<string, { x: number; y: number; labelAbove: boolean; axisY?: number }>();

  if (mode === 'lanes') {
    const laneLastX = new Map<number, number[]>();
    for (const point of layout.points) {
      const x = Math.round(padLeft + point.xFraction * plotWidth);
      const laneY = padTop + point.laneIndex * laneHeight + laneHeight / 2;
      const prevXs = laneLastX.get(point.laneIndex) ?? [];
      const closeCount = prevXs.filter((px) => Math.abs(px - x) < 76).length;
      const offset = closeCount % 2 === 1 ? 15 : closeCount >= 2 ? -15 : 0;
      const labelAbove = closeCount % 2 === 0;
      prevXs.push(x);
      laneLastX.set(point.laneIndex, prevXs);
      coords.set(point.model.id, { x, y: laneY + offset, labelAbove });
    }
  } else {
    // Unified single chronological axis with 6 clean alternating stem tiers above/below center line
    const axisY = 166;
    const offsets = [-112, -72, -32, 32, 72, 112];
    const recent: { x: number; tier: number }[] = [];
    for (const point of layout.points) {
      const x = Math.round(padLeft + point.xFraction * plotWidth);
      const preferredTier = point.laneIndex % offsets.length;
      let chosenTier = preferredTier;
      for (let probe = 0; probe < offsets.length; probe++) {
        const candidate = (preferredTier + probe) % offsets.length;
        const collides = recent.some((r) => r.tier === candidate && Math.abs(r.x - x) < 78);
        if (!collides) {
          chosenTier = candidate;
          break;
        }
      }
      recent.push({ x, tier: chosenTier });
      const dy = offsets[chosenTier];
      coords.set(point.model.id, { x, y: axisY + dy, labelAbove: dy < 0, axisY });
    }
  }

  const chart = svg('svg', {
    class: 'timeline-svg',
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': `Chronological ${mode === 'unified' ? 'unified' : 'swimlane'} timeline of ${models.length} model cards from ${layout.minDate} to ${layout.maxDate}`,
  });

  if (mode === 'lanes') {
    TIMELINE_LANES.forEach((lane, idx) => {
      const yTop = padTop + idx * laneHeight;
      if (idx % 2 === 0) {
        chart.appendChild(
          svg('rect', { class: 'tl-lane-band', x: 0, y: yTop, width, height: laneHeight, rx: 6 }),
        );
      }
      chart.appendChild(
        svg('text', { class: 'tl-lane-label', x: 12, y: yTop + laneHeight / 2 + 4 }, lane.label),
      );
      chart.appendChild(
        svg('line', {
          class: 'tl-lane-axis',
          x1: padLeft,
          y1: yTop + laneHeight / 2,
          x2: width - padRight,
          y2: yTop + laneHeight / 2,
        }),
      );
    });
  } else {
    // Shared central axis
    chart.appendChild(
      svg('line', {
        class: 'tl-unified-axis',
        x1: padLeft,
        y1: 166,
        x2: width - padRight,
        y2: 166,
      }),
    );
  }

  // Year / Half-year gridlines
  const minMs = parseIsoDateMs(layout.minDate);
  const maxMs = parseIsoDateMs(layout.maxDate);
  const spanMs = Math.max(maxMs - minMs, 86_400_000);
  const startYear = new Date(minMs).getUTCFullYear();
  const endYear = new Date(maxMs).getUTCFullYear();
  for (let year = startYear; year <= endYear; year++) {
    for (const month of [0, 6]) {
      const tickMs = Date.UTC(year, month, 1);
      if (tickMs < minMs - 20 * 86_400_000 || tickMs > maxMs + 20 * 86_400_000) continue;
      const frac = Math.min(1, Math.max(0, (tickMs - minMs) / spanMs));
      const tx = Math.round(padLeft + frac * plotWidth);
      chart.appendChild(
        svg('line', {
          class: month === 0 ? 'tl-grid-year' : 'tl-grid-half',
          x1: tx,
          y1: padTop - 8,
          x2: tx,
          y2: height - padBottom + 6,
        }),
      );
      chart.appendChild(
        svg(
          'text',
          { class: 'tl-axis-tick', x: tx, y: height - 16, 'text-anchor': 'middle' },
          month === 0 ? String(year) : `${year}-07`,
        ),
      );
    }
  }

  // Stems for unified axis mode
  if (mode === 'unified') {
    for (const point of layout.points) {
      const pos = coords.get(point.model.id)!;
      const isFocused = focusFamily === 'all' || point.model.familyId === focusFamily;
      chart.appendChild(
        svg('line', {
          class: isFocused ? 'tl-stem tl-stem-active' : 'tl-stem tl-stem-muted',
          x1: pos.x,
          y1: pos.axisY ?? 152,
          x2: pos.x,
          y2: pos.y,
        }),
      );
    }
  }

  // Lineage connector curves
  for (const model of models) {
    if (!model.predecessorId) continue;
    const from = coords.get(model.predecessorId);
    const to = coords.get(model.id);
    if (!from || !to) continue;
    const isFocused = focusFamily === 'all' || model.familyId === focusFamily;
    const midX = Math.round((from.x + to.x) / 2);
    const curve = `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;
    chart.appendChild(
      svg('path', {
        class: isFocused ? 'tl-link tl-link-active' : 'tl-link tl-link-muted',
        d: curve,
      }),
    );

    if (focusFamily !== 'all' && model.familyId === focusFamily && Math.abs(to.x - from.x) > 54) {
      const spanText = formatElapsedSpan(pointById.get(model.predecessorId)!.model.releaseDate, model.releaseDate);
      chart.appendChild(
        svg(
          'text',
          {
            class: 'tl-span-label',
            x: midX,
            y: Math.min(from.y, to.y) - 10,
            'text-anchor': 'middle',
          },
          `+${spanText}`,
        ),
      );
    }
  }

  let activeModel = models.find((m) => m.id === selectedId) ?? models.find((m) => m.featured) ?? models[models.length - 1];
  if (focusFamily !== 'all' && activeModel && activeModel.familyId !== focusFamily) {
    const familyModels = layout.points.filter((p) => p.model.familyId === focusFamily);
    if (familyModels.length > 0) activeModel = familyModels[familyModels.length - 1].model;
  }

  const inspector = el('div', { class: 'timeline-inspector', 'aria-live': 'polite' });

  const renderInspector = (model: ModelCard) => {
    clear(inspector);
    const predecessor = model.predecessorId ? pointById.get(model.predecessorId)?.model : undefined;
    inspector.appendChild(
      el(
        'div',
        { class: 'inspector-main' },
        el(
          'div',
          { class: 'inspector-meta' },
          badge(model.familyName, 'sky'),
          badge(model.releaseDate, 'dim'),
          badge(model.specs.weights === 'open-weights' ? 'Open Weights' : 'Proprietary', model.specs.weights === 'open-weights' ? 'cyan' : 'dim'),
          badge(model.specs.parametersLabel, model.specs.parametersDisclosed ? 'cyan' : 'amber'),
          badge(`Context ${formatTokens(model.specs.contextWindowTokens)}`, 'dim'),
          model.kvasirKey ? badge('Live on Kvasir', 'sky') : null,
        ),
        el('h3', { class: 'inspector-title' }, model.name),
        el('p', { class: 'inspector-highlight' }, model.releaseHighlight),
        predecessor
          ? el(
              'p',
              { class: 'muted inspector-lineage' },
              `+${formatElapsedSpan(predecessor.releaseDate, model.releaseDate)} after ${predecessor.name}: ${model.deltaFromPredecessor[0] ?? model.summary}`,
            )
          : el('p', { class: 'muted inspector-lineage' }, model.summary),
      ),
    );
    inspector.appendChild(
      el(
        'div',
        { class: 'inspector-actions' },
        el('a', { class: 'button primary-button', href: `./models/${model.id}/` }, 'Open model card →'),
        el('button', { class: 'button', type: 'button', 'data-action': 'set-a' }, 'Compare as Base'),
        el('button', { class: 'button', type: 'button', 'data-action': 'set-b' }, 'Compare as Target'),
        model.kvasirKey
          ? el(
              'a',
              {
                class: 'button',
                href: `https://kvasir.blinkneuron.eu/?model=${encodeURIComponent(model.kvasirKey)}#map`,
                target: '_blank',
                rel: 'noopener noreferrer',
              },
              'Kvasir chart ↗',
            )
          : null,
      ),
    );

    inspector.querySelector('[data-action="set-a"]')?.addEventListener('click', () => {
      callbacks.onSelectCompare('a', model.id);
    });
    inspector.querySelector('[data-action="set-b"]')?.addEventListener('click', () => {
      callbacks.onSelectCompare('b', model.id);
    });
  };

  for (const point of layout.points) {
    const model = point.model;
    const pos = coords.get(model.id)!;
    const isFocused = focusFamily === 'all' || model.familyId === focusFamily;
    const isSelected = activeModel?.id === model.id;
    const toneClass = model.specs.weights === 'open-weights' ? 'tl-node-open' : 'tl-node-prop';
    const stateClass = !isFocused ? 'tl-node-dim' : isSelected ? 'tl-node-selected' : 'tl-node-active';

    const group = svg('g', {
      class: `tl-node ${toneClass} ${stateClass}`,
      tabindex: '0',
      role: 'button',
      'aria-label': `${model.name}, released ${model.releaseDate}. Press Enter to inspect.`,
      'data-model-id': model.id,
    });

    if (isSelected) {
      group.appendChild(svg('circle', { class: 'tl-halo', cx: pos.x, cy: pos.y, r: 12 }));
    }
    group.appendChild(
      svg('circle', {
        class: 'tl-dot',
        cx: pos.x,
        cy: pos.y,
        r: model.featured ? 7 : 5.5,
      }),
    );

    const showLabel = isSelected || focusFamily !== 'all' || mode === 'lanes' || model.featured;
    if (showLabel) {
      group.appendChild(
        svg(
          'text',
          {
            class: isSelected ? 'tl-node-label tl-node-label-selected' : 'tl-node-label',
            x: pos.x,
            y: pos.labelAbove ? pos.y - 12 : pos.y + 18,
            'text-anchor': 'middle',
          },
          model.shortName,
        ),
      );
    }

    const selectNode = () => {
      renderTimeline(container, models, focusFamily, mode, model.id, callbacks);
    };
    group.addEventListener('click', selectNode);
    group.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectNode();
      }
    });
    chart.appendChild(group);
  }

  const scrollWrap = el(
    'div',
    { class: 'timeline-scroll', tabindex: '0', role: 'region', 'aria-label': 'Interactive chronological model timeline' },
    chart,
  );
  container.appendChild(scrollWrap);

  const legend = el(
    'ul',
    { class: 'legend', 'aria-label': 'Timeline key' },
    el('li', { 'data-tone': 'sky' }, 'Proprietary release'),
    el('li', { 'data-tone': 'cyan' }, 'Open-weights release'),
    el('li', { 'data-tone': 'dim' }, 'Curved line connects predecessor to successor'),
  );
  container.appendChild(legend);

  if (activeModel) {
    renderInspector(activeModel);
    container.appendChild(inspector);
  }
}

function createRadioOption(
  name: string,
  value: string,
  label: string,
  checked: boolean,
  onSelect: () => void,
): HTMLLabelElement {
  const input = el('input', {
    class: 'choice-input',
    type: 'radio',
    name,
    value,
    checked,
  });
  input.addEventListener('change', () => {
    if (input.checked) onSelect();
  });
  return el('label', { class: 'chip-choice' }, input, label);
}
