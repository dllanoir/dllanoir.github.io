/**
 * Ponto de Entrada Principal — Diogo & Bethânia: O Universo em Detalhes
 */


import { appState } from './ui/state.js';
import { audioService } from './services/audio.service.js';
import { LETTERS_DATA } from './domain/letters.data.js';
import { MOMENTS_DATA } from './domain/moments.data.js';
import { UI_ICONS } from './utils/svg.js';

import { renderHeaderView } from './ui/views/header.view.js';
import { renderHeroView, updateHeroLiveTimer } from './ui/views/hero.view.js';
import { renderMilestonesView } from './ui/views/milestones.view.js';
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

let slideshowTimer = null;
let revealObserver = null;

function applyThemeToDocument(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const iconEl = document.getElementById('theme-toggle-icon');
  const labelEl = document.getElementById('theme-toggle-label');
  const isNight = theme === 'night';
  if (iconEl) iconEl.innerHTML = isNight ? UI_ICONS.sun : UI_ICONS.moon;
  if (labelEl) labelEl.textContent = isNight ? 'Papel' : 'Noite';
}

function updateLettersDOM(state) {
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

function setupScrollAndObservers() {
  const progressBar = document.getElementById('reading-progress-bar');

  const onScroll = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    if (progressBar) {
      progressBar.style.width = `${ratio * 100}%`;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal-item').forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
            const id = entry.target.getAttribute('id');
            document.querySelectorAll('.main-nav a[data-section]').forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('data-section') === id);
            });
          }
        });
      },
      { threshold: [0.2, 0.5] }
    );

    ['aniversario', 'historia', 'caminho', 'cartas', 'momentos'].forEach((id) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  } else {
    document.querySelectorAll('.reveal-item').forEach((el) => el.classList.add('is-visible'));
  }
}

function handleHashNavigation() {
  const hashId = window.location.hash.slice(1);
  if (!hashId) return;

  const matchingLetter = LETTERS_DATA.find((l) => l.id === hashId);
  if (matchingLetter) {
    appState.selectLetter(matchingLetter.id);
    requestAnimationFrame(() => {
      const target =
        document.getElementById(matchingLetter.id) ||
        document.getElementById('active-manuscript-sheet') ||
        document.getElementById('cartas');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}

function bindEvents() {
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    // 1. Alternância de tema (Papel / Noite)
    if (target.closest('#theme-toggle-btn')) {
      appState.toggleTheme();
      return;
    }

    // 2. Controle da trilha sonora
    if (target.closest('#header-audio-btn') || target.closest('[data-toggle-audio]')) {
      audioService.toggle();
      return;
    }

    // 3. Abrir carta a partir de links no Hero, Destaques ou Linha do Tempo
    const openLetterLink = target.closest('[data-open-letter]');
    if (openLetterLink) {
      const letterId = openLetterLink.getAttribute('data-open-letter');
      if (letterId && appState.selectLetter(letterId)) {
        event.preventDefault();
        history.replaceState(null, '', `#${letterId}`);
        const dest =
          document.getElementById(letterId) ||
          document.getElementById('active-manuscript-sheet') ||
          document.getElementById('cartas');
        dest?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    // 4. Selecionar carta na estante da Sala de Leitura ou botões Anterior/Próxima
    const selectLetterBtn = target.closest('[data-select-letter]');
    if (selectLetterBtn) {
      const letterId = selectLetterBtn.getAttribute('data-select-letter');
      if (letterId && appState.selectLetter(letterId)) {
        history.replaceState(null, '', `#${letterId}`);
        const sheet = document.getElementById('active-manuscript-sheet');
        sheet?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    // 5. Alternar modo de leitura das cartas (Livro vs. Álbum Acordeão)
    const modeBtn = target.closest('[data-letter-mode]');
    if (modeBtn) {
      const mode = modeBtn.getAttribute('data-letter-mode');
      appState.setLetterViewMode(mode);
      return;
    }

    // 6. Favoritar / Desfavoritar foto no card Polaroid
    const favBtn = target.closest('[data-fav-id]');
    if (favBtn) {
      event.stopPropagation();
      const id = Number(favBtn.getAttribute('data-fav-id'));
      appState.toggleFavorite(id);
      return;
    }

    // 7. Filtrar galeria por coleção
    const catBtn = target.closest('[data-gallery-cat]');
    if (catBtn) {
      const category = catBtn.getAttribute('data-gallery-cat');
      appState.setGalleryCategory(category);
      return;
    }

    // 8. Resetar filtros da galeria
    if (target.closest('#reset-gallery-filters')) {
      const input = document.getElementById('gallery-search-input');
      if (input) input.value = '';
      appState.setState({ galleryCategory: 'all', galleryQuery: '' }, 'gallery');
      return;
    }

    // 9. Iniciar Modo Cinema (Slideshow com música)
    if (target.closest('#start-cinema-slideshow-btn')) {
      const filtered = appState.getFilteredMoments();
      const firstId = filtered.length > 0 ? filtered[0].id : MOMENTS_DATA[0].id;
      appState.openLightbox(firstId, true);
      if (!audioService.isPlaying) {
        audioService.play();
      }
      return;
    }

    // 10. Abrir foto do Hero ou da Galeria no Lightbox
    if (target.closest('#hero-polaroid')) {
      appState.openLightbox(1, false);
      return;
    }

    const polaroidCard = target.closest('.polaroid[data-moment-id]');
    if (polaroidCard) {
      const id = Number(polaroidCard.getAttribute('data-moment-id'));
      appState.openLightbox(id, false);
      return;
    }

    // 11. Controles internos do Lightbox Cinema
    if (target.closest('#lightbox-close-btn')) {
      appState.closeLightbox();
      return;
    }

    if (target.closest('#lightbox-prev-btn')) {
      appState.stepLightbox(-1);
      return;
    }

    if (target.closest('#lightbox-next-btn')) {
      appState.stepLightbox(1);
      return;
    }

    if (target.closest('#lightbox-fav-btn')) {
      const currentId = appState.getState().lightboxMomentId;
      if (currentId) appState.toggleFavorite(currentId);
      return;
    }

    if (target.closest('#lightbox-slideshow-btn')) {
      const nextPlaying = appState.toggleSlideshow();
      if (nextPlaying && !audioService.isPlaying) {
        audioService.play();
      }
      return;
    }

    // Fechar Lightbox ao clicar no fundo escuro fora da foto
    if (target.id === 'lightbox-stage' || target.id === 'cinema-lightbox') {
      appState.closeLightbox();
    }
  });

  // Busca instantânea na galeria
  document.addEventListener('input', (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.id === 'gallery-search-input') {
      appState.setGalleryQuery(target.value);
    }
  });

  // Teclado para acessibilidade nos cards Polaroid e navegação no Lightbox
  document.addEventListener('keydown', (event) => {
    const state = appState.getState();

    if (state.lightboxMomentId) {
      if (event.key === 'Escape') {
        event.preventDefault();
        appState.closeLightbox();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        appState.stepLightbox(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        appState.stepLightbox(-1);
      } else if (event.key === ' ') {
        event.preventDefault();
        appState.toggleSlideshow();
      }
      return;
    }

    const activeEl = document.activeElement;
    if ((event.key === 'Enter' || event.key === ' ') && activeEl instanceof Element) {
      if (activeEl.id === 'hero-polaroid') {
        event.preventDefault();
        appState.openLightbox(1, false);
      } else if (activeEl.matches('.polaroid[data-moment-id]')) {
        event.preventDefault();
        const id = Number(activeEl.getAttribute('data-moment-id'));
        appState.openLightbox(id, false);
      }
    }
  });

  // Suporte a gesto de Swipe no Lightbox em celulares
  let touchStartX = 0;
  document.addEventListener(
    'touchstart',
    (e) => {
      if (!appState.getState().lightboxMomentId) return;
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  document.addEventListener(
    'touchend',
    (e) => {
      if (!appState.getState().lightboxMomentId) return;
      const deltaX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(deltaX) > 48) {
        appState.stepLightbox(deltaX < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  window.addEventListener('hashchange', handleHashNavigation);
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
      ${renderStoryView()}
      ${renderTimelineView()}
      ${renderLettersSectionView(initialState)}
      ${renderGalleryAndFooterView(initialState)}
    </main>
    ${renderLightboxAndPlayerShell(initialState)}
  `;

  // Subscrição reativa de estado
  appState.subscribe((state, _prevState, reason) => {
    if (reason === 'theme') {
      applyThemeToDocument(state.theme);
    }
    if (reason === 'letter' || reason === 'letterMode') {
      updateLettersDOM(state);
    }
    if (reason === 'gallery' || reason === 'favorites') {
      updateGalleryDOM(state);
      if (state.lightboxMomentId) {
        syncLightboxDOM(state);
      }
    }
    if (reason === 'lightbox' || reason === 'slideshow') {
      syncLightboxDOM(state);
      manageSlideshowTimer(state);
    }
    if (reason === 'audio') {
      syncAudioUI(state);
    }
  });

  // Sincronizar eventos do serviço de áudio com a Store
  audioService.subscribe((audioSnapshot) => {
    appState.setAudioStatus(audioSnapshot);
  });

  bindEvents();
  setupScrollAndObservers();
  handleHashNavigation();

  updateHeroLiveTimer();
  setInterval(updateHeroLiveTimer, 1000);
}

mountApp();
