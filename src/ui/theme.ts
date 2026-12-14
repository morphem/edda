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
  const supportsPopover = 'popover' in probe;
  let supportsHint = false;
  if (supportsPopover) {
    (probe as HTMLElement & { popover: string }).popover = 'hint';
    supportsHint = (probe as HTMLElement & { popover: string }).popover === 'hint';
  }
  const supportsInterest = 'interestForElement' in HTMLButtonElement.prototype;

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

  for (const trigger of document.querySelectorAll<HTMLButtonElement>('.myth-trigger')) {
    const targetId = trigger.getAttribute('popovertarget') ?? trigger.getAttribute('interestfor');
    const card = targetId ? document.getElementById(targetId) : null;
    if (!card) continue;

    if (supportsPopover && !supportsHint && card.getAttribute('popover') === 'hint') {
      (card as HTMLElement & { popover: string }).popover = 'auto';
    }

    if (supportsInterest) continue;
    trigger.removeAttribute('interestfor');

    let closeTimer: number | undefined;
    let pinnedByTap = false;
    let pointerDownActive = false;

    const isOpen = () => (supportsPopover ? card.matches(':popover-open') : !card.hidden);
    const cancelClose = () => {
      if (closeTimer !== undefined) {
        window.clearTimeout(closeTimer);
        closeTimer = undefined;
      }
    };
    const openCard = () => {
      cancelClose();
      if (isOpen()) return;
      if (supportsPopover) {
        try {
          (card as HTMLElement & { showPopover: (opts?: { source?: HTMLElement }) => void }).showPopover({ source: trigger });
        } catch {
          (card as HTMLElement & { showPopover: () => void }).showPopover();
        }
      } else {
        card.hidden = false;
      }
      trigger.setAttribute('aria-expanded', 'true');
    };
    const closeCard = () => {
      cancelClose();
      pinnedByTap = false;
      if (!isOpen()) return;
      if (supportsPopover) {
        (card as HTMLElement & { hidePopover: () => void }).hidePopover();
      } else {
        card.hidden = true;
      }
      trigger.setAttribute('aria-expanded', 'false');
    };
    const scheduleClose = () => {
      cancelClose();
      closeTimer = window.setTimeout(() => {
        closeTimer = undefined;
        if (pinnedByTap) return;
        if (document.activeElement === trigger) return;
        if (trigger.matches(':hover') || card.matches(':hover')) return;
        closeCard();
      }, 160);
    };

    if (!supportsPopover) {
      card.hidden = true;
    }

    card.addEventListener('toggle', () => {
      if (!isOpen()) pinnedByTap = false;
    });

    trigger.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      openCard();
    });
    trigger.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'touch') return;
      scheduleClose();
    });
    card.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      cancelClose();
    });
    card.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'touch') return;
      scheduleClose();
    });

    trigger.addEventListener('pointerdown', () => {
      pointerDownActive = true;
    });
    window.addEventListener('pointerup', () => {
      queueMicrotask(() => { pointerDownActive = false; });
    });
    window.addEventListener('pointercancel', () => {
      pointerDownActive = false;
    });

    trigger.addEventListener('focus', () => {
      if (pointerDownActive) return;
      openCard();
    });
    trigger.addEventListener('blur', () => {
      pinnedByTap = false;
      if (!card.matches(':hover')) closeCard();
    });

    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      pointerDownActive = false;
      if (isOpen() && (pinnedByTap || event.detail === 0)) {
        closeCard();
      } else if (isOpen() && !trigger.matches(':hover')) {
        closeCard();
      } else {
        pinnedByTap = true;
        openCard();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) {
        event.preventDefault();
        closeCard();
      }
    });
  }
}

export function initChangelogDialog(): void {
  const dialog = document.getElementById('changelog-dialog') as HTMLDialogElement | null;
  const body = document.getElementById('changelog-body');
  const kicker = document.getElementById('changelog-kicker');
  const triggerFooter = document.getElementById('changelog-link');
  const triggerVersion = document.getElementById('version-link');
  const closeBtn = document.getElementById('changelog-close');
  const okBtn = document.getElementById('changelog-ok');
  if (!dialog || !body) return;

  if (kicker) {
    kicker.textContent = `Edda · v${VERSION}`;
  }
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

  let lastTrigger: HTMLElement | null = null;

  const openDialog = (trigger?: HTMLElement | null) => {
    lastTrigger = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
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
    if (lastTrigger && lastTrigger.isConnected) {
      lastTrigger.focus();
    }
    lastTrigger = null;
  });

  triggerFooter?.addEventListener('click', () => openDialog(triggerFooter));
  triggerVersion?.addEventListener('click', () => openDialog(triggerVersion));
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
