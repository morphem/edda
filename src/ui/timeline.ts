import { formatElapsedSpan, formatTokens, groupReleases } from '../core/evolution.ts';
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
  onInspect: (id: string) => void;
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

  const modeSwitch = el(
    'div',
    { class: 'timeline-mode-switch', role: 'radiogroup', 'aria-label': 'Timeline layout mode' },
    createRadioOption('timeline-mode', 'lanes', 'Swimlanes by lab', mode === 'lanes', () => callbacks.onModeChange('lanes')),
    createRadioOption('timeline-mode', 'unified', 'Unified axis', mode === 'unified', () => callbacks.onModeChange('unified')),
  );

  const family = el('select', { id: 'timeline-family', class: 'select-control' },
    el('option', { value: 'all' }, 'All families'),
    ...families.map((f) => el('option', { value: f.id, selected: f.id === focusFamily }, f.name)),
  );
  family.addEventListener('change', () => callbacks.onFocusChange(family.value));
  container.append(el('div', { class: 'timeline-toolbar' }, modeSwitch,
    el('div', { class: 'timeline-field' }, el('label', { for: family.id }, 'Family'), family)));

  const visible = models.filter((m) => family.value === 'all' || m.familyId === family.value);
  const unified = mode === 'unified';
  const groups = groupReleases(visible, unified);
  if (!groups.length) return;
  const lanes = unified ? [{ id: 'all', label: 'All labs' }]
    : TIMELINE_LANES.filter((lane) => visible.some((m) => m.vendorId === lane.id));
  const first = groups[0].month;
  const last = groups.at(-1)!.month;
  const pitch = 42;
  const width = (last - first + 1) * pitch;
  const height = (lanes.length + 1) * pitch;
  const chart = svg('svg', { class: 'timeline-svg', width, height, role: 'group', 'aria-label': 'Monthly releases' });
  const labels = el('div', { class: 'tl-labs', 'aria-hidden': 'true' });
  lanes.forEach((lane, i) => {
    const y = (i + 1.5) * pitch;
    labels.append(el('span', {}, lane.label));
    chart.append(svg('line', { class: unified ? 'tl-unified-axis' : 'tl-lane-axis', x1: 0, x2: width, y1: y, y2: y }));
  });
  const monthName = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
  const center = (month: number) => (month - first + 0.5) * pitch;
  for (let month = first; month <= last; month++) {
    const x = center(month);
    const year = Math.floor(month / 12);
    const tick = { class: 'tl-axis-tick', x, 'text-anchor': 'middle', 'aria-hidden': 'true' };
    chart.append(
      svg('line', { class: 'tl-grid', x1: x, x2: x, y1: pitch, y2: height }),
      svg('text', { ...tick, y: 15 }, monthName.format(Date.UTC(year, month % 12))),
      svg('text', { ...tick, y: 30 }, year),
    );
  }
  const scroll = el('div', { class: 'timeline-scroll' }, chart);
  const picker = el('select', { id: 'timeline-release', class: 'select-control' });
  const caption = el('label', { for: picker.id });
  const byId = new Map(models.map((m) => [m.id, m]));
  const inspector = el('div', { class: 'timeline-inspector', 'aria-live': 'polite' });

  const renderInspector = (model: ModelCard) => {
    clear(inspector);
    const predecessor = model.predecessorId ? byId.get(model.predecessorId) : undefined;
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

  function inspect(model: ModelCard) {
    callbacks.onInspect(model.id);
    renderInspector(model);
  }
  picker.addEventListener('change', () => inspect(byId.get(picker.value)!));

  // Keep the chart in the DOM. One Tab stop leads directly to the release picker.
  let active: SVGGElement | undefined;
  function select(index: number, model = groups[index].releases[0]) {
    const { lab, releases } = groups[index];
    const label = lanes.find((lane) => lane.id === lab)!.label;
    const count = releases.length === 1 ? '1 release' : `${releases.length} releases`;
    active?.removeAttribute('aria-current');
    active?.setAttribute('tabindex', '-1');
    active = nodes[index];
    active.setAttribute('aria-current', 'true');
    active.setAttribute('tabindex', '0');
    caption.textContent = `${label} · ${model.releaseDate.slice(0, 7)} · ${count}`;
    picker.replaceChildren(...releases.map((m) =>
      el('option', { value: m.id, selected: m.id === model.id }, `${m.releaseDate} · ${m.name}`)));
    inspect(model);
  }

  const nodes = groups.map(({ month, lab, releases }, index) => {
    const row = lanes.findIndex((lane) => lane.id === lab);
    const x = center(month);
    const y = (row + 1.5) * pitch;
    const countLabel = releases.length === 1 ? '1 release' : `${releases.length} releases`;
    const node = svg('g', {
      class: 'tl-node', tabindex: '-1', role: 'button',
      'aria-label': `${lanes[row].label}, ${releases[0].releaseDate.slice(0, 7)}, ${countLabel}: ${releases.map((m) => m.name).join(', ')}`,
    },
    svg('circle', { cx: x, cy: y, r: 16 }),
    svg('text', { class: 'tl-node-label', x, y: y + 4, 'text-anchor': 'middle' }, releases.length));
    node.addEventListener('click', () => {
      node.focus({ preventScroll: true });
      select(index);
    });
    node.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        select(index);
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? nodes.length - 1 : index + (event.key === 'ArrowLeft' ? -1 : 1);
        if (!nodes[next] || next === index) return;
        select(next);
        nodes[next].focus();
      }
    });
    chart.append(node);
    return node;
  });
  container.append(
    el('div', { class: 'timeline-frame' }, labels, scroll),
    el('div', { class: 'timeline-field' }, caption, picker),
    inspector,
  );
  const index = groups.findIndex((g) => g.releases.some((m) => m.id === selectedId));
  const initial = index < 0 ? groups.length - 1 : index;
  select(initial, groups[initial].releases.find((m) => m.id === selectedId));
  scroll.scrollLeft = center(groups[initial].month) - scroll.clientWidth / 2;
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
