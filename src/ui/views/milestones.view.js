/**
 * View de Destaque Comemorativo:
 * Quatro Meses de Nós (07.11.2026 - Capítulo Mais Recente)
 */

import { MILESTONES_SPOTLIGHT } from '../../domain/story.data.js';
import { SVG_ILLUSTRATIONS } from '../../utils/svg.js';
import { escapeHtml } from '../../utils/text.js';

export function renderMilestonesView() {
  const { fourMonths } = MILESTONES_SPOTLIGHT;

  return `
    <section class="milestones-section" id="destaque" aria-label="Capítulo em destaque">
      <div class="milestones-container">
        <!-- Capítulo mais recente: 04 Meses -->
        <article class="spotlight-banner reveal-item">
          <div class="spotlight-number" aria-hidden="true">
            ${escapeHtml(fourMonths.number)}
            <span>${escapeHtml(fourMonths.numberLabel)}</span>
          </div>
          <div class="spotlight-copy">
            <p class="eyebrow">${escapeHtml(fourMonths.eyebrow)}</p>
            <h2>${fourMonths.titleHtml}</h2>
            <p>${escapeHtml(fourMonths.description)}</p>
            <div class="spotlight-actions">
              <a
                class="spotlight-btn"
                href="${escapeHtml(fourMonths.ctaHref)}"
                data-open-letter="${escapeHtml(fourMonths.letterId)}"
              >
                ${escapeHtml(fourMonths.ctaLabel)} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div class="spotlight-art" aria-hidden="true">
            ${SVG_ILLUSTRATIONS.roadPartnership}
            <p>${fourMonths.artCaptionHtml}</p>
          </div>
        </article>
      </div>
    </section>
  `;
}
