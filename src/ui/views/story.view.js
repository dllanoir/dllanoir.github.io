/**
 * View da Seção 01 — O Começo ("Tudo começou com uma rosa branca")
 */

import { STORY_DATA } from '../../domain/story.data.js';
import { SVG_ILLUSTRATIONS } from '../../utils/svg.js';
import { escapeHtml } from '../../utils/text.js';

export function renderStoryView() {
  const paragraphsHtml = STORY_DATA.paragraphs
    .map((p) =>
      p.type === 'highlight'
        ? `<p class="highlight">${p.html}</p>`
        : `<p>${p.html}</p>`
    )
    .join('\n');

  return `
    <section class="section story-section" id="historia">
      <div class="section-heading story-sticky-col reveal-item">
        <p class="eyebrow">${escapeHtml(STORY_DATA.eyebrow)}</p>
        <h2>${STORY_DATA.titleHtml}</h2>
        <p class="section-subtitle">${STORY_DATA.subtitleHtml}</p>
        <div class="flower-art" aria-hidden="true">
          ${SVG_ILLUSTRATIONS.storyRose}
        </div>
      </div>

      <div class="story-content reveal-item">
        ${paragraphsHtml}
      </div>
    </section>
  `;
}
