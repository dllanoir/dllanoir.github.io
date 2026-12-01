/**
 * View da Seção 02 — Linha do Tempo ("O caminho até nós")
 */

import { TIMELINE_SECTION_META, TIMELINE_ITEMS } from '../../domain/timeline.data.js';
import { TIMELINE_ICONS } from '../../utils/svg.js';
import { escapeHtml } from '../../utils/text.js';

export function renderTimelineView() {
  const itemsHtml = TIMELINE_ITEMS.map((item) => {
    const iconSvg = TIMELINE_ICONS[item.icon] || TIMELINE_ICONS.heart;
    const inlineDrawerHtml =
      item.inlineExcerpt && item.inlineExcerpt.length
        ? `
          <details class="memory-letter">
            <summary>Ler a carta deste marco <span aria-hidden="true">↓</span></summary>
            <div class="full-text">
              ${item.inlineExcerpt.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
            </div>
          </details>
        `
        : '';

    const actionsHtml =
      item.actions && item.actions.length
        ? `
          <div class="postcard-actions">
            ${item.actions
              .map((act) => {
                if (act.type === 'letter') {
                  return `<a class="text-link" href="${escapeHtml(act.href)}" data-open-letter="${escapeHtml(act.letterId)}">${escapeHtml(act.label)}</a>`;
                }
                if (act.type === 'external-route') {
                  return `<a class="text-link" href="${escapeHtml(act.href)}" data-curtain-nav="night">${escapeHtml(act.label)}</a>`;
                }
                if (act.type === 'retrospective') {
                  return `<button type="button" class="text-link text-link-btn" data-open-retrospective>${escapeHtml(act.label)}</button>`;
                }
                return `<a class="text-link" href="${escapeHtml(act.href)}">${escapeHtml(act.label)}</a>`;
              })
              .join('')}
          </div>
        `
        : '';

    const cardModifiers = [
      'postcard',
      item.isSpecial ? 'is-special' : '',
      item.isLatest ? 'is-latest' : ''
    ]
      .filter(Boolean)
      .join(' ');

    return `
      <div class="timeline-item reveal-item" id="${escapeHtml(item.id)}">
        <div class="timeline-dot" aria-hidden="true">${iconSvg}</div>
        <article class="${cardModifiers}">
          <div class="postcard-header">
            <span class="timeline-date">${escapeHtml(item.date)}</span>
            ${item.tag ? `<span class="timeline-tag">${escapeHtml(item.tag)}</span>` : ''}
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
          ${inlineDrawerHtml}
          ${actionsHtml}
        </article>
      </div>
    `;
  }).join('\n');

  return `
    <section class="section timeline-section" id="caminho">
      <div class="section-title reveal-item">
        <p class="eyebrow">${escapeHtml(TIMELINE_SECTION_META.eyebrow)}</p>
        <h2>${TIMELINE_SECTION_META.titleHtml}</h2>
        <p class="section-subtitle">${escapeHtml(TIMELINE_SECTION_META.subtitle)}</p>
      </div>

      <div class="timeline" id="timeline-track">
        <div class="timeline-progress-line" id="timeline-progress-line" aria-hidden="true"></div>
        ${itemsHtml}
      </div>
    </section>
  `;
}
