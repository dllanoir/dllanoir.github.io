/**
 * View de Destaques Comemorativos Dinâmicos (#destaque):
 * 1. Capítulo Mais Recente (selecionado automaticamente de CHAPTER_SPOTLIGHTS)
 * 2. Capítulo Especial 04.10 — Experiência Cinematográfica (/birthday/)
 */

import { getFeaturedSpotlights } from '../../domain/story.data.js';
import { SVG_ILLUSTRATIONS } from '../../utils/svg.js';
import { escapeHtml } from '../../utils/text.js';

function renderChapterSpotlightCard(chapter) {
  if (!chapter) return '';
  const illustration = SVG_ILLUSTRATIONS[chapter.illustrationType] || SVG_ILLUSTRATIONS.roadPartnership;

  return `
    <article class="spotlight-banner reveal-item" id="${escapeHtml(chapter.id)}">
      <div class="spotlight-number" aria-hidden="true">
        ${escapeHtml(chapter.number)}
        <span>${escapeHtml(chapter.numberLabel)}</span>
      </div>
      <div class="spotlight-copy">
        <p class="eyebrow">${escapeHtml(chapter.eyebrow)}</p>
        <h2>${chapter.titleHtml}</h2>
        <p>${escapeHtml(chapter.description)}</p>
        <div class="spotlight-actions">
          <a
            class="spotlight-btn"
            href="${escapeHtml(chapter.ctaHref)}"
            data-open-letter="${escapeHtml(chapter.letterId)}"
          >
            ${escapeHtml(chapter.ctaLabel)} <span aria-hidden="true">↓</span>
          </a>
          ${
            chapter.retrospectiveLabel
              ? `
                <button
                  type="button"
                  class="text-link spotlight-retro-trigger"
                  data-open-retrospective
                >
                  ${escapeHtml(chapter.retrospectiveLabel)} <span aria-hidden="true">▸</span>
                </button>
              `
              : ''
          }
        </div>
      </div>
      <div class="spotlight-art" aria-hidden="true">
        ${illustration}
        <p>${chapter.artCaptionHtml}</p>
      </div>
    </article>
  `;
}

function renderSpecialExperienceCard(special) {
  if (!special) return '';
  const illustration = SVG_ILLUSTRATIONS[special.illustrationType] || SVG_ILLUSTRATIONS.symbolStack;

  return `
    <article class="spotlight-banner is-birthday reveal-item" id="${escapeHtml(special.id)}">
      <div class="spotlight-number" aria-hidden="true">
        ${escapeHtml(special.number)}
        <span>${escapeHtml(special.numberLabel)}</span>
      </div>
      <div class="spotlight-copy">
        <p class="eyebrow">${escapeHtml(special.eyebrow)}</p>
        <h2>${special.titleHtml}</h2>
        <p>${escapeHtml(special.description)}</p>
        <div class="spotlight-actions">
          <a
            class="spotlight-btn"
            href="${escapeHtml(special.ctaHref)}"
            data-curtain-nav="night"
          >
            ${escapeHtml(special.ctaLabel)} <span aria-hidden="true">↗</span>
          </a>
          ${
            special.secondaryHref
              ? `
                <a
                  class="text-link"
                  href="${escapeHtml(special.secondaryHref)}"
                  data-open-letter="${escapeHtml(special.secondaryLetterId)}"
                >
                  ${escapeHtml(special.secondaryLabel)} <span aria-hidden="true">↓</span>
                </a>
              `
              : ''
          }
        </div>
      </div>
      <div class="spotlight-art" aria-hidden="true">
        ${illustration}
        <p>${special.artCaptionHtml}</p>
      </div>
    </article>
  `;
}

export function renderMilestonesView() {
  const { latest, special } = getFeaturedSpotlights();

  return `
    <section class="milestones-section" id="destaque" aria-label="Capítulos em destaque">
      <div class="milestones-container">
        ${renderChapterSpotlightCard(latest)}
        ${renderSpecialExperienceCard(special)}
      </div>
    </section>
  `;
}
