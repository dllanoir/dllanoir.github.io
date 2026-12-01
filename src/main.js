/**
 * Ponto de Entrada Principal — Diogo & Bethânia: O Universo em Detalhes (v3.0)
 * Orquestrador enxuto que conecta Estado, Views, Áudio, Movimento e Eventos.
 */

import { THEME_COLORS } from './config/constants.js';
import { appState } from './ui/state.js';
import { audioService } from './services/audio.service.js';
import { revealPageOnEnter } from './services/transition.service.js';
import { UI_ICONS } from './utils/svg.js';

import { renderHeaderView } from './ui/views/header.view.js';
import { renderHeroView, updateHeroLiveTimer } from './ui/views/hero.view.js';
import { renderMilestonesView } from './ui/views/milestones.view.js';
import { renderFiveMonthsShowcaseView } from './ui/views/fiveMonths.view.js';
import { renderStoryView } from './ui/views/story.view.js';
import { renderTimelineView } from './ui/views/timeline.view.js';
import {
  renderLettersSectionView,
  renderBookReadingRoom,
  renderAccordionLettersList
} from './ui/views/letters.view.js';
import {
  renderGalleryAndFooterView,
  renderGalleryCards,
  renderGalleryFilterPills
} from './ui/views/gallery.view.js';
import {
  renderLightboxAndPlayerShell,
  syncLightboxDOM,
  syncAudioUI
} from './ui/components/lightbox.component.js';
import {
  renderRetrospectiveShell,
  syncRetrospectiveAudioUI
} from './ui/components/retrospective.component.js';
import { renderToastRegion, syncToastDOM } from './ui/components/toast.component.js';
import {
  initAlbumMotion,
  animateActiveLetterTransition,
  redrawLetterVignette,
  pauseSmoothScroll,
  resumeSmoothScroll,
  refreshScrollTriggers
} from './ui/controllers/motion.controller.js';
import { bindAlbumEvents, handleHashNavigation } from './ui/controllers/events.controller.js';

let slideshowTimer = null;

function applyThemeToDocument(theme) {
  document.documentElement.setAttribute('data-theme', theme);

  const metaTheme = document.getElementById('meta-theme-color');
  if (metaTheme) {
    metaTheme.setAttribute('content', THEME_COLORS[theme] || THEME_COLORS.paper);
  }

  const iconEl = document.getElementById('theme-toggle-icon');
  const labelEl = document.getElementById('theme-toggle-label');
  const isNight = theme === 'night';
  if (iconEl) iconEl.innerHTML = isNight ? UI_ICONS.sun : UI_ICONS.moon;
  if (labelEl) labelEl.textContent = isNight ? 'Papel' : 'Noite';
}

function updateLettersDOM(state, reason) {
  const container = document.getElementById('letters-dynamic-container');
  if (!container) return;

  const isBookMode = state.letterViewMode !== 'accordion';
  container.innerHTML = isBookMode
    ? renderBookReadingRoom(state)
    : renderAccordionLettersList(state);

  document.querySelectorAll('[data-letter-mode]').forEach((btn) => {
    const active = btn.getAttribute('data-letter-mode') === state.letterViewMode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  if (isBookMode && (reason === 'letter' || reason === 'letterMode')) {
    animateActiveLetterTransition(state.lastLetterDirection);
  } else if (!isBookMode) {
    const openDetails = container.querySelector('details.letter[open]');
    if (openDetails) {
      redrawLetterVignette(openDetails, { duration: 1.65, stagger: 0.13 });
    }
  }
  refreshScrollTriggers();
}

function updateGalleryDOM(state) {
  const pillsContainer = document.getElementById('gallery-filter-pills');
  const gridContainer = document.getElementById('gallery-grid');
  if (pillsContainer) {
    pillsContainer.innerHTML = renderGalleryFilterPills(state);
  }
  if (gridContainer) {
    gridContainer.innerHTML = renderGalleryCards(state);
  }
  refreshScrollTriggers();
}

function manageSlideshowTimer(state) {
  if (slideshowTimer) {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
  }

  if (state.lightboxMomentId && state.isSlideshowPlaying) {
    slideshowTimer = setInterval(() => {
      appState.stepLightbox(1);
    }, 5000);
  }
}

function mountApp() {
  const appRoot = document.getElementById('app');
  if (!appRoot) return;

  const initialState = appState.getState();
  applyThemeToDocument(initialState.theme);

  appRoot.innerHTML = `
    ${renderHeaderView(initialState)}
    <main class="main-content" id="conteudo">
      ${renderHeroView()}
      ${renderMilestonesView()}
      ${renderFiveMonthsShowcaseView()}
      ${renderStoryView()}
      ${renderTimelineView()}
      ${renderLettersSectionView(initialState)}
      ${renderGalleryAndFooterView(initialState)}
    </main>
    ${renderLightboxAndPlayerShell(initialState)}
    ${renderRetrospectiveShell(initialState)}
    ${renderToastRegion(initialState)}
  `;

  appState.subscribe((state, _prevState, reason) => {
    if (reason === 'theme') {
      applyThemeToDocument(state.theme);
    }
    if (reason === 'letter' || reason === 'letterMode') {
      updateLettersDOM(state, reason);
    }
    if (reason === 'gallery' || reason === 'favorites') {
      updateGalleryDOM(state);
      if (state.lightboxMomentId) {
        syncLightboxDOM(state, appState.getFilteredMoments());
      }
    }
    if (reason === 'lightbox' || reason === 'slideshow') {
      syncLightboxDOM(state, appState.getFilteredMoments());
      manageSlideshowTimer(state);
      if (state.lightboxMomentId) {
        pauseSmoothScroll();
      } else {
        resumeSmoothScroll();
      }
    }
    if (reason === 'audio') {
      syncAudioUI(state);
      syncRetrospectiveAudioUI(state);
    }
    if (reason === 'toast') {
      syncToastDOM(state, () => appState.clearToast());
    }
  });

  audioService.subscribe((audioSnapshot) => {
    appState.setAudioStatus(audioSnapshot);
  });

  revealPageOnEnter();
  bindAlbumEvents();
  initAlbumMotion();
  handleHashNavigation();

  updateHeroLiveTimer();
  setInterval(updateHeroLiveTimer, 1000);
}

mountApp();
