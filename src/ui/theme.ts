import { CHANGELOG, VERSION } from '../data/changelog.ts';
import { clear, el } from './dom.ts';

const THEME_KEY = 'bn.theme';
const SEEN_KEY = 'edda.seen';

type ThemeChoice = 'light' | 'dark' | null;

function readStoredTheme(): ThemeChoice {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    return raw === 'light' || raw === 'dark' ? raw : null;
  } catch {
    return null;
  }
}

function systemTheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function applyTheme(choice: ThemeChoice): void {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (choice === 'light' || choice === 'dark') {
    document.documentElement.dataset.theme = choice;
    if (meta) meta.content = choice;
  } else {
    delete document.documentElement.dataset.theme;
    if (meta) meta.content = 'light dark';
  }
}

export function initThemeToggle(onThemeChange?: () => void): void {
  const button = document.getElementById('theme');
  if (!button) return;
  button.hidden = false;

  const updateLabel = () => {
    const rendered = readStoredTheme() ?? systemTheme();
    const next = rendered === 'dark' ? 'light' : 'dark';
    button.setAttribute('aria-label', `Switch to ${next} theme`);
    button.setAttribute('title', `Switch to ${next} theme`);
  };

  applyTheme(readStoredTheme());
  updateLabel();
  onThemeChange?.();

  button.addEventListener('click', () => {
    const rendered = readStoredTheme() ?? systemTheme();
    const target = rendered === 'dark' ? 'light' : 'dark';
    try {
      // Revert to system default when target matches current OS preference.
      if (target === systemTheme()) {
        localStorage.removeItem(THEME_KEY);
        applyTheme(null);
      } else {
        localStorage.setItem(THEME_KEY, target);
        applyTheme(target);
      }
    } catch {
      applyTheme(target);
    }
    updateLabel();
    onThemeChange?.();
  });

  window.addEventListener('storage', (event) => {
    if (event.key !== THEME_KEY) return;
    applyTheme(readStoredTheme());
    updateLabel();
    onThemeChange?.();
  });

  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => {
    // Keep any explicit stored override intact; only refresh button aria-label and theme art.
    updateLabel();
    onThemeChange?.();
  });
}

export function initMythToggletips(): void {
  const probe = document.createElement('div');
  if ('popover' in probe) {
    (probe as HTMLElement & { popover: string }).popover = 'hint';
    if ((probe as HTMLElement & { popover: string }).popover !== 'hint') {
      document.addEventListener(
        'beforetoggle',
        (event) => {
          const target = event.target;
          const toggleEvent = event as Event & { newState?: string };
          if (!(target instanceof HTMLElement)) return;
          if (toggleEvent.newState !== 'open') return;
          if (target.getAttribute('popover') === 'hint' && target.id) {
            const hasClicker = document.querySelector(`[popovertarget="${CSS.escape(target.id)}"]`);
            if (hasClicker) {
              (target as HTMLElement & { popover: string }).popover = 'auto';
            }
          }
        },
        true,
      );
    }
  }

  document.addEventListener(
    'toggle',
    (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || !target.id) return;
      const open = target.matches(':popover-open');
      for (const trigger of document.querySelectorAll<HTMLElement>(
        `[popovertarget="${CSS.escape(target.id)}"], [interestfor="${CSS.escape(target.id)}"]`,
      )) {
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
    },
    true,
  );
}

export function initChangelogDialog(): void {
  const dialog = document.getElementById('changelog-dialog') as HTMLDialogElement | null;
  const body = document.getElementById('changelog-body');
  const triggerFooter = document.getElementById('changelog-link');
  const triggerVersion = document.getElementById('version-link');
  const closeBtn = document.getElementById('changelog-close');
  const okBtn = document.getElementById('changelog-ok');
  if (!dialog || !body) return;

  if (triggerVersion) {
    triggerVersion.textContent = `v${VERSION}`;
    triggerVersion.hidden = false;
  }

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    });
  }

  const renderEntries = () => {
    clear(body);
    for (const release of CHANGELOG) {
      body.appendChild(
        el(
          'section',
          { class: 'changelog-release' },
          el(
            'header',
            { class: 'changelog-release-head' },
            el('strong', {}, `v${release.version}`),
            el('span', { class: 'muted mono-small' }, release.date),
          ),
          el(
            'ul',
            { class: 'changelog-list' },
            ...release.items.map((item) =>
              el('li', {}, el('span', { class: 'changelog-where' }, `${item.where}: `), item.text),
            ),
          ),
        ),
      );
    }
  };

  const openDialog = () => {
    renderEntries();
    if (!dialog.open) dialog.showModal();
  };

  const closeDialog = () => {
    dialog.close();
  };

  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
    try {
      localStorage.setItem(SEEN_KEY, VERSION);
    } catch {
      // Ignore storage failures.
    }
  });

  triggerFooter?.addEventListener('click', openDialog);
  triggerVersion?.addEventListener('click', openDialog);
  closeBtn?.addEventListener('click', closeDialog);
  okBtn?.addEventListener('click', closeDialog);

  try {
    if (!localStorage.getItem(SEEN_KEY)) {
      localStorage.setItem(SEEN_KEY, VERSION);
    }
  } catch {
    // Ignore storage failures.
  }
}

export function initChrome(onThemeChange?: () => void): void {
  initThemeToggle(onThemeChange);
  initMythToggletips();
  initChangelogDialog();
}
