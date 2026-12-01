/**
 * Componente Cinematográfico — Retrospectiva "5 Meses em 15 Segundos" (Zero MP4)
 * Combina 5 fotos reais (Ken Burns em GPU), 5 SVGs desenhados ao vivo e trilha sonora.
 */

import { getFiveMonthsActsWithMoments } from '../../domain/fiveMonths.data.js';
import { SVG_ILLUSTRATIONS, UI_ICONS } from '../../utils/svg.js';
import { escapeHtml } from '../../utils/text.js';
import { gsap, redrawDrawPaths, prefersReducedMotion } from '../../services/motion.service.js';
import { audioService } from '../../services/audio.service.js';
import { pauseSmoothScroll, resumeSmoothScroll } from '../controllers/motion.controller.js';

const ACT_DURATION_SEC = 3.1;

let isOpen = false;
let isPaused = false;
let currentIndex = 0;
let progressTween = null;
let kenBurnsTween = null;
let copyTween = null;
let closeTimer = null;
let previousFocus = null;

function getActs() {
  return getFiveMonthsActsWithMoments();
}

function preloadAllActPhotos() {
  if (typeof Image === 'undefined') return;
  getActs().forEach((act) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = act.moment.fullJpg;
  });
}

export function renderRetrospectiveShell(state = {}) {
  const acts = getActs();
  const isPlayingAudio = Boolean(state.isAudioPlaying);

  const segmentsHtml = acts
    .map(
      (act, idx) => `
        <button
          type="button"
          class="retro-segment-track"
          data-retro-jump="${idx}"
          aria-label="Ir para o mês ${act.monthNumber}: ${escapeHtml(act.chapterTitle)}"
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
      aria-label="Retrospectiva dos cinco meses de Diogo e Bethânia"
      hidden
    >
      <div class="retro-bg-layer" aria-hidden="true">
        <img id="retro-bg-img" src="${escapeHtml(acts[0].moment.fullJpg)}" alt="" decoding="async">
        <div class="retro-vignette-scrim"></div>
      </div>

      <div class="retro-top-bar">
        <div class="retro-segments" role="group" aria-label="Progresso dos cinco atos">
          ${segmentsHtml}
        </div>

        <div class="retro-header-row">
          <span class="retro-kicker" id="retro-kicker">01 / 05 · ${escapeHtml(acts[0].dateLabel)}</span>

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
            <button type="button" class="lb-btn" id="retro-pause-btn" aria-label="Pausar retrospectiva">
              ${UI_ICONS.pause} <span>Pausar</span>
            </button>
            <button type="button" class="lb-btn" id="retro-close-btn" aria-label="Fechar retrospectiva">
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
          aria-label="Ato anterior"
        >
          ←
        </button>

        <div class="retro-center-content" id="retro-center-content">
          <div class="retro-svg-frame" id="retro-svg-frame" aria-hidden="true">
            ${SVG_ILLUSTRATIONS[acts[0].vignetteType]}
          </div>
          <h3 class="retro-title" id="retro-title">${escapeHtml(acts[0].chapterTitle)}</h3>
          <p class="retro-poetic" id="retro-poetic">${escapeHtml(acts[0].poeticLine)}</p>
          <p class="retro-photo-caption" id="retro-photo-caption">${escapeHtml(acts[0].moment.caption)}</p>
        </div>

        <button
          type="button"
          class="lightbox-nav-arrow next retro-arrow"
          id="retro-next-btn"
          aria-label="Próximo ato"
        >
          →
        </button>
      </div>

      <div class="retro-footer-bar">
        <span class="retro-hint">Toque nas setas para navegar · Espaço para pausar</span>
        <button type="button" class="lb-btn" id="retro-replay-btn" hidden>
          ↺ Assistir novamente
        </button>
      </div>
    </div>
  `;
}

function killTweens() {
  progressTween?.kill();
  progressTween = null;
  kenBurnsTween?.kill();
  kenBurnsTween = null;
  copyTween?.kill();
  copyTween = null;
}

function syncPauseButton() {
  const btn = document.getElementById('retro-pause-btn');
  if (!btn) return;
  btn.innerHTML = isPaused ? `${UI_ICONS.play} <span>Continuar</span>` : `${UI_ICONS.pause} <span>Pausar</span>`;
  btn.setAttribute('aria-label', isPaused ? 'Continuar retrospectiva' : 'Pausar retrospectiva');
}

function renderAct(index) {
  const acts = getActs();
  const safeIndex = Math.max(0, Math.min(acts.length - 1, index));
  currentIndex = safeIndex;
  const act = acts[safeIndex];
  const reduced = prefersReducedMotion();

  killTweens();

  const bgImg = document.getElementById('retro-bg-img');
  const kicker = document.getElementById('retro-kicker');
  const svgFrame = document.getElementById('retro-svg-frame');
  const title = document.getElementById('retro-title');
  const poetic = document.getElementById('retro-poetic');
  const caption = document.getElementById('retro-photo-caption');
  const content = document.getElementById('retro-center-content');
  const replayBtn = document.getElementById('retro-replay-btn');

  if (replayBtn) {
    replayBtn.hidden = true;
  }

  // Atualiza barras de progresso dos 5 segmentos
  document.querySelectorAll('[data-retro-fill]').forEach((fillEl) => {
    const idx = Number(fillEl.getAttribute('data-retro-fill'));
    gsap.killTweensOf(fillEl);
    gsap.set(fillEl, { scaleX: idx < safeIndex ? 1 : 0 });
  });

  if (bgImg) {
    bgImg.src = act.moment.fullJpg;
    bgImg.alt = act.moment.alt;
    if (!reduced) {
      kenBurnsTween = gsap.fromTo(
        bgImg,
        { scale: 1.0, opacity: 0.72 },
        {
          scale: 1.07,
          opacity: 1,
          duration: ACT_DURATION_SEC + 0.5,
          ease: 'none'
        }
      );
    } else {
      gsap.set(bgImg, { scale: 1, opacity: 1 });
    }
  }

  if (kicker) {
    kicker.textContent = `${act.monthNumber} / 05 · ${act.dateLabel}`;
  }
  if (svgFrame) {
    svgFrame.innerHTML = SVG_ILLUSTRATIONS[act.vignetteType] || SVG_ILLUSTRATIONS.storyRose;
    redrawDrawPaths('.draw-path', {
      scope: svgFrame,
      duration: 1.45,
      stagger: 0.1,
      ease: 'power1.inOut'
    });
  }
  if (title) title.textContent = act.chapterTitle;
  if (poetic) poetic.textContent = act.poeticLine;
  if (caption) caption.textContent = `“${act.moment.caption}”`;

  if (content && !reduced) {
    copyTween = gsap.fromTo(
      content,
      { opacity: 0.25, y: 12, filter: 'blur(2px)' },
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

  // Avanço automático suave do segmento atual (exceto sob reduced-motion)
  const activeFill = document.querySelector(`[data-retro-fill="${safeIndex}"]`);
  if (activeFill) {
    if (reduced) {
      gsap.set(activeFill, { scaleX: 1 });
      if (safeIndex === acts.length - 1 && replayBtn) replayBtn.hidden = false;
    } else {
      progressTween = gsap.to(activeFill, {
        scaleX: 1,
        duration: ACT_DURATION_SEC,
        ease: 'none',
        onComplete: () => {
          if (!isOpen) return;
          if (currentIndex < acts.length - 1) {
            renderAct(currentIndex + 1);
          } else {
            isPaused = true;
            syncPauseButton();
            if (replayBtn) replayBtn.hidden = false;
          }
        }
      });
      if (isPaused) {
        progressTween.pause();
        kenBurnsTween?.pause();
      }
    }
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
  isPaused = false;
  preloadAllActPhotos();
  pauseSmoothScroll();

  modal.hidden = false;
  document.body.classList.add('is-modal-open');
  syncPauseButton();

  requestAnimationFrame(() => {
    modal.classList.add('is-open');
    document.getElementById('retro-close-btn')?.focus({ preventScroll: true });
  });

  if (!audioService.isPlaying) {
    audioService.play();
  }

  renderAct(startIndex);
}

export function closeRetrospective() {
  const modal = document.getElementById('retrospective-modal');
  if (!modal || !isOpen) return;

  isOpen = false;
  isPaused = false;
  killTweens();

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
  const acts = getActs();
  const next = Math.max(0, Math.min(acts.length - 1, currentIndex + delta));
  isPaused = false;
  syncPauseButton();
  renderAct(next);
}

export function jumpRetrospective(index) {
  if (!isOpen) return;
  isPaused = false;
  syncPauseButton();
  renderAct(Number(index) || 0);
}

export function toggleRetrospectivePause() {
  if (!isOpen) return;
  const acts = getActs();
  if (isPaused && currentIndex === acts.length - 1 && !progressTween?.isActive()) {
    isPaused = false;
    syncPauseButton();
    renderAct(0);
    return;
  }
  isPaused = !isPaused;
  if (isPaused) {
    progressTween?.pause();
    kenBurnsTween?.pause();
  } else {
    progressTween?.resume();
    kenBurnsTween?.resume();
  }
  syncPauseButton();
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
