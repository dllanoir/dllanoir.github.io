/**
 * View da Seção 04 — Galeria Curada de 57 Momentos, Trilha Sonora e Rodapé Editorial
 */

import { GALLERY_CATEGORIES, SOUNDTRACK, COUPLE } from '../../config/constants.js';
import { GALLERY_SECTION_META, MOMENTS_DATA, filterMoments } from '../../domain/moments.data.js';
import { UI_ICONS } from '../../utils/svg.js';
import { escapeHtml } from '../../utils/text.js';

export function renderGalleryCards(state) {
  const filtered = filterMoments({
    category: state.galleryCategory,
    query: state.galleryQuery,
    favorites: state.favorites
  });

  if (filtered.length === 0) {
    return `
      <div class="gallery-empty">
        <p>Nenhuma fotografia encontrada para esse filtro.</p>
        <button type="button" class="button button-outline" id="reset-gallery-filters" style="margin-top: 14px;">
          Mostrar todas as ${MOMENTS_DATA.length} memórias
        </button>
      </div>
    `;
  }

  const favSet = new Set(state.favorites);

  return filtered
    .map((moment) => {
      const isFav = favSet.has(moment.id);
      return `
        <div
          class="polaroid"
          tabindex="0"
          role="button"
          data-moment-id="${moment.id}"
          aria-label="Ampliar foto ${moment.code}: ${escapeHtml(moment.caption)}"
        >
          <div class="polaroid-img-wrap">
            <span class="polaroid-badge-num" aria-hidden="true">#${escapeHtml(moment.code)}</span>
            <button
              type="button"
              class="polaroid-fav-btn ${isFav ? 'is-favorited' : ''}"
              data-fav-id="${moment.id}"
              aria-label="${isFav ? 'Remover dos momentos favoritos' : 'Guardar nos momentos favoritos'}"
              title="${isFav ? 'Guardada com carinho' : 'Guardar nos favoritos'}"
            >
              ${isFav ? UI_ICONS.heartFilled : UI_ICONS.heartOutline}
            </button>
            <img
              src="${escapeHtml(moment.medium960)}"
              srcset="${escapeHtml(moment.thumb480)} 480w, ${escapeHtml(moment.medium960)} 960w"
              sizes="(max-width: 650px) 45vw, 320px"
              data-full="${escapeHtml(moment.fullJpg)}"
              alt="${escapeHtml(moment.alt)}"
              loading="lazy"
              decoding="async"
            >
          </div>
          <p>${escapeHtml(moment.caption)}</p>
        </div>
      `;
    })
    .join('\n');
}

export function renderGalleryFilterPills(state) {
  return GALLERY_CATEGORIES.map((cat) => {
    const count = filterMoments({
      category: cat.id,
      query: '',
      favorites: state.favorites
    }).length;
    const isActive = state.galleryCategory === cat.id;

    return `
      <button
        type="button"
        class="filter-pill ${isActive ? 'is-active' : ''}"
        data-gallery-cat="${escapeHtml(cat.id)}"
        aria-pressed="${isActive ? 'true' : 'false'}"
      >
        <span>${escapeHtml(cat.label)}</span>
        <span class="filter-count">(${count})</span>
      </button>
    `;
  }).join('\n');
}

export function renderGalleryAndFooterView(state) {
  return `
    <section class="section gallery-section" id="momentos">
      <div class="section-title reveal-item">
        <p class="eyebrow">${escapeHtml(GALLERY_SECTION_META.eyebrow)}</p>
        <h2>${GALLERY_SECTION_META.titleHtml}</h2>
        <p class="section-subtitle">${escapeHtml(GALLERY_SECTION_META.subtitle)}</p>
      </div>

      <div class="gallery-toolbar reveal-item">
        <div class="gallery-filter-pills" id="gallery-filter-pills" role="group" aria-label="Filtrar fotografias por coleção">
          ${renderGalleryFilterPills(state)}
        </div>

        <div class="gallery-secondary-bar">
          <div class="gallery-search-wrap">
            <input
              type="search"
              id="gallery-search-input"
              class="gallery-search-input"
              placeholder="Buscar uma memória (ex.: praia, cachorro, sorriso, bolo, sol)..."
              value="${escapeHtml(state.galleryQuery)}"
              aria-label="Buscar memórias na galeria"
            >
          </div>

          <div class="gallery-action-group">
            <button
              type="button"
              class="gallery-random-btn"
              id="random-memory-btn"
              aria-label="Abrir uma lembrança ao acaso no Lightbox"
            >
              ${UI_ICONS.sparkle} <span>Lembrança ao acaso</span>
            </button>

            <button type="button" class="gallery-cinema-btn" id="start-cinema-slideshow-btn">
              ${UI_ICONS.play} Modo Cinema (${MOMENTS_DATA.length})
            </button>
          </div>
        </div>
      </div>

      <div class="gallery-grid" id="gallery-grid">
        ${renderGalleryCards(state)}
      </div>

      <div class="soundtrack reveal-item" id="trilha-sonora">
        <button
          type="button"
          class="record-btn ${state.isAudioPlaying ? 'is-spinning' : ''}"
          data-toggle-audio
          aria-label="${state.isAudioPlaying ? 'Pausar nossa trilha sonora' : 'Tocar nossa trilha sonora'}"
          title="Tocar / Pausar nossa trilha sonora"
        >
          ${UI_ICONS.music}
        </button>
        <div class="soundtrack-info">
          <p class="eyebrow">${escapeHtml(SOUNDTRACK.eyebrow)}</p>
          <h3>${escapeHtml(SOUNDTRACK.title)}</h3>
          <p>${escapeHtml(SOUNDTRACK.subtitle)}</p>
        </div>
        <div class="soundtrack-actions">
          <button type="button" class="button" data-toggle-audio id="soundtrack-section-play-btn">
            ${state.isAudioPlaying ? `${UI_ICONS.pause} Pausar aqui no álbum` : `${UI_ICONS.play} Ouvir aqui no álbum`}
          </button>
          <a class="text-link" href="${escapeHtml(SOUNDTRACK.youtubeSongUrl)}" target="_blank" rel="noopener noreferrer">
            Ouvir no YouTube ↗
          </a>
          <a class="text-link" href="${escapeHtml(SOUNDTRACK.youtubePlaylistUrl)}" target="_blank" rel="noopener noreferrer">
            Abrir playlist ↗
          </a>
        </div>
      </div>
    </section>

    <div class="closing reveal-item">
      <span aria-hidden="true">${UI_ICONS.heartOutline}</span>
      <p>
        Que a vida continue acontecendo.<br>
        <em>E que a gente continue escolhendo viver juntos.</em>
      </p>
    </div>

    <footer class="site-footer">
      <a class="couple-logo" href="#inicio" aria-label="Diogo e Bethânia, voltar ao início">
        <img src="${escapeHtml(COUPLE.logoSrc)}" alt="${escapeHtml(COUPLE.logoAlt)}" width="1280" height="1280">
      </a>
      <p>
        De quem adora ver você sorrir.<br>
        <span>Feito de lembranças, para nós dois · Diogo &amp; Bethânia</span>
      </p>
      <a href="#inicio" class="text-link">Voltar ao começo ↑</a>
    </footer>
  `;
}
