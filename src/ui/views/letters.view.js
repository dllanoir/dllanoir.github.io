/**
 * View da Seção 03 — Sala de Leitura das Cartas ("Palavras que ficam")
 * Suporta dois modos sincronizados:
 * 1. Modo Livro Editorial (Estante de cartas + Folha de manuscrito ativa com navegação entre capítulos)
 * 2. Modo Álbum Completo (Todas as cartas em acordeões independentes)
 */

import { LETTERS_SECTION_META, LETTERS_DATA } from '../../domain/letters.data.js';
import { MOMENTS_DATA } from '../../domain/moments.data.js';
import { SVG_ILLUSTRATIONS, UI_ICONS } from '../../utils/svg.js';
import { escapeHtml, estimateReadingTime } from '../../utils/text.js';

const MOMENTS_BY_ID = new Map(MOMENTS_DATA.map((moment) => [moment.id, moment]));

function renderLetterParagraphs(paragraphs = []) {
  return paragraphs
    .map((p) => {
      if (p.type === 'greeting') {
        return `<p class="letter-greeting">${p.html}</p>`;
      }
      if (p.type === 'highlight') {
        return `<p class="highlight">${p.html}</p>`;
      }
      return `<p>${p.html}</p>`;
    })
    .join('\n');
}

function renderLetterVignette(letter) {
  const illustration = SVG_ILLUSTRATIONS[letter.vignetteType] || SVG_ILLUSTRATIONS.storyRose;
  return `
    <div class="letter-vignette" aria-hidden="true">
      ${illustration}
      <p class="vignette-quote">${letter.vignetteQuoteHtml}</p>
    </div>
  `;
}

function renderAttachedPolaroids(letter) {
  if (!Array.isArray(letter.attachedMoments) || letter.attachedMoments.length === 0) return '';

  const cards = letter.attachedMoments
    .map((entry) => {
      const id = typeof entry === 'object' ? entry.id : entry;
      const objectPosition = typeof entry === 'object' && entry.objectPosition ? entry.objectPosition : '50% 50%';
      const moment = MOMENTS_BY_ID.get(id);
      if (!moment) return '';

      return `
        <figure
          class="polaroid letter-polaroid"
          data-moment-id="${moment.id}"
          tabindex="0"
          role="button"
          aria-label="Ampliar foto da carta: ${escapeHtml(moment.caption)}"
        >
          <div class="polaroid-img-wrap">
            <img
              src="${escapeHtml(moment.thumb480)}"
              srcset="${escapeHtml(moment.thumb480)} 480w, ${escapeHtml(moment.medium960)} 960w"
              sizes="(max-width: 650px) 44vw, 280px"
              style="object-position: ${escapeHtml(objectPosition)};"
              alt="${escapeHtml(moment.alt)}"
              loading="lazy"
              decoding="async"
            >
          </div>
          <figcaption class="letter-polaroid-caption">${escapeHtml(moment.caption)}</figcaption>
        </figure>
      `;
    })
    .filter(Boolean)
    .join('\n');

  if (!cards) return '';

  return `
    <div class="letter-polaroid-pair" aria-label="Registros anexados à carta">
      ${cards}
    </div>
  `;
}

function renderInviteBanner(letter) {
  if (!letter.inviteCard) return '';
  const inv = letter.inviteCard;
  return `
    <div class="birthday-card-invite">
      <span class="invite-badge">${escapeHtml(inv.badge)}</span>
      <h4>${escapeHtml(inv.title)}</h4>
      <p>${escapeHtml(inv.description)}</p>
      <a class="button" href="${escapeHtml(inv.ctaHref)}" data-curtain-nav="night">
        ${escapeHtml(inv.ctaLabel)} <span aria-hidden="true">↗</span>
      </a>
    </div>
  `;
}

export function renderBookReadingRoom(state) {
  const activeId = state.activeLetterId || LETTERS_DATA[0].id;
  const activeIndex = Math.max(0, LETTERS_DATA.findIndex((l) => l.id === activeId));
  const activeLetter = LETTERS_DATA[activeIndex];
  const prevLetter = activeIndex > 0 ? LETTERS_DATA[activeIndex - 1] : null;
  const nextLetter = activeIndex < LETTERS_DATA.length - 1 ? LETTERS_DATA[activeIndex + 1] : null;
  const readingTime = estimateReadingTime(activeLetter.paragraphs.map((p) => ({ text: p.html })));

  const shelfHtml = LETTERS_DATA.map((letter) => {
    const isActive = letter.id === activeLetter.id;
    return `
      <button
        type="button"
        class="shelf-card ${isActive ? 'is-active' : ''} ${letter.isBethania ? 'is-bethania' : ''}"
        data-select-letter="${escapeHtml(letter.id)}"
        aria-pressed="${isActive ? 'true' : 'false'}"
      >
        <span class="shelf-index" aria-hidden="true">${escapeHtml(letter.indexLabel)}</span>
        <span>
          <span class="shelf-meta">${escapeHtml(letter.dateLabel)}</span>
          <span class="shelf-title">${escapeHtml(letter.title)}</span>
          <span class="shelf-author">${escapeHtml(letter.author)} · ${escapeHtml(letter.recipient)}</span>
        </span>
      </button>
    `;
  }).join('\n');

  return `
    <div class="reading-room-grid" id="reading-room-book">
      <aside class="letters-shelf" aria-label="Índice das ${LETTERS_DATA.length} cartas">
        ${shelfHtml}
      </aside>

      <article
        class="manuscript-sheet ${activeLetter.isBethania ? 'is-bethania' : ''}"
        id="active-manuscript-sheet"
        data-letter-id="${escapeHtml(activeLetter.id)}"
        aria-live="polite"
      >
        <div class="manuscript-top-meta">
          <span class="manuscript-badge">${escapeHtml(activeLetter.dateLabel)} · ${escapeHtml(activeLetter.badge)}</span>
          <div class="manuscript-reading-info">
            <span class="reading-estimate">${UI_ICONS.clock} ${escapeHtml(readingTime)}</span>
            <button
              type="button"
              class="icon-pill-btn ${state.isAudioPlaying ? 'is-playing' : ''}"
              data-toggle-audio
            >
              ${UI_ICONS.music} <span>${state.isAudioPlaying ? 'Pausar música' : 'Ler com nossa música'}</span>
            </button>
          </div>
        </div>

        <header class="manuscript-header">
          <h3>${escapeHtml(activeLetter.title)}</h3>
          <p class="manuscript-subtitle">${escapeHtml(activeLetter.subtitle)}</p>
        </header>

        ${renderLetterVignette(activeLetter)}

        <div class="story-content">
          ${renderLetterParagraphs(activeLetter.paragraphs)}
          ${renderAttachedPolaroids(activeLetter)}
          <p class="letter-signature">${escapeHtml(activeLetter.author)}</p>
          ${renderInviteBanner(activeLetter)}
        </div>

        <nav class="manuscript-footer-nav" aria-label="Navegação entre cartas">
          ${
            prevLetter
              ? `
                <button type="button" class="letter-step-btn prev" data-select-letter="${escapeHtml(prevLetter.id)}">
                  <small>← Capítulo mais recente</small>
                  <strong>${escapeHtml(prevLetter.title)}</strong>
                </button>
              `
              : '<span></span>'
          }
          ${
            nextLetter
              ? `
                <button type="button" class="letter-step-btn next" data-select-letter="${escapeHtml(nextLetter.id)}">
                  <small>Capítulo anterior →</small>
                  <strong>${escapeHtml(nextLetter.title)}</strong>
                </button>
              `
              : '<span></span>'
          }
        </nav>
      </article>
    </div>
  `;
}

export function renderAccordionLettersList(state) {
  const activeId = state.activeLetterId;

  return `
    <div class="letters-accordion-list" id="reading-room-accordion">
      ${LETTERS_DATA.map((letter) => {
        const isOpen = letter.id === activeId;
        const classes = [
          'letter',
          letter.isLatest ? 'latest' : '',
          letter.isBethania ? 'bethania-letter' : ''
        ]
          .filter(Boolean)
          .join(' ');

        return `
          <details class="${classes}" id="${escapeHtml(letter.id)}" ${isOpen ? 'open' : ''}>
            <summary>
              <span class="letter-index" aria-hidden="true">${escapeHtml(letter.indexLabel)}</span>
              <span>
                <span class="eyebrow">${escapeHtml(letter.dateLabel)} · ${escapeHtml(letter.badge)}</span>
                <span class="letter-name">${escapeHtml(letter.title)}</span>
                <span class="letter-subtitle">${escapeHtml(letter.subtitle)}</span>
              </span>
              <span class="letter-action">Ler a carta <span aria-hidden="true">+</span></span>
            </summary>
            <article class="letter-body">
              <div class="story-content">
                ${renderLetterVignette(letter)}
                ${renderLetterParagraphs(letter.paragraphs)}
                ${renderAttachedPolaroids(letter)}
                <p class="letter-signature">${escapeHtml(letter.author)}</p>
                ${renderInviteBanner(letter)}
              </div>
            </article>
          </details>
        `;
      }).join('\n')}
    </div>
  `;
}

export function renderLettersSectionView(state) {
  const isBookMode = state.letterViewMode !== 'accordion';

  return `
    <section class="section letters-section" id="cartas" aria-labelledby="letters-title">
      <div class="section-title reveal-item">
        <p class="eyebrow">${escapeHtml(LETTERS_SECTION_META.eyebrow)}</p>
        <h2 id="letters-title">${LETTERS_SECTION_META.titleHtml}</h2>
        <p class="section-subtitle">${escapeHtml(LETTERS_SECTION_META.subtitle)}</p>
      </div>

      <div class="reading-room-toolbar">
        <div class="reading-mode-switch" role="group" aria-label="Modo de visualização das cartas">
          <button
            type="button"
            class="mode-btn ${isBookMode ? 'is-active' : ''}"
            data-letter-mode="book"
            aria-pressed="${isBookMode ? 'true' : 'false'}"
          >
            ${UI_ICONS.book}
            <span>Sala de Leitura (Livro)</span>
          </button>
          <button
            type="button"
            class="mode-btn ${!isBookMode ? 'is-active' : ''}"
            data-letter-mode="accordion"
            aria-pressed="${!isBookMode ? 'true' : 'false'}"
          >
            ${UI_ICONS.album}
            <span>Álbum Completo (Todas as ${LETTERS_DATA.length})</span>
          </button>
        </div>
      </div>

      <div id="letters-dynamic-container">
        ${isBookMode ? renderBookReadingRoom(state) : renderAccordionLettersList(state)}
      </div>
    </section>
  `;
}
