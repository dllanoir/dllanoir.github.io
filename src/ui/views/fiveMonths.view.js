/**
 * View da Edição 5 Meses — "Depois da Tempestade · O Nosso Agora"
 * Ponte de diálogo entre as vozes (26.11 ↔ 07.12) + Painel Editorial Assimétrico (Bento 5 quadros).
 */

import { FIVE_MONTHS_META, getFiveMonthsActsWithMoments } from '../../domain/fiveMonths.data.js';
import { SVG_ILLUSTRATIONS, UI_ICONS } from '../../utils/svg.js';
import { escapeHtml } from '../../utils/text.js';

function renderVoiceBridge() {
  const { hers, his } = FIVE_MONTHS_META.voiceBridge;
  return `
    <div class="five-months-voice-bridge reveal-item" aria-label="Diálogo entre a carta da Bethânia de 26/11 e a carta de cinco meses">
      <a
        class="voice-bridge-card is-bethania"
        href="#${escapeHtml(hers.letterId)}"
        data-open-letter="${escapeHtml(hers.letterId)}"
      >
        <span class="voice-bridge-kicker">${escapeHtml(hers.date)}</span>
        <strong class="voice-bridge-title">${escapeHtml(hers.title)}</strong>
        <p class="voice-bridge-quote">${escapeHtml(hers.quote)}</p>
        <span class="voice-bridge-link">Ler a carta dela ↓</span>
      </a>

      <div class="voice-bridge-divider" aria-hidden="true">
        <span></span>
        <em>↔</em>
        <span></span>
      </div>

      <a
        class="voice-bridge-card is-diogo"
        href="#${escapeHtml(his.letterId)}"
        data-open-letter="${escapeHtml(his.letterId)}"
      >
        <span class="voice-bridge-kicker">${escapeHtml(his.date)}</span>
        <strong class="voice-bridge-title">${escapeHtml(his.title)}</strong>
        <p class="voice-bridge-quote">${escapeHtml(his.quote)}</p>
        <span class="voice-bridge-link">Ler a minha carta ↓</span>
      </a>
    </div>
  `;
}

export function renderFiveMonthsShowcaseView() {
  const acts = getFiveMonthsActsWithMoments();

  const cardsHtml = acts
    .map((act) => {
      const { moment } = act;
      const featureClass = act.isFeature ? 'is-feature' : '';
      const vignette = SVG_ILLUSTRATIONS[act.vignetteType] || SVG_ILLUSTRATIONS.storyRose;
      const objectPos = act.objectPosition || '50% 50%';

      return `
        <article class="bento-5m-card ${featureClass}" data-bento-act="${escapeHtml(act.id)}">
          <figure
            class="bento-5m-media constellation-polaroid"
            tabindex="0"
            role="button"
            data-moment-id="${moment.id}"
            aria-label="Ampliar foto: ${escapeHtml(moment.caption)}"
          >
            <div class="constellation-photo-mask">
              <span class="bento-5m-badge" aria-hidden="true">#${escapeHtml(moment.code)}</span>
              <img
                src="${escapeHtml(moment.medium960)}"
                srcset="${escapeHtml(moment.thumb480)} 480w, ${escapeHtml(moment.medium960)} 960w"
                sizes="${act.isFeature ? '(max-width: 919px) 92vw, 420px' : '(max-width: 650px) 92vw, 340px'}"
                style="object-position: ${escapeHtml(objectPos)};"
                alt="${escapeHtml(moment.alt)}"
                loading="lazy"
                decoding="async"
              >
            </div>
          </figure>

          <div class="bento-5m-body">
            <div class="bento-5m-top">
              <span class="bento-5m-tag">${escapeHtml(act.tag)}</span>
              <span class="bento-5m-mini-svg" aria-hidden="true">${vignette}</span>
            </div>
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
            ${UI_ICONS.sparkle} <span>${escapeHtml(FIVE_MONTHS_META.retrospectiveBtnLabel)}</span>
          </button>
        </div>
      </div>

      ${renderVoiceBridge()}

      <div class="bento-5m-grid" id="bento-5m-grid">
        ${cardsHtml}
      </div>
    </section>
  `;
}
