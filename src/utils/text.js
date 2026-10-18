/**
 * Utilitários Puros de Texto e Sanitização HTML
 */

const HTML_ENTITIES = Object.freeze({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
});

/**
 * Escapa caracteres especiais HTML para prevenção contra XSS.
 * @param {string} value
 * @returns {string}
 */
export function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[&<>"']/g, (char) => HTML_ENTITIES[char]);
}

/**
 * Normaliza texto para buscas sem acentos e case-insensitive.
 * @param {string} text
 * @returns {string}
 */
export function normalizeSearchText(text) {
  if (!text) return '';
  return String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Calcula o tempo estimado de leitura (em minutos) para uma lista de parágrafos.
 * @param {Array<{text: string}>} paragraphs
 * @returns {string}
 */
export function estimateReadingTime(paragraphs = []) {
  const totalWords = paragraphs.reduce((acc, item) => {
    const clean = String(item.text || '').replace(/<[^>]*>/g, ' ');
    const words = clean.trim().split(/\s+/).filter(Boolean).length;
    return acc + words;
  }, 0);

  const minutes = Math.max(1, Math.ceil(totalWords / 185));
  return `${minutes} min de leitura`;
}
