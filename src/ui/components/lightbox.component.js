/**
 * Componentes Interativos Globais — v3.0:
 * 1. Lightbox Cinema com transições fluidas, pré-carregamento de vizinhos, foco acessível e Slideshow Musical
 * 2. Vitrola Flutuante Persistente (Mini-Player)
 */

import { MOMENTS_DATA } from '../../domain/moments.data.js';
import { UI_ICONS } from '../../utils/svg.js';
import { escapeHtml } from '../../utils/text.js';

let closeTimer = null;
let previousFocusEl = null;

function preloadImage(src) {
  if (!src || typeof Image === 'undefined') return;
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
}

function preloadNeighbors(activeMoment, list) {
  if (!activeMoment || !Array.isArray(list) || list.length < 2) return;
  const idx = list.findIndex((m) => m.id === activeMoment.id);
  if (idx === -1) return;
  const next = list[(idx + 1) % list.length];
  const prev = list[(idx - 1 + list.length) % list.length];
  preloadImage(next?.fullJpg);
  preloadImage(prev?.fullJpg);
}

export function renderLightboxAndPlayerShell(state) {
  const isPlaying = state.isAudioPlaying;

  return `
    <!-- Vitrola Flutuante Persistente -->
    <aside class="floating-player" id="floating-player" aria-label="Mini-player da trilha sonora">
      <button
        type="button"
        class="vinyl-disc ${isPlaying ? 'is-spinning' : ''}"
        data-toggle-audio
        aria-label="${isPlaying ? 'Pausar nossa trilha sonora' : 'Tocar nossa trilha sonora'}"
      >
        ${UI_ICONS.music}
      </button>
      <div class="floating-player-meta">
        <strong>Nossa Trilha</strong>
        <small id="floating-player-status">${isPlaying ? 'Tocando agora' : 'Toque no disco'}</small>
      </div>
    </aside>

    <!-- Lightbox Cinema -->
    <div
      class="lightbox-backdrop"
      id="cinema-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Fotografia ampliada em modo cinema"
      hidden
    >
      <div class="lightbox-top-bar">
        <span class="lightbox-counter" id="lightbox-counter">01 / ${String(MOMENTS_DATA.length).padStart(2, '0')}</span>
        <div class="lightbox-controls">
          <button type="button" class="lb-btn" id="lightbox-fav-btn" aria-label="Guardar nos favoritos">
            ${UI_ICONS.heartOutline} <span>Favoritar</span>
          </button>
          <button type="button" class="lb-btn" id="lightbox-slideshow-btn" aria-label="Ativar ou pausar slideshow">
            ${UI_ICONS.play} <span>Slideshow</span>
          </button>
          <button type="button" class="lb-btn" id="lightbox-close-btn" aria-label="Fechar fotografia">
            ✕ Fechar
          </button>
        </div>
      </div>

      <div class="lightbox-stage" id="lightbox-stage">
        <button type="button" class="lightbox-nav-arrow prev" id="lightbox-prev-btn" aria-label="Fotografia anterior">
          ←
        </button>

        <figure class="lightbox-figure" id="lightbox-figure">
          <img id="lightbox-img" src="assets/momento-1.jpg" alt="" loading="lazy" decoding="async">
          <figcaption class="lightbox-caption" id="lightbox-caption"></figcaption>
        </figure>

        <button type="button" class="lightbox-nav-arrow next" id="lightbox-next-btn" aria-label="Próxima fotografia">
          →
        </button>
      </div>

      <div class="lightbox-slideshow-bar" aria-hidden="true">
        <span id="lightbox-slideshow-progress"></span>
      </div>
    </div>
  `;
}

export function syncLightboxDOM(state, filteredMoments = MOMENTS_DATA) {
  const modal = document.getElementById('cinema-lightbox');
  if (!modal) return;

  if (closeTimer) {
    clearTimeout(closeTimer);
    closeTimer = null;
  }

  if (!state.lightboxMomentId) {
    if (!modal.hidden) {
      modal.classList.remove('is-open');
      document.body.classList.remove('is-modal-open');
      closeTimer = setTimeout(() => {
        modal.hidden = true;
        closeTimer = null;
      }, 200);
      if (previousFocusEl && typeof previousFocusEl.focus === 'function') {
        previousFocusEl.focus({ preventScroll: true });
      }
      previousFocusEl = null;
    }
    return;
  }

  const wasHidden = modal.hidden;
  if (wasHidden && document.activeElement instanceof HTMLElement) {
    previousFocusEl = document.activeElement;
  }

  const moment = MOMENTS_DATA.find((m) => m.id === state.lightboxMomentId) || MOMENTS_DATA[0];
  const isFav = state.favorites.includes(moment.id);

  modal.hidden = false;
  document.body.classList.add('is-modal-open');

  requestAnimationFrame(() => {
    modal.classList.add('is-open');
    if (wasHidden) {
      document.getElementById('lightbox-close-btn')?.focus({ preventScroll: true });
    }
  });

  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const counter = document.getElementById('lightbox-counter');
  const favBtn = document.getElementById('lightbox-fav-btn');
  const slideBtn = document.getElementById('lightbox-slideshow-btn');
  const figure = document.getElementById('lightbox-figure');
  const progressBar = document.getElementById('lightbox-slideshow-progress');

  if (img && img.getAttribute('src') !== moment.fullJpg) {
    img.classList.add('is-switching');
    img.src = moment.fullJpg;
    img.alt = moment.alt;
    requestAnimationFrame(() => {
      img.classList.remove('is-switching');
    });
  }
  if (caption) {
    caption.textContent = moment.caption;
  }
  if (counter) {
    counter.textContent = `MEMÓRIA ${moment.code} DE ${String(MOMENTS_DATA.length).padStart(2, '0')}`;
  }
  if (favBtn) {
    favBtn.innerHTML = isFav
      ? `${UI_ICONS.heartFilled} <span>Guardada</span>`
      : `${UI_ICONS.heartOutline} <span>Favoritar</span>`;
    favBtn.classList.toggle('is-active', isFav);
  }
  if (slideBtn) {
    slideBtn.innerHTML = state.isSlideshowPlaying
      ? `${UI_ICONS.pause} <span>Pausar</span>`
      : `${UI_ICONS.play} <span>Slideshow</span>`;
    slideBtn.classList.toggle('is-active', state.isSlideshowPlaying);
  }
  if (figure) {
    figure.classList.toggle('is-slideshow', state.isSlideshowPlaying);
  }
  if (progressBar) {
    progressBar.className = state.isSlideshowPlaying ? 'slideshow-active-bar' : '';
  }

  preloadNeighbors(moment, filteredMoments);
}

export function syncAudioUI(state) {
  const isPlaying = state.isAudioPlaying;

  const headerBtn = document.getElementById('header-audio-btn');
  const headerLabel = document.getElementById('header-audio-label');
  if (headerBtn) {
    headerBtn.classList.toggle('is-playing', isPlaying);
    headerBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
    headerBtn.setAttribute(
      'aria-label',
      isPlaying ? 'Pausar nossa trilha sonora' : 'Tocar nossa trilha sonora'
    );
  }
  if (headerLabel) {
    headerLabel.textContent = isPlaying ? 'Tocando' : 'Trilha';
  }

  const floatingDisc = document.querySelector('#floating-player .vinyl-disc');
  const floatingStatus = document.getElementById('floating-player-status');
  if (floatingDisc) {
    floatingDisc.classList.toggle('is-spinning', isPlaying);
    floatingDisc.setAttribute(
      'aria-label',
      isPlaying ? 'Pausar nossa trilha sonora' : 'Tocar nossa trilha sonora'
    );
  }
  if (floatingStatus) {
    floatingStatus.textContent = isPlaying ? 'Tocando agora' : 'Toque no disco';
  }

  const recordBtn = document.querySelector('.record-btn');
  const sectionPlayBtn = document.getElementById('soundtrack-section-play-btn');
  if (recordBtn) {
    recordBtn.classList.toggle('is-spinning', isPlaying);
  }
  if (sectionPlayBtn) {
    sectionPlayBtn.innerHTML = isPlaying
      ? `${UI_ICONS.pause} Pausar aqui no álbum`
      : `${UI_ICONS.play} Ouvir aqui no álbum`;
  }

  document.querySelectorAll('.manuscript-reading-info [data-toggle-audio]').forEach((btn) => {
    btn.classList.toggle('is-playing', isPlaying);
    btn.innerHTML = `${UI_ICONS.music} <span>${isPlaying ? 'Pausar música' : 'Ler com nossa música'}</span>`;
  });
}
