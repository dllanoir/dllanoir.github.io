/**
 * Controller de Eventos, Navegação por Hash, Atalhos de Teclado e Gestos Touch — v3.0
 */

import { appState } from '../state.js';
import { audioService } from '../../services/audio.service.js';
import { navigateWithCurtain } from '../../services/transition.service.js';
import { LETTERS_DATA } from '../../domain/letters.data.js';
import { MOMENTS_DATA } from '../../domain/moments.data.js';
import {
  scrollToTarget,
  redrawLetterVignette,
  prepareLetterVignette,
  refreshScrollTriggers
} from './motion.controller.js';
import {
  openRetrospective,
  closeRetrospective,
  stepRetrospective,
  jumpRetrospective,
  isRetrospectiveOpen,
  bindCapsuleSealEvents
} from '../components/retrospective.component.js';

export function handleHashNavigation() {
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
      scrollToTarget(target);
    });
  }
}

export function bindAlbumEvents() {
  bindCapsuleSealEvents({
    onSealComplete: () => {
      closeRetrospective();
      appState.selectLetter('cinco-meses');
      requestAnimationFrame(() => {
        const dest =
          document.getElementById('active-manuscript-sheet') ||
          document.getElementById('cinco-meses') ||
          document.getElementById('cartas');
        scrollToTarget(dest);
        if (dest) {
          redrawLetterVignette(dest, { immediate: true, duration: 1.65, stagger: 0.13 });
        }
      });
      appState.showToast('Cinco meses selados · Boa leitura, meu amor ♡');
    }
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    // 0. Navegação com cortina editorial (ex.: álbum -> /birthday/)
    const curtainLink = target.closest('a[data-curtain-nav]');
    if (curtainLink) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      const href = curtainLink.getAttribute('href');
      if (href) {
        event.preventDefault();
        const tone = curtainLink.getAttribute('data-curtain-nav') === 'paper' ? 'paper' : 'night';
        navigateWithCurtain(href, { tone });
      }
      return;
    }

    // 1. Alternância de tema (Papel Algodão / Noite & Luz de Velas)
    if (target.closest('#theme-toggle-btn')) {
      const nextTheme = appState.toggleTheme();
      appState.showToast(
        nextTheme === 'night'
          ? 'Atmosfera Noite & Luz de Velas ativada'
          : 'Atmosfera Papel Algodão ativada'
      );
      return;
    }

    // 2. Controle da trilha sonora
    if (target.closest('#header-audio-btn') || target.closest('[data-toggle-audio]')) {
      const wasPlaying = audioService.isPlaying;
      audioService.toggle().then((isNowPlaying) => {
        if (!wasPlaying && isNowPlaying) {
          appState.showToast('Nossa trilha sonora começou a tocar');
        } else if (wasPlaying && !isNowPlaying) {
          appState.showToast('Trilha sonora pausada');
        }
      });
      return;
    }

    // 3. Abrir carta a partir de links no Hero, Destaques ou Linha do Tempo
    const openLetterLink = target.closest('[data-open-letter]');
    if (openLetterLink) {
      const letterId = openLetterLink.getAttribute('data-open-letter');
      if (letterId && appState.selectLetter(letterId)) {
        event.preventDefault();
        const dest =
          document.getElementById(letterId) ||
          document.getElementById('active-manuscript-sheet') ||
          document.getElementById('cartas');
        scrollToTarget(dest);
      }
      return;
    }

    // 4. Selecionar carta na estante da Sala de Leitura ou botões Anterior/Próxima
    const selectLetterBtn = target.closest('[data-select-letter]');
    if (selectLetterBtn) {
      const letterId = selectLetterBtn.getAttribute('data-select-letter');
      if (letterId && appState.selectLetter(letterId)) {
        const sheet = document.getElementById('active-manuscript-sheet');
        if (sheet) {
          const rect = sheet.getBoundingClientRect();
          if (rect.top < 72 || rect.top > window.innerHeight * 0.55) {
            scrollToTarget(sheet);
          }
        }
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
      const added = appState.toggleFavorite(id);
      const code = String(id).padStart(2, '0');
      appState.showToast(
        added ? `Memória #${code} guardada nas favoritas ♡` : `Memória #${code} removida das favoritas`
      );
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

    // 9. Lembrança ao acaso (sorteia uma memória no Lightbox)
    if (target.closest('#random-memory-btn')) {
      appState.openRandomMoment();
      return;
    }

    // 10. Iniciar Modo Cinema (Slideshow com música)
    if (target.closest('#start-cinema-slideshow-btn')) {
      const filtered = appState.getFilteredMoments();
      const firstId = filtered.length > 0 ? filtered[0].id : MOMENTS_DATA[0].id;
      appState.openLightbox(firstId, true);
      if (!audioService.isPlaying) {
        audioService.play();
      }
      appState.showToast('Modo Cinema iniciado');
      return;
    }

    // 10.5. Cápsula Interativa dos 5 Meses (3 Movimentos + Selo Tátil)
    if (target.closest('[data-open-retrospective]')) {
      event.preventDefault();
      openRetrospective(0);
      return;
    }

    if (target.closest('#retro-close-btn')) {
      closeRetrospective();
      return;
    }

    if (target.closest('#retro-prev-btn')) {
      stepRetrospective(-1);
      return;
    }

    if (target.closest('#retro-next-btn') || target.closest('[data-retro-next]')) {
      stepRetrospective(1);
      return;
    }

    const retroJump = target.closest('[data-retro-jump]');
    if (retroJump) {
      jumpRetrospective(Number(retroJump.getAttribute('data-retro-jump')));
      return;
    }

    // 11. Abrir foto do Hero, Mesa dos 5 Meses ou da Galeria no Lightbox
    if (target.closest('#hero-polaroid')) {
      appState.openLightbox(1, false);
      return;
    }

    const constellationCard = target.closest('.constellation-polaroid[data-moment-id]');
    if (constellationCard) {
      const id = Number(constellationCard.getAttribute('data-moment-id'));
      appState.openLightbox(id, false);
      return;
    }

    const polaroidCard = target.closest('.polaroid[data-moment-id]');
    if (polaroidCard) {
      const id = Number(polaroidCard.getAttribute('data-moment-id'));
      appState.openLightbox(id, false);
      return;
    }

    // 12. Controles internos do Lightbox Cinema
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
      if (currentId) {
        const added = appState.toggleFavorite(currentId);
        const code = String(currentId).padStart(2, '0');
        appState.showToast(
          added ? `Memória #${code} guardada nas favoritas ♡` : `Memória #${code} removida das favoritas`
        );
      }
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
      return;
    }

    // 13. Âncoras internas integradas ao Lenis (sem gravar #hash na URL para preservar reload/Enter no topo)
    const anchor = target.closest('a[href^="#"]');
    if (anchor && !anchor.hasAttribute('data-open-letter')) {
      const hash = anchor.getAttribute('href');
      if (hash && hash.length > 1) {
        if (hash === '#inicio') {
          event.preventDefault();
          scrollToTarget(0);
          return;
        }
        const dest = document.getElementById(hash.slice(1));
        if (dest) {
          event.preventDefault();
          scrollToTarget(dest);
        }
      }
    }
  });

  // Busca instantânea na galeria (sem stagger/delay artificial)
  document.addEventListener('input', (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.id === 'gallery-search-input') {
      appState.setGalleryQuery(target.value);
    }
  });

  // Teclado para acessibilidade nos cards Polaroid, Retrospectiva e navegação no Lightbox
  document.addEventListener('keydown', (event) => {
    if (isRetrospectiveOpen()) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRetrospective();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepRetrospective(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepRetrospective(-1);
      }
      return;
    }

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
      } else if (
        activeEl.matches('.polaroid[data-moment-id]') ||
        activeEl.matches('.constellation-polaroid[data-moment-id]')
      ) {
        event.preventDefault();
        const id = Number(activeEl.getAttribute('data-moment-id'));
        appState.openLightbox(id, false);
      }
    }
  });

  // Suporte a gesto de Swipe no Lightbox e na Retrospectiva em celulares
  let touchStartX = 0;
  let touchStartTime = 0;
  document.addEventListener(
    'touchstart',
    (e) => {
      const activeOverlay = Boolean(appState.getState().lightboxMomentId) || isRetrospectiveOpen();
      if (!activeOverlay || e.changedTouches.length !== 1) return;
      touchStartX = e.changedTouches[0].screenX;
      touchStartTime = Date.now();
    },
    { passive: true }
  );

  document.addEventListener(
    'touchend',
    (e) => {
      const retroActive = isRetrospectiveOpen();
      const lbActive = Boolean(appState.getState().lightboxMomentId);
      if ((!retroActive && !lbActive) || e.changedTouches.length !== 1) return;
      const deltaX = e.changedTouches[0].screenX - touchStartX;
      const elapsed = Math.max(1, Date.now() - touchStartTime);
      const velocity = Math.abs(deltaX) / elapsed;

      if (Math.abs(deltaX) > 48 || (Math.abs(deltaX) > 22 && velocity > 0.25)) {
        const dir = deltaX < 0 ? 1 : -1;
        if (retroActive) {
          stepRetrospective(dir);
        } else {
          appState.stepLightbox(dir);
        }
      }
    },
    { passive: true }
  );

  // Redesenha o SVG sempre que uma carta em acordeão (details.letter) for aberta/reaberta
  // e recalibra o ScrollTrigger quando qualquer <details> alterar a altura da página.
  document.addEventListener(
    'toggle',
    (event) => {
      const target = event.target;
      if (!(target instanceof HTMLDetailsElement)) return;

      if (target.classList.contains('letter')) {
        if (target.open) {
          requestAnimationFrame(() => {
            redrawLetterVignette(target, { immediate: true, duration: 1.65, stagger: 0.13 });
          });
        } else {
          prepareLetterVignette(target);
        }
      }

      refreshScrollTriggers();
    },
    true
  );

  window.addEventListener('hashchange', handleHashNavigation);
}
