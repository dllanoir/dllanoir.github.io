/**
 * View do Hero e Cápsula do Tempo Ao Vivo
 */

import { HERO_DATA } from '../../domain/story.data.js';
import { calculateRelationshipMetrics } from '../../utils/date.js';
import { escapeHtml } from '../../utils/text.js';

function renderMonthversaryPillContent(metrics) {
  if (metrics.isMonthversaryToday) {
    const label = metrics.totalMonths === 1 ? 'mês' : 'meses';
    return `<strong id="pill-next-month">Hoje!</strong> ${metrics.totalMonths} ${label} de nós`;
  }
  const daysText = metrics.nextMonthversaryDays === 0 ? 'Hoje!' : `Faltam ${metrics.nextMonthversaryDays}d`;
  return `<strong id="pill-next-month">${daysText}</strong> para ${metrics.nextMonthversaryNumber} meses`;
}

export function renderHeroView() {
  const metrics = calculateRelationshipMetrics();
  const secondaryCtaHtml = HERO_DATA.secondaryCta
    ? `
          <a class="button button-outline" href="${escapeHtml(HERO_DATA.secondaryCta.href)}">
            ${escapeHtml(HERO_DATA.secondaryCta.label)} <span aria-hidden="true">↗</span>
          </a>`
    : '';

  return `
    <section class="hero" id="inicio">
      <div class="hero-copy reveal-item is-visible">
        <p class="eyebrow">${escapeHtml(HERO_DATA.eyebrow)}</p>
        <h1>${HERO_DATA.titleHtml}</h1>
        <p class="hero-description">${HERO_DATA.descriptionHtml}</p>

        <div class="hero-actions">
          <a class="button" href="${escapeHtml(HERO_DATA.primaryCta.href)}" data-open-letter="${escapeHtml(HERO_DATA.primaryCta.letterId)}">
            ${escapeHtml(HERO_DATA.primaryCta.label)} <span aria-hidden="true">↓</span>
          </a>${secondaryCtaHtml}
        </div>

        <div class="time-capsule-card" aria-label="Cápsula do tempo do casal">
          <p class="together-live">
            <span class="together-heart" aria-hidden="true">♡</span>
            <span id="together-value">${escapeHtml(metrics.formattedSummary)}</span>
          </p>
          <span class="together-note">${escapeHtml(HERO_DATA.togetherNote)}</span>

          <div class="capsule-pills" id="capsule-pills">
            <span class="capsule-pill">
              <strong id="pill-days-together">${metrics.totalDaysTogether}</strong> dias de namoro
            </span>
            <span class="capsule-pill">
              <strong id="pill-days-rose">${metrics.totalDaysSinceRose}</strong> dias desde a rosa branca
            </span>
            <span class="capsule-pill" id="pill-next-month-wrap">
              ${renderMonthversaryPillContent(metrics)}
            </span>
          </div>
        </div>
      </div>

      <div class="hero-photo-wrap reveal-item is-visible">
        <figure
          class="hero-photo"
          id="hero-polaroid"
          tabindex="0"
          role="button"
          aria-label="Ampliar fotografia principal: ${escapeHtml(HERO_DATA.heroPhoto.alt)}"
        >
          <img
            src="${escapeHtml(HERO_DATA.heroPhoto.src960)}"
            srcset="${escapeHtml(HERO_DATA.heroPhoto.src480)} 480w, ${escapeHtml(HERO_DATA.heroPhoto.src960)} 960w"
            sizes="(max-width: 650px) 82vw, 440px"
            data-full="${escapeHtml(HERO_DATA.heroPhoto.fullJpg)}"
            alt="${escapeHtml(HERO_DATA.heroPhoto.alt)}"
            fetchpriority="high"
          >
          <figcaption>${escapeHtml(HERO_DATA.heroPhoto.caption)}</figcaption>
        </figure>
      </div>

      <span class="hero-bottom" aria-hidden="true">
        <span>${escapeHtml(HERO_DATA.scrollCue)}</span>
        <span>↓</span>
      </span>
    </section>
  `;
}

export function updateHeroLiveTimer() {
  const metrics = calculateRelationshipMetrics();
  const stamp = document.getElementById('together-value');
  if (stamp) {
    stamp.textContent = metrics.formattedSummary;
  }
  const pillTogether = document.getElementById('pill-days-together');
  if (pillTogether) {
    pillTogether.textContent = String(metrics.totalDaysTogether);
  }
  const pillRose = document.getElementById('pill-days-rose');
  if (pillRose) {
    pillRose.textContent = String(metrics.totalDaysSinceRose);
  }
  const pillWrap = document.getElementById('pill-next-month-wrap');
  if (pillWrap) {
    pillWrap.innerHTML = renderMonthversaryPillContent(metrics);
  }
}
