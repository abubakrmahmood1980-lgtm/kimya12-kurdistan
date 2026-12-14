/**
 * Kimya 12 Kurdistan — 10-Foot Smart TV Spatial D-Pad Remote Navigation Engine
 * Works on Android TV / Google TV (Leanback), Fire TV, Samsung Tizen, and LG webOS TV browsers.
 */

export type TVDirection = 'up' | 'down' | 'left' | 'right';

export interface TVNavCallbacks {
  onBack: () => boolean;
  onChannelStep: (delta: 1 | -1) => void;
  onQuickDigit: (digit: number) => void;
  onToggleTools: () => void;
  onToggleSearch: () => void;
}

const FOCUSABLE_SELECTOR = [
  'button:not([disabled])',
  'a[href]',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  '[role="button"]:not([aria-disabled="true"])',
].join(', ');

export function detectSmartTVMode(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.kimyaTV?.isTV?.()) return true;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tv') === '1' || params.get('mode') === 'tv') return true;
  } catch {
    // ignore
  }
  const ua = (navigator.userAgent || '').toLowerCase();
  return (
    ua.includes('smart-tv') ||
    ua.includes('smarttv') ||
    ua.includes('tizen') ||
    ua.includes('web0s') ||
    ua.includes('webos') ||
    ua.includes('googletv') ||
    ua.includes('android tv') ||
    ua.includes('aftb') ||
    ua.includes('aftt') ||
    ua.includes('aftm') ||
    ua.includes('bravia') ||
    ua.includes('netcast')
  );
}

function isElementVisible(el: HTMLElement): boolean {
  if (!el.isConnected) return false;
  const style = window.getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
    return false;
  }
  const rect = el.getBoundingClientRect();
  return rect.width >= 6 && rect.height >= 6;
}

function getActiveScopeRoot(): HTMLElement {
  // Prefer open modal / dialog / fullscreen overlay if present
  const dialogs = Array.from(
    document.querySelectorAll<HTMLElement>('[role="dialog"], .tv-modal-scope')
  ).filter(isElementVisible);
  if (dialogs.length > 0) {
    return dialogs[dialogs.length - 1];
  }
  return document.body;
}

function getFocusableElements(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter((el) => {
    if (!isElementVisible(el)) return false;
    if (el.closest('[aria-hidden="true"]')) return false;
    return true;
  });
}

function setTVFocus(el: HTMLElement | null): void {
  const prev = document.querySelector<HTMLElement>('.tv-focused');
  if (prev && prev !== el) {
    prev.classList.remove('tv-focused');
  }
  if (!el) return;
  el.classList.add('tv-focused');
  try {
    el.focus({ preventScroll: true });
  } catch {
    try {
      el.focus();
    } catch {
      // ignore
    }
  }
  try {
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
  } catch {
    // ignore
  }
}

function getCurrentFocused(candidates: HTMLElement[]): HTMLElement | null {
  const marked = document.querySelector<HTMLElement>('.tv-focused');
  if (marked && candidates.includes(marked)) return marked;
  const active = document.activeElement as HTMLElement | null;
  if (active && candidates.includes(active)) return active;
  return null;
}

function findNextInDirection(
  current: HTMLElement,
  candidates: HTMLElement[],
  dir: TVDirection
): HTMLElement | null {
  const cRect = current.getBoundingClientRect();
  const cx = cRect.left + cRect.width / 2;
  const cy = cRect.top + cRect.height / 2;

  let best: HTMLElement | null = null;
  let bestScore = Number.POSITIVE_INFINITY;

  for (const el of candidates) {
    if (el === current) continue;
    const r = el.getBoundingClientRect();
    const ex = r.left + r.width / 2;
    const ey = r.top + r.height / 2;

    const dx = ex - cx;
    const dy = ey - cy;

    let primary = 0;
    let secondary = 0;
    let overlapBonus = 1;

    if (dir === 'right') {
      if (dx <= 4) continue;
      primary = dx;
      secondary = Math.abs(dy);
      const yOverlap = Math.min(cRect.bottom, r.bottom) - Math.max(cRect.top, r.top);
      if (yOverlap > 0) overlapBonus = 0.55;
    } else if (dir === 'left') {
      if (dx >= -4) continue;
      primary = -dx;
      secondary = Math.abs(dy);
      const yOverlap = Math.min(cRect.bottom, r.bottom) - Math.max(cRect.top, r.top);
      if (yOverlap > 0) overlapBonus = 0.55;
    } else if (dir === 'down') {
      if (dy <= 4) continue;
      primary = dy;
      secondary = Math.abs(dx);
      const xOverlap = Math.min(cRect.right, r.right) - Math.max(cRect.left, r.left);
      if (xOverlap > 0) overlapBonus = 0.55;
    } else {
      if (dy >= -4) continue;
      primary = -dy;
      secondary = Math.abs(dx);
      const xOverlap = Math.min(cRect.right, r.right) - Math.max(cRect.left, r.left);
      if (xOverlap > 0) overlapBonus = 0.55;
    }

    // Strongly favor aligned items along the axis of movement
    const score = (primary + secondary * 2.45) * overlapBonus;
    if (score < bestScore) {
      bestScore = score;
      best = el;
    }
  }

  return best;
}

function adjustRangeInput(input: HTMLInputElement, deltaSign: 1 | -1): boolean {
  const min = input.min !== '' ? Number(input.min) : 0;
  const max = input.max !== '' ? Number(input.max) : 100;
  const step = input.step && input.step !== 'any' ? Number(input.step) : (max - min) / 20 || 1;
  const current = Number(input.value) || 0;
  const next = Math.min(max, Math.max(min, Number((current + step * deltaSign).toFixed(4))));
  if (next === current) return false;

  const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
  if (nativeSetter) {
    nativeSetter.call(input, String(next));
  } else {
    input.value = String(next);
  }
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
}

function scrollActiveContainer(dir: 'up' | 'down'): void {
  const main = document.querySelector<HTMLElement>('.main-content');
  if (!main) return;
  main.scrollBy({ top: dir === 'down' ? 280 : -280, behavior: 'smooth' });
}

export function installTVRemoteController(callbacks: TVNavCallbacks): () => void {
  const handleTVAction = (action: string): boolean => {
    const root = getActiveScopeRoot();
    const candidates = getFocusableElements(root);
    const current = getCurrentFocused(candidates);

    if (action === 'back') {
      return callbacks.onBack();
    }
    if (action === 'channel_up') {
      callbacks.onChannelStep(-1);
      return true;
    }
    if (action === 'channel_down') {
      callbacks.onChannelStep(1);
      return true;
    }
    if (action === 'tools') {
      callbacks.onToggleTools();
      return true;
    }
    if (action === 'search') {
      callbacks.onToggleSearch();
      return true;
    }
    if (/^[1-4]$/.test(action)) {
      const tag = (document.activeElement as HTMLElement | null)?.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
        callbacks.onQuickDigit(Number(action));
        return true;
      }
      return false;
    }

    if (action === 'ok') {
      if (!current) {
        if (candidates.length > 0) setTVFocus(candidates[0]);
        return true;
      }
      if (current instanceof HTMLSelectElement) {
        // Cycle option cleanly on Smart TV remote OK press!
        if (current.options.length > 0) {
          current.selectedIndex = (current.selectedIndex + 1) % current.options.length;
          current.dispatchEvent(new Event('change', { bubbles: true }));
        }
        return true;
      }
      if (current instanceof HTMLInputElement && (current.type === 'text' || current.type === 'number' || current.type === 'date')) {
        current.focus();
        return true;
      }
      current.click();
      return true;
    }

    if (action === 'up' || action === 'down' || action === 'left' || action === 'right') {
      // Allow Left/Right on range sliders to adjust value directly with TV remote!
      if (
        current instanceof HTMLInputElement &&
        current.type === 'range' &&
        (action === 'left' || action === 'right')
      ) {
        const moved = adjustRangeInput(current, action === 'right' ? 1 : -1);
        if (moved) return true;
      }

      if (!current) {
        if (candidates.length > 0) setTVFocus(candidates[0]);
        return true;
      }

      const next = findNextInDirection(current, candidates, action);
      if (next) {
        setTVFocus(next);
        return true;
      }

      // Smoothly scroll reading pane when reaching top/bottom of focusable controls
      if (action === 'down' || action === 'up') {
        scrollActiveContainer(action);
        return true;
      }
    }

    return false;
  };

  // Expose native Android TV / Tizen / webOS hook
  window.__kimyaTVKey = handleTVAction;

  // Map standard browser / Samsung Tizen / LG webOS / Android TV KeyboardEvents
  const onKeyDown = (e: KeyboardEvent) => {
    const activeTag = (document.activeElement as HTMLElement | null)?.tagName;
    const isTextInput =
      activeTag === 'TEXTAREA' ||
      (activeTag === 'INPUT' &&
        !['range', 'checkbox', 'radio', 'button'].includes(
          ((document.activeElement as HTMLInputElement).type || '').toLowerCase()
        ));

    // Don't hijack typing inside search/note text inputs except Escape/Back & Up/Down
    if (isTextInput && e.key !== 'Escape' && e.key !== 'ArrowUp' && e.key !== 'ArrowDown') {
      return;
    }

    let mapped: string | null = null;
    switch (e.key) {
      case 'ArrowUp':
        mapped = 'up';
        break;
      case 'ArrowDown':
        mapped = 'down';
        break;
      case 'ArrowLeft':
        mapped = 'left';
        break;
      case 'ArrowRight':
        mapped = 'right';
        break;
      case 'Enter':
      case 'Accept':
      case 'Select':
        mapped = 'ok';
        break;
      case 'Escape':
      case 'GoBack':
      case 'BrowserBack':
      case 'XF86Back':
        mapped = 'back';
        break;
      case 'ChannelUp':
      case 'PageUp':
        mapped = 'channel_up';
        break;
      case 'ChannelDown':
      case 'PageDown':
        mapped = 'channel_down';
        break;
      case 'ColorF0Red':
      case 'F1':
        mapped = 'search';
        break;
      case 'ColorF1Green':
      case 'F2':
        mapped = 'tools';
        break;
      default:
        // Samsung Tizen (10009 Back, 427/428 Ch) & LG webOS (461 Back) legacy keyCodes
        if (e.keyCode === 10009 || e.keyCode === 461) mapped = 'back';
        else if (e.keyCode === 427) mapped = 'channel_up';
        else if (e.keyCode === 428) mapped = 'channel_down';
        break;
    }

    if (mapped) {
      e.preventDefault();
      e.stopPropagation();
      handleTVAction(mapped);
    }
  };

  window.addEventListener('keydown', onKeyDown, true);

  // Set initial focus cleanly on first active nav button
  const initTimer = window.setTimeout(() => {
    const activeNav = document.querySelector<HTMLElement>('.sidebar .nav-btn.active');
    if (activeNav) setTVFocus(activeNav);
  }, 350);

  return () => {
    window.clearTimeout(initTimer);
    window.removeEventListener('keydown', onKeyDown, true);
    delete window.__kimyaTVKey;
  };
}
