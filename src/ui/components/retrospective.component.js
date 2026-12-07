/**
 * Componente Cinematográfico — Cápsula Interativa dos 5 Meses (3 Movimentos + Selo Tátil)
 * Guiada pelo toque no ritmo de leitura da Bethânia (sem cronômetro passivo), culminando
 * no gesto assimétrico de segurar o Selo dos 5 Meses para abrir a carta definitiva.
 */

import { getFiveMonthsMovementsWithMoments } from '../../domain/fiveMonths.data.js';
import { SVG_ILLUSTRATIONS, UI_ICONS } from '../../utils/svg.js';
import { escapeHtml } from '../../utils/text.js';
import { gsap, redrawDrawPaths, prefersReducedMotion } from '../../services/motion.service.js';
import { audioService } from '../../services/audio.service.js';
import { pauseSmoothScroll, resumeSmoothScroll } from '../controllers/motion.controller.js';

const SEAL_RADIUS = 46;
const SEAL_CIRCUMFERENCE = Number((2 * Math.PI * SEAL_RADIUS).toFixed(2));
const SEAL_HOLD_DURATION_SEC = 1.25;
const SEAL_SNAPBACK_DURATION_SEC = 0.22;

let isOpen = false;
let currentIndex = 0;
let isSealed = false;
let isHoldingSeal = false;
let kenBurnsTween = null;
let copyTween = null;
let sealHoldTween = null;
let sealCoreTween = null;
let closeTimer = null;
let sealFinishTimer = null;
let previousFocus = null;
let onSealCompleteCallback = null;
let sealEventsBound = false;

function getMovements() {
  return getFiveMonthsMovementsWithMoments();
}

function preloadAllMovementPhotos() {
  if (typeof Image === 'undefined') return;
  getMovements().forEach((mov) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = mov.moment.fullJpg;
  });
}

export function renderRetrospectiveShell(state = {}) {
  const movements = getMovements();
  const isPlayingAudio = Boolean(state.isAudioPlaying);
  const first = movements[0];
  const last = movements[movements.length - 1];

  const segmentsHtml = movements
    .map(
      (mov, idx) => `
        <button
          type="button"
          class="retro-segment-track ${idx === 0 ? 'is-active' : ''}"
          data-retro-jump="${idx}"
          aria-label="Ir para ${escapeHtml(mov.stepLabel)}"
        >
          <span class="retro-segment-fill" data-retro-fill="${idx}"></span>
        </button>
      `
    )
    .join('\n');

  return `
    <div
      class="retro-modal"
      id="retrospective-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Cápsula interativa dos cinco meses de Diogo e Bethânia"
      hidden
    >
      <div class="retro-bg-layer" aria-hidden="true">
        <img id="retro-bg-img" src="${escapeHtml(first.moment.fullJpg)}" alt="" decoding="async">
        <div class="retro-vignette-scrim"></div>
      </div>

      <div class="retro-top-bar">
        <div class="retro-segments" role="group" aria-label="Progresso dos três movimentos">
          ${segmentsHtml}
        </div>

        <div class="retro-header-row">
          <span class="retro-kicker" id="retro-kicker">${escapeHtml(first.stepLabel)}</span>

          <div class="retro-controls">
            <button
              type="button"
              class="lb-btn ${isPlayingAudio ? 'is-playing' : ''}"
              data-toggle-audio
              id="retro-audio-btn"
              aria-label="${isPlayingAudio ? 'Pausar trilha sonora' : 'Tocar trilha sonora'}"
            >
              ${UI_ICONS.music} <span id="retro-audio-label">${isPlayingAudio ? 'Tocando' : 'Trilha'}</span>
            </button>
            <button type="button" class="lb-btn" id="retro-close-btn" aria-label="Fechar cápsula">
              ✕ Fechar
            </button>
          </div>
        </div>
      </div>

      <div class="retro-stage" id="retro-stage">
        <button
          type="button"
          class="lightbox-nav-arrow prev retro-arrow"
          id="retro-prev-btn"
          aria-label="Movimento anterior"
          hidden
        >
          ←
        </button>

        <div class="retro-center-content" id="retro-center-content">
          <div class="retro-svg-frame" id="retro-svg-frame" aria-hidden="true">
            ${SVG_ILLUSTRATIONS[first.vignetteType]}
          </div>
          <h3 class="retro-title" id="retro-title">${escapeHtml(first.title)}</h3>
          <p class="retro-poetic" id="retro-poetic">${escapeHtml(first.poeticLine)}</p>

          <button
            type="button"
            class="retro-advance-btn"
            id="retro-advance-btn"
            data-retro-next
          >
            ${escapeHtml(first.nextBtnLabel)}
          </button>

          <div class="capsule-seal-wrap" id="capsule-seal-wrap" hidden>
            <button
              type="button"
              class="capsule-seal-btn"
              id="capsule-seal-btn"
              aria-label="Segurar para selar nossos cinco meses e abrir a carta"
            >
              <svg class="capsule-seal-ring" viewBox="0 0 108 108" aria-hidden="true">
                <circle class="capsule-seal-track" cx="54" cy="54" r="${SEAL_RADIUS}" />
                <circle
                  class="capsule-seal-progress"
                  id="capsule-seal-progress"
                  cx="54"
                  cy="54"
                  r="${SEAL_RADIUS}"
                  stroke-dasharray="${SEAL_CIRCUMFERENCE}"
                  stroke-dashoffset="${SEAL_CIRCUMFERENCE}"
                />
              </svg>
              <span class="capsule-seal-core" id="capsule-seal-core">
                <span class="capsule-seal-num">05</span>
                <small class="capsule-seal-sub">d &amp; b</small>
              </span>
            </button>
            <p class="capsule-seal-status" id="capsule-seal-status">${escapeHtml(last.sealHint)}</p>
          </div>
        </div>

        <button
          type="button"
          class="lightbox-nav-arrow next retro-arrow"
          id="retro-next-btn"
          aria-label="Próximo movimento"
        >
          →
        </button>
      </div>

      <div class="retro-footer-bar">
        <span class="retro-hint" id="retro-hint">Avance no seu ritmo · Setas ou toque para navegar</span>
        <span class="retro-step-counter" id="retro-step-counter">01 / 03</span>
      </div>
    </div>
  `;
}

function killTweens() {
  kenBurnsTween?.kill();
  kenBurnsTween = null;
  copyTween?.kill();
  copyTween = null;
  sealHoldTween?.kill();
  sealHoldTween = null;
  sealCoreTween?.kill();
  sealCoreTween = null;
  if (sealFinishTimer) {
    clearTimeout(sealFinishTimer);
    sealFinishTimer = null;
  }
}

function resetSealVisualState() {
  isSealed = false;
  isHoldingSeal = false;
  sealHoldTween?.kill();
  sealHoldTween = null;
  sealCoreTween?.kill();
  sealCoreTween = null;
  if (sealFinishTimer) {
    clearTimeout(sealFinishTimer);
    sealFinishTimer = null;
  }

  const sealBtn = document.getElementById('capsule-seal-btn');
  const ringEl = document.getElementById('capsule-seal-progress');
  const coreEl = document.getElementById('capsule-seal-core');
  const statusEl = document.getElementById('capsule-seal-status');
  const last = getMovements().find((m) => m.isFinalSeal);

  if (sealBtn) {
    sealBtn.classList.remove('is-holding', 'is-sealed');
    gsap.killTweensOf(sealBtn);
    gsap.set(sealBtn, { scale: 1 });
  }
  if (ringEl) {
    gsap.killTweensOf(ringEl);
    gsap.set(ringEl, { strokeDasharray: SEAL_CIRCUMFERENCE, strokeDashoffset: SEAL_CIRCUMFERENCE });
  }
  if (coreEl) {
    gsap.killTweensOf(coreEl);
    gsap.set(coreEl, { scale: 1 });
  }
  if (statusEl && last?.sealHint) {
    statusEl.textContent = last.sealHint;
  }
}

function completeSeal() {
  if (isSealed) return;
  isSealed = true;
  isHoldingSeal = false;
  sealHoldTween?.kill();
  sealHoldTween = null;

  const sealBtn = document.getElementById('capsule-seal-btn');
  const ringEl = document.getElementById('capsule-seal-progress');
  const coreEl = document.getElementById('capsule-seal-core');
  const statusEl = document.getElementById('capsule-seal-status');
  const reduced = prefersReducedMotion();

  if (ringEl) {
    gsap.set(ringEl, { strokeDashoffset: 0 });
  }
  if (coreEl) {
    gsap.set(coreEl, { scale: 1 });
  }
  if (sealBtn) {
    sealBtn.classList.remove('is-holding');
    sealBtn.classList.add('is-sealed');
    if (!reduced) {
      gsap.fromTo(
        sealBtn,
        { scale: 1.07 },
        { scale: 1, duration: 0.32, ease: 'power2.out', clearProps: 'transform' }
      );
    }
  }
  if (statusEl) {
    statusEl.textContent = '07.12.2026 · Escolhemos ficar ♡';
  }

  if (!audioService.isPlaying) {
    audioService.play();
  }

  sealFinishTimer = setTimeout(() => {
    sealFinishTimer = null;
    if (typeof onSealCompleteCallback === 'function') {
      onSealCompleteCallback();
    } else {
      closeRetrospective();
    }
  }, reduced ? 160 : 480);
}

function startSealHold() {
  if (!isOpen || isSealed || isHoldingSeal) return;
  const movements = getMovements();
  if (!movements[currentIndex]?.isFinalSeal) return;

  if (prefersReducedMotion()) {
    completeSeal();
    return;
  }

  const sealBtn = document.getElementById('capsule-seal-btn');
  const ringEl = document.getElementById('capsule-seal-progress');
  const coreEl = document.getElementById('capsule-seal-core');
  const statusEl = document.getElementById('capsule-seal-status');
  if (!sealBtn || !ringEl) return;

  isHoldingSeal = true;
  sealHoldTween?.kill();
  sealCoreTween?.kill();

  sealBtn.classList.add('is-holding');
  if (statusEl) {
    statusEl.textContent = 'Selando nossos 5 meses…';
  }

  if (coreEl) {
    sealCoreTween = gsap.to(coreEl, {
      scale: 0.94,
      duration: 0.2,
      ease: 'power2.out'
    });
  }

  // Hold assimétrico: linear enquanto o dedo/botão está pressionado (tempo real honesto)
  sealHoldTween = gsap.to(ringEl, {
    strokeDashoffset: 0,
    duration: SEAL_HOLD_DURATION_SEC,
    ease: 'none',
    onComplete: () => {
      completeSeal();
    }
  });
}

function cancelSealHold() {
  if (!isHoldingSeal || isSealed) return;
  isHoldingSeal = false;
  sealHoldTween?.kill();
  sealHoldTween = null;
  sealCoreTween?.kill();
  sealCoreTween = null;

  const sealBtn = document.getElementById('capsule-seal-btn');
  const ringEl = document.getElementById('capsule-seal-progress');
  const coreEl = document.getElementById('capsule-seal-core');
  const statusEl = document.getElementById('capsule-seal-status');
  const last = getMovements().find((m) => m.isFinalSeal);

  if (sealBtn) {
    sealBtn.classList.remove('is-holding');
  }
  if (statusEl && last?.sealHint) {
    statusEl.textContent = last.sealHint;
  }
  if (coreEl) {
    sealCoreTween = gsap.to(coreEl, {
      scale: 1,
      duration: SEAL_SNAPBACK_DURATION_SEC,
      ease: 'power2.out'
    });
  }
  if (ringEl) {
    // Snap-back rápido com ease-out ao soltar antes de concluir
    sealHoldTween = gsap.to(ringEl, {
      strokeDashoffset: SEAL_CIRCUMFERENCE,
      duration: SEAL_SNAPBACK_DURATION_SEC,
      ease: 'power2.out'
    });
  }
}

export function bindCapsuleSealEvents({ onSealComplete } = {}) {
  onSealCompleteCallback = onSealComplete || null;
  if (sealEventsBound || typeof document === 'undefined') return;
  sealEventsBound = true;

  document.addEventListener('pointerdown', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const sealBtn = target.closest('#capsule-seal-btn');
    if (!sealBtn) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    startSealHold();
  });

  const endPointerHold = () => {
    if (isHoldingSeal) cancelSealHold();
  };

  window.addEventListener('pointerup', endPointerHold);
  window.addEventListener('pointercancel', endPointerHold);

  document.addEventListener('pointerleave', (event) => {
    const target = event.target;
    if (target instanceof Element && target.id === 'capsule-seal-btn' && isHoldingSeal) {
      cancelSealHold();
    }
  }, true);

  document.addEventListener('keydown', (event) => {
    if (!isOpen) return;
    const active = document.activeElement;
    if (active instanceof Element && active.id === 'capsule-seal-btn') {
      if ((event.key === 'Enter' || event.key === ' ') && !event.repeat) {
        event.preventDefault();
        startSealHold();
      }
    }
  });

  document.addEventListener('keyup', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && isHoldingSeal) {
      cancelSealHold();
    }
  });

  document.addEventListener('contextmenu', (event) => {
    const target = event.target;
    if (target instanceof Element && target.closest('#capsule-seal-btn')) {
      event.preventDefault();
    }
  });
}

function renderMovement(index) {
  const movements = getMovements();
  const safeIndex = Math.max(0, Math.min(movements.length - 1, index));
  currentIndex = safeIndex;
  const mov = movements[safeIndex];
  const reduced = prefersReducedMotion();

  killTweens();
  resetSealVisualState();

  const bgImg = document.getElementById('retro-bg-img');
  const kicker = document.getElementById('retro-kicker');
  const svgFrame = document.getElementById('retro-svg-frame');
  const title = document.getElementById('retro-title');
  const poetic = document.getElementById('retro-poetic');
  const content = document.getElementById('retro-center-content');
  const advanceBtn = document.getElementById('retro-advance-btn');
  const sealWrap = document.getElementById('capsule-seal-wrap');
  const prevBtn = document.getElementById('retro-prev-btn');
  const nextBtn = document.getElementById('retro-next-btn');
  const stepCounter = document.getElementById('retro-step-counter');

  // Atualiza as 3 barras discretas de progresso
  document.querySelectorAll('[data-retro-jump]').forEach((trackEl) => {
    const idx = Number(trackEl.getAttribute('data-retro-jump'));
    trackEl.classList.toggle('is-active', idx === safeIndex);
    trackEl.classList.toggle('is-complete', idx < safeIndex);
  });
  document.querySelectorAll('[data-retro-fill]').forEach((fillEl) => {
    const idx = Number(fillEl.getAttribute('data-retro-fill'));
    gsap.killTweensOf(fillEl);
    gsap.set(fillEl, { scaleX: idx <= safeIndex ? 1 : 0 });
  });

  if (prevBtn) prevBtn.hidden = safeIndex === 0;
  if (nextBtn) nextBtn.hidden = Boolean(mov.isFinalSeal);

  if (advanceBtn) {
    advanceBtn.hidden = Boolean(mov.isFinalSeal);
    if (!mov.isFinalSeal && mov.nextBtnLabel) {
      advanceBtn.textContent = mov.nextBtnLabel;
    }
  }
  if (sealWrap) {
    sealWrap.hidden = !mov.isFinalSeal;
  }

  if (stepCounter) {
    stepCounter.textContent = `${String(safeIndex + 1).padStart(2, '0')} / ${String(movements.length).padStart(2, '0')}`;
  }

  if (bgImg) {
    bgImg.src = mov.moment.fullJpg;
    bgImg.alt = mov.moment.alt;
    if (!reduced) {
      kenBurnsTween = gsap.fromTo(
        bgImg,
        { scale: 1.0, opacity: 0.72 },
        {
          scale: 1.06,
          opacity: 1,
          duration: 6.5,
          ease: 'none'
        }
      );
    } else {
      gsap.set(bgImg, { scale: 1, opacity: 1 });
    }
  }

  if (kicker) {
    kicker.textContent = mov.stepLabel;
  }
  if (svgFrame) {
    svgFrame.innerHTML = SVG_ILLUSTRATIONS[mov.vignetteType] || SVG_ILLUSTRATIONS.storyRose;
    redrawDrawPaths('.draw-path', {
      scope: svgFrame,
      duration: 1.45,
      stagger: 0.1,
      ease: 'power1.inOut'
    });
  }
  if (title) title.textContent = mov.title;
  if (poetic) poetic.textContent = mov.poeticLine;

  if (content && !reduced) {
    copyTween = gsap.fromTo(
      content,
      { opacity: 0.28, y: 12, filter: 'blur(2px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.42,
        ease: 'power2.out',
        clearProps: 'transform,opacity,filter'
      }
    );
  }
}

export function isRetrospectiveOpen() {
  return isOpen;
}

export function openRetrospective(startIndex = 0) {
  const modal = document.getElementById('retrospective-modal');
  if (!modal) return;

  if (closeTimer) {
    clearTimeout(closeTimer);
    closeTimer = null;
  }

  if (!isOpen && document.activeElement instanceof HTMLElement) {
    previousFocus = document.activeElement;
  }

  isOpen = true;
  preloadAllMovementPhotos();
  pauseSmoothScroll();

  modal.hidden = false;
  document.body.classList.add('is-modal-open');

  requestAnimationFrame(() => {
    modal.classList.add('is-open');
    document.getElementById('retro-close-btn')?.focus({ preventScroll: true });
  });

  if (!audioService.isPlaying) {
    audioService.play();
  }

  renderMovement(startIndex);
}

export function closeRetrospective() {
  const modal = document.getElementById('retrospective-modal');
  if (!modal || !isOpen) return;

  isOpen = false;
  killTweens();
  resetSealVisualState();

  modal.classList.remove('is-open');
  document.body.classList.remove('is-modal-open');
  resumeSmoothScroll();

  closeTimer = setTimeout(() => {
    modal.hidden = true;
    closeTimer = null;
  }, 220);

  if (previousFocus && typeof previousFocus.focus === 'function') {
    previousFocus.focus({ preventScroll: true });
  }
  previousFocus = null;
}

export function stepRetrospective(delta = 1) {
  if (!isOpen) return;
  const movements = getMovements();
  const next = Math.max(0, Math.min(movements.length - 1, currentIndex + delta));
  if (next === currentIndex) return;
  renderMovement(next);
}

export function jumpRetrospective(index) {
  if (!isOpen) return;
  renderMovement(Number(index) || 0);
}

export function syncRetrospectiveAudioUI(state) {
  const btn = document.getElementById('retro-audio-btn');
  const label = document.getElementById('retro-audio-label');
  const isPlaying = Boolean(state.isAudioPlaying);
  if (btn) {
    btn.classList.toggle('is-playing', isPlaying);
    btn.setAttribute('aria-label', isPlaying ? 'Pausar trilha sonora' : 'Tocar trilha sonora');
  }
  if (label) {
    label.textContent = isPlaying ? 'Tocando' : 'Trilha';
  }
}
