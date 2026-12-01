/**
 * Serviço de Transição Editorial entre Rotas (/ <-> /birthday/)
 * Mantém continuidade visual sem bloquear acessibilidade, bfcache ou prefers-reduced-motion.
 */

import { prefersReducedMotion } from './motion.service.js';

const CURTAIN_ID = 'route-curtain';
const NAVIGATE_DELAY_MS = 250;

let isNavigating = false;

function getCurtain() {
  if (typeof document === 'undefined') return null;
  return document.getElementById(CURTAIN_ID);
}

function clearCurtain() {
  const curtain = getCurtain();
  isNavigating = false;
  if (!curtain) return;
  curtain.classList.remove('is-active', 'is-entering', 'is-to-night', 'is-to-paper');
}

/**
 * Revela a página suavemente na entrada e protege contra restauração via bfcache (botão Voltar).
 */
export function revealPageOnEnter() {
  if (typeof window === 'undefined') return;

  const curtain = getCurtain();
  if (curtain) {
    if (prefersReducedMotion()) {
      clearCurtain();
    } else if (curtain.classList.contains('is-entering')) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          curtain.classList.remove('is-entering');
        });
      });
    } else {
      clearCurtain();
    }
  }

  window.addEventListener('pageshow', () => {
    clearCurtain();
  });
}

/**
 * Executa a cortina de saída e navega para outra rota local (ex.: birthday/ ou ../).
 * @param {string} href
 * @param {{ tone?: 'night' | 'paper' }} [options]
 */
export function navigateWithCurtain(href, options = {}) {
  if (!href || typeof window === 'undefined') return;
  if (isNavigating) return;

  const curtain = getCurtain();
  if (!curtain || prefersReducedMotion()) {
    window.location.href = href;
    return;
  }

  isNavigating = true;
  curtain.classList.remove('is-entering', 'is-to-night', 'is-to-paper');
  if (options.tone === 'night') {
    curtain.classList.add('is-to-night');
  } else if (options.tone === 'paper') {
    curtain.classList.add('is-to-paper');
  }

  curtain.classList.add('is-active');

  window.setTimeout(() => {
    window.location.href = href;
  }, NAVIGATE_DELAY_MS);
}
