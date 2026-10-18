/**
 * View de Destaques Comemorativos:
 * 1. Três Meses de Nós (07.10.2026 — Capítulo Mais Recente)
 * 2. Especial de Aniversário da Bethânia (04.10.2026 — Experiência Interativa)
 */

import { MILESTONES_SPOTLIGHT } from '../../domain/story.data.js';
import { SVG_ILLUSTRATIONS } from '../../utils/svg.js';
import { escapeHtml } from '../../utils/text.js';

export function renderMilestonesView() {
  const { threeMonths, birthday } = MILESTONES_SPOTLIGHT;

  return `
    <section class="milestones-section" id="aniversario" aria-label="Capítulos em destaque">
      <div class="milestones-container">
        <!-- Capítulo mais recente: 03 Meses -->
        <article class="spotlight-banner reveal-item">
          <div class="spotlight-number" aria-hidden="true">
            ${escapeHtml(threeMonths.number)}
            <span>${escapeHtml(threeMonths.numberLabel)}</span>
          </div>
          <div class="spotlight-copy">
            <p class="eyebrow">${escapeHtml(threeMonths.eyebrow)}</p>
            <h2>${threeMonths.titleHtml}</h2>
            <p>${escapeHtml(threeMonths.description)}</p>
            <div class="spotlight-actions">
              <a
                class="spotlight-btn"
                href="${escapeHtml(threeMonths.ctaHref)}"
                data-open-letter="${escapeHtml(threeMonths.letterId)}"
              >
                ${escapeHtml(threeMonths.ctaLabel)} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div class="spotlight-art" aria-hidden="true">
            ${SVG_ILLUSTRATIONS.sunsetLagoa}
            <p>${threeMonths.artCaptionHtml}</p>
          </div>
        </article>

        <!-- Especial de Aniversário: 04.10 -->
        <article class="spotlight-banner is-birthday reveal-item">
          <div class="spotlight-number" aria-hidden="true">
            ${escapeHtml(birthday.number)}
            <span>${escapeHtml(birthday.numberLabel)}</span>
          </div>
          <div class="spotlight-copy">
            <p class="eyebrow">${escapeHtml(birthday.eyebrow)}</p>
            <h2>${birthday.titleHtml}</h2>
            <p>${escapeHtml(birthday.description)}</p>
            <div class="spotlight-actions">
              <a class="spotlight-btn" href="${escapeHtml(birthday.experienceHref)}">
                ${escapeHtml(birthday.experienceLabel)} <span aria-hidden="true">↗</span>
              </a>
              <a
                class="text-link"
                href="${escapeHtml(birthday.letterHref)}"
                data-open-letter="${escapeHtml(birthday.letterId)}"
              >
                ${escapeHtml(birthday.letterLabel)} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div class="spotlight-art" aria-hidden="true">
            ${SVG_ILLUSTRATIONS.symbolStack}
            <p>${birthday.artCaptionHtml}</p>
          </div>
        </article>
      </div>
    </section>
  `;
}
