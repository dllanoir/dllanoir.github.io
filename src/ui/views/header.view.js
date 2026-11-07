/**
 * View do Cabeçalho Editorial Fixo
 */

import { COUPLE } from '../../config/constants.js';
import { LETTERS_DATA } from '../../domain/letters.data.js';
import { MOMENTS_DATA } from '../../domain/moments.data.js';
import { UI_ICONS } from '../../utils/svg.js';
import { escapeHtml } from '../../utils/text.js';

export function renderHeaderView(state) {
  const isNight = state.theme === 'night';
  const isPlaying = state.isAudioPlaying;

  return `
    <header class="site-header" id="site-header">
      <div class="header-inner">
        <div class="header-top-row">
          <div class="brand-lockup">
            <a class="couple-logo" href="#inicio" aria-label="Diogo e Bethânia, voltar ao início">
              <img src="${escapeHtml(COUPLE.logoSrc)}" alt="${escapeHtml(COUPLE.logoAlt)}" width="1280" height="1280">
            </a>
            <span class="brand-caption">NOSSO<br>PEQUENO<br>UNIVERSO</span>
          </div>

          <div class="header-actions">
            <button
              type="button"
              class="icon-pill-btn ${isPlaying ? 'is-playing' : ''}"
              id="header-audio-btn"
              aria-pressed="${isPlaying ? 'true' : 'false'}"
              aria-label="${isPlaying ? 'Pausar nossa trilha sonora' : 'Tocar nossa trilha sonora'}"
            >
              <span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
              <span id="header-audio-label">${isPlaying ? 'Tocando' : 'Trilha'}</span>
            </button>

            <button
              type="button"
              class="icon-pill-btn"
              id="theme-toggle-btn"
              aria-label="Alternar atmosfera visual entre Papel Algodão e Noite"
              title="Alternar entre modo Papel Algodão e Noite & Luz de Velas"
            >
              <span aria-hidden="true" id="theme-toggle-icon">${isNight ? UI_ICONS.sun : UI_ICONS.moon}</span>
              <span id="theme-toggle-label">${isNight ? 'Papel' : 'Noite'}</span>
            </button>
          </div>
        </div>

        <nav class="main-nav" aria-label="Navegação principal">
          <a href="#destaque" data-section="destaque">O capítulo</a>
          <a href="#historia" data-section="historia">A história</a>
          <a href="#caminho" data-section="caminho">O caminho</a>
          <a href="#cartas" data-section="cartas">As cartas (${LETTERS_DATA.length})</a>
          <a href="#momentos" data-section="momentos">Os momentos (${MOMENTS_DATA.length})</a>
        </nav>
      </div>
      <div class="header-progress-bar" id="reading-progress-bar" aria-hidden="true"></div>
    </header>
  `;
}
