/**
 * Suíte Automatizada de Verificação de Integridade, Domínio e Assets
 * Executa validações rigorosas sobre os dados, funções puras e arquivos de mídia.
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { COUPLE, KEY_DATES, GALLERY_CATEGORIES } from '../src/config/constants.js';
import { STORY_DATA, MILESTONES_SPOTLIGHT } from '../src/domain/story.data.js';
import { TIMELINE_ITEMS } from '../src/domain/timeline.data.js';
import { LETTERS_DATA } from '../src/domain/letters.data.js';
import { MOMENTS_DATA, filterMoments } from '../src/domain/moments.data.js';
import { calculateRelationshipMetrics } from '../src/utils/date.js';
import { escapeHtml, normalizeSearchText, estimateReadingTime } from '../src/utils/text.js';
import { SVG_ILLUSTRATIONS, TIMELINE_ICONS } from '../src/utils/svg.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_ASSETS_DIR = path.join(ROOT_DIR, 'public', 'assets');

let passed = 0;

function check(name, fn) {
  try {
    fn();
    passed += 1;
    console.log(`  ✓ ${name}`);
  } catch (err) {
    console.error(`  ✗ FALHA: ${name}`);
    console.error(err);
    process.exit(1);
  }
}

console.log('\n=== Verificando Integridade — Diogo & Bethânia (v2.0) ===\n');

check('1. Constantes do casal e datas fundamentais estão íntegras', () => {
  assert.equal(COUPLE.diogo, 'Diogo Leonardo');
  assert.equal(COUPLE.bethania, 'Bethânia Melquiades');
  assert.equal(KEY_DATES.relationshipStart.year, 2026);
  assert.equal(KEY_DATES.relationshipStart.month, 7);
  assert.equal(KEY_DATES.relationshipStart.day, 7);
  assert.equal(GALLERY_CATEGORIES.length, 6);
});

check('2. Seção 01 (A História) e Destaque de 4 Meses estão completos', () => {
  assert.equal(STORY_DATA.paragraphs.length, 8);
  assert.ok(STORY_DATA.paragraphs.some((p) => p.type === 'highlight'));
  assert.equal(MILESTONES_SPOTLIGHT.fourMonths.number, '04');
  assert.equal(MILESTONES_SPOTLIGHT.birthday, undefined);
});

check('3. Linha do Tempo possui exatamente os 11 marcos cronológicos (12/06 a 07/11)', () => {
  assert.equal(TIMELINE_ITEMS.length, 11);
  assert.equal(TIMELINE_ITEMS[0].date, '12 / 06 / 2026');
  assert.equal(TIMELINE_ITEMS[10].date, '07 / 11 / 2026');
  TIMELINE_ITEMS.forEach((item) => {
    assert.ok(TIMELINE_ICONS[item.icon], `Ícone ausente para ${item.icon}`);
  });
});

check('4. Acervo de Cartas possui todas as 8 cartas completas e sem parágrafos vazios', () => {
  assert.equal(LETTERS_DATA.length, 8);
  const expectedIds = [
    'quatro-meses',
    'tres-meses',
    'carta-aniversario',
    'dois-meses',
    'carta-bethania',
    'um-mes',
    'carta-aliancas',
    'carta-solitario'
  ];
  assert.deepEqual(
    LETTERS_DATA.map((l) => l.id),
    expectedIds
  );

  LETTERS_DATA.forEach((letter) => {
    assert.ok(letter.paragraphs.length >= 3, `Carta ${letter.id} tem poucos parágrafos`);
    assert.ok(SVG_ILLUSTRATIONS[letter.vignetteType], `Vinheta ausente: ${letter.vignetteType}`);
  });
});

check('5. Galeria possui todas as 33 fotografias e todos os arquivos existem em public/assets/', () => {
  assert.equal(MOMENTS_DATA.length, 33);
  assert.ok(fs.existsSync(path.join(PUBLIC_ASSETS_DIR, 'logo-diogo-bethania.png')));
  assert.ok(fs.existsSync(path.join(PUBLIC_ASSETS_DIR, 'trilha.mp3')));

  MOMENTS_DATA.forEach((moment) => {
    const p480 = path.join(ROOT_DIR, 'public', moment.thumb480);
    const p960 = path.join(ROOT_DIR, 'public', moment.medium960);
    const pJpg = path.join(ROOT_DIR, 'public', moment.fullJpg);
    assert.ok(fs.existsSync(p480), `Arquivo ausente: ${p480}`);
    assert.ok(fs.existsSync(p960), `Arquivo ausente: ${p960}`);
    assert.ok(fs.existsSync(pJpg), `Arquivo ausente: ${pJpg}`);
    assert.ok(moment.caption.length > 5);
    assert.ok(moment.alt.length > 10);
  });
});

check('6. Cálculo puro de tempo juntos (America/Sao_Paulo) funciona com precisão', () => {
  // Simula 15/10/2026 às 14:30:00-03:00 (3 meses e 8 dias após 07/07/2026)
  const simDate = new Date('2026-10-15T14:30:00-03:00');
  const metrics = calculateRelationshipMetrics(simDate);
  assert.equal(metrics.isStarted, true);
  assert.equal(metrics.months, 3);
  assert.equal(metrics.days, 8);
  assert.equal(metrics.totalDaysTogether, 100);
  assert.ok(metrics.formattedSummary.includes('3 meses, 8 dias'));
});

check('7. Filtros da galeria, sanitização XSS e estimativa de leitura funcionam', () => {
  assert.equal(filterMoments({ category: 'all' }).length, 33);
  assert.equal(filterMoments({ category: 'favoritos', favorites: [1, 2, 3] }).length, 3);
  const searchResult = filterMoments({ category: 'all', query: 'praia' });
  assert.ok(searchResult.some((m) => m.id === 8));
  assert.equal(escapeHtml('<script>"oi"&</script>'), '&lt;script&gt;&quot;oi&quot;&amp;&lt;/script&gt;');
  assert.equal(normalizeSearchText('Bethânia & Coração'), 'bethania & coracao');
  assert.ok(estimateReadingTime([{ text: 'palavra '.repeat(400) }]).includes('min de leitura'));
});

import { appState } from '../src/ui/state.js';
import { renderHeaderView } from '../src/ui/views/header.view.js';
import { renderHeroView } from '../src/ui/views/hero.view.js';
import { renderMilestonesView } from '../src/ui/views/milestones.view.js';
import { renderStoryView } from '../src/ui/views/story.view.js';
import { renderTimelineView } from '../src/ui/views/timeline.view.js';
import { renderLettersSectionView } from '../src/ui/views/letters.view.js';
import { renderGalleryAndFooterView } from '../src/ui/views/gallery.view.js';
import { renderLightboxAndPlayerShell } from '../src/ui/components/lightbox.component.js';

check('8. Experiência /birthday/ possui index.html, styles.css e script.js válidos', () => {
  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'birthday', 'index.html')));
  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'birthday', 'styles.css')));
  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'birthday', 'script.js')));
});

check('9. Todas as Views e Componentes renderizam HTML limpo sem valores undefined', () => {
  const st = appState.getState();
  const blocks = [
    renderHeaderView(st),
    renderHeroView(),
    renderMilestonesView(),
    renderStoryView(),
    renderTimelineView(),
    renderLettersSectionView(st),
    renderGalleryAndFooterView(st),
    renderLightboxAndPlayerShell(st)
  ];

  blocks.forEach((html, idx) => {
    assert.ok(typeof html === 'string' && html.length > 100, `Bloco ${idx} vazio`);
    assert.ok(!html.includes('undefined'), `Bloco ${idx} contém 'undefined'`);
  });
});

check('10. Store reativa (appState) inicia na carta de 4 meses e alterna temas, cartas, modos e lightbox', () => {
  assert.equal(appState.getState().activeLetterId, 'quatro-meses');
  const initialTheme = appState.getState().theme;
  const toggled = appState.toggleTheme();
  assert.notEqual(toggled, initialTheme);
  appState.setTheme('paper');

  assert.equal(appState.selectLetter('carta-bethania'), true);
  assert.equal(appState.getState().activeLetterId, 'carta-bethania');

  appState.setLetterViewMode('accordion');
  const accordionHtml = renderLettersSectionView(appState.getState());
  assert.ok(accordionHtml.includes('id="reading-room-accordion"'));
  appState.setLetterViewMode('book');

  appState.openLightbox(1, true);
  assert.equal(appState.getState().lightboxMomentId, 1);
  assert.equal(appState.getState().isSlideshowPlaying, true);
  appState.stepLightbox(1);
  assert.equal(appState.getState().lightboxMomentId, 2);
  appState.closeLightbox();
  assert.equal(appState.getState().lightboxMomentId, null);
});

console.log(`\nSucesso: ${passed} verificações passaram sem erros!\n`);
