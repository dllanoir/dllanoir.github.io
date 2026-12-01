/**
 * View da Edição 5 Meses — Mesa de Revelação Fotográfica ("Cinco Constelações")
 * 5 fotografias reais do acervo reveladas via clip-path + parallax e ligadas por fio dourado SVG.
 */

import { FIVE_MONTHS_META, getFiveMonthsActsWithMoments } from '../../domain/fiveMonths.data.js';
import { SVG_ILLUSTRATIONS, UI_ICONS } from '../../utils/svg.js';
import { escapeHtml } from '../../utils/text.js';

export function renderFiveMonthsShowcaseView() {
  const acts = getFiveMonthsActsWithMoments();

  const itemsHtml = acts
    .map((act, index) => {
      const { moment } = act;
      const sideClass = index % 2 === 1 ? 'is-reversed' : '';
      const vignette = SVG_ILLUSTRATIONS[act.vignetteType] || SVG_ILLUSTRATIONS.storyRose;

      return `
        <article class="constellation-item ${sideClass}" data-constellation-act="${escapeHtml(act.id)}">
          <div class="constellation-media">
            <figure
              class="constellation-polaroid"
              tabindex="0"
              role="button"
              data-moment-id="${moment.id}"
              aria-label="Ampliar foto do mês ${act.monthNumber}: ${escapeHtml(moment.caption)}"
            >
              <div class="constellation-photo-mask">
                <span class="constellation-photo-code" aria-hidden="true">${escapeHtml(act.monthNumber)} / 05</span>
                <img
                  src="${escapeHtml(moment.medium960)}"
                  srcset="${escapeHtml(moment.thumb480)} 480w, ${escapeHtml(moment.medium960)} 960w"
                  sizes="(max-width: 780px) 84vw, 380px"
                  alt="${escapeHtml(moment.alt)}"
                  loading="lazy"
                  decoding="async"
                >
              </div>
              <figcaption>${escapeHtml(moment.caption)}</figcaption>
            </figure>
          </div>

          <div class="constellation-axis" aria-hidden="true">
            <span class="constellation-star-node">
              <span>${escapeHtml(act.monthNumber)}</span>
            </span>
          </div>

          <div class="constellation-note reveal-item">
            <div class="constellation-mini-svg" aria-hidden="true">
              ${vignette}
            </div>
            <span class="constellation-date">${escapeHtml(act.dateLabel)}</span>
            <h3>${escapeHtml(act.chapterTitle)}</h3>
            <p>${escapeHtml(act.poeticLine)}</p>
          </div>
        </article>
      `;
    })
    .join('\n');

  return `
    <section
      class="section five-months-section"
      id="cinco-meses-galeria"
      aria-labelledby="five-months-title"
    >
      <div class="section-title reveal-item">
        <p class="eyebrow">${escapeHtml(FIVE_MONTHS_META.eyebrow)}</p>
        <h2 id="five-months-title">${FIVE_MONTHS_META.titleHtml}</h2>
        <p class="section-subtitle">${escapeHtml(FIVE_MONTHS_META.subtitle)}</p>

        <div class="five-months-cta-row">
          <button
            type="button"
            class="button five-months-retro-btn"
            id="open-five-months-retrospective-btn"
            data-open-retrospective
          >
            ${UI_ICONS.play} <span>${escapeHtml(FIVE_MONTHS_META.retrospectiveBtnLabel)}</span>
          </button>
        </div>
      </div>

      <div class="constellation-stage" id="constellation-stage">
        <div class="constellation-rail" aria-hidden="true">
          <div class="constellation-rail-fill" id="constellation-rail-fill"></div>
        </div>
        ${itemsHtml}
      </div>
    </section>
  `;
}
