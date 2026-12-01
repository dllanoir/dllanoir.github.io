/**
 * Componente de Toast Editorial Discreto
 * Transições CSS interrompíveis, pausa sob hover ou aba oculta, acessível via aria-live.
 */

import { escapeHtml } from '../../utils/text.js';

const TOAST_DURATION_MS = 2800;

let dismissTimer = null;
let remainingMs = TOAST_DURATION_MS;
let timerStartedAt = 0;
let isPaused = false;
let boundToastListeners = false;
let onExpireCallback = null;

function clearDismissTimer() {
  if (dismissTimer) {
    clearTimeout(dismissTimer);
    dismissTimer = null;
  }
}

function scheduleDismiss(delayMs) {
  clearDismissTimer();
  remainingMs = Math.max(400, delayMs);
  timerStartedAt = Date.now();
  dismissTimer = setTimeout(() => {
    dismissTimer = null;
    onExpireCallback?.();
  }, remainingMs);
}

function pauseTimer() {
  if (isPaused || !dismissTimer) return;
  isPaused = true;
  const elapsed = Date.now() - timerStartedAt;
  remainingMs = Math.max(400, remainingMs - elapsed);
  clearDismissTimer();
}

function resumeTimer() {
  if (!isPaused) return;
  isPaused = false;
  if (remainingMs > 0 && onExpireCallback) {
    scheduleDismiss(remainingMs);
  }
}

function ensureToastLifecycle(toastEl) {
  if (boundToastListeners || typeof document === 'undefined' || !toastEl) return;
  boundToastListeners = true;

  toastEl.addEventListener('pointerenter', pauseTimer);
  toastEl.addEventListener('pointerleave', resumeTimer);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pauseTimer();
    } else {
      resumeTimer();
    }
  });
}

export function renderToastRegion(state = {}) {
  const message = state.toastMessage || '';
  return `
    <div
      class="editorial-toast-region"
      id="editorial-toast-region"
      aria-live="polite"
      aria-atomic="true"
    >
      <div class="editorial-toast ${message ? 'is-visible' : ''}" id="editorial-toast" role="status">
        <span class="editorial-toast-dot" aria-hidden="true"></span>
        <span class="editorial-toast-text" id="editorial-toast-text">${escapeHtml(message)}</span>
      </div>
    </div>
  `;
}

export function syncToastDOM(state, clearFn) {
  if (typeof document === 'undefined') return;
  const toastEl = document.getElementById('editorial-toast');
  const textEl = document.getElementById('editorial-toast-text');
  if (!toastEl || !textEl) return;

  onExpireCallback = clearFn;
  ensureToastLifecycle(toastEl);

  if (!state.toastMessage) {
    clearDismissTimer();
    isPaused = false;
    toastEl.classList.remove('is-visible');
    return;
  }

  textEl.textContent = state.toastMessage;
  toastEl.classList.add('is-visible');
  isPaused = false;
  scheduleDismiss(TOAST_DURATION_MS);
}
