/**
 * Suíte Automatizada de Verificação de Integridade, Domínio, Persistência e Views (v3.0 + Edição 5 Meses)
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { ENV } from '../src/config/env.js';
import {
  COUPLE,
  KEY_DATES,
  GALLERY_CATEGORIES,
  THEME_COLORS,
  STORAGE_KEYS,
  LEGACY_STORAGE_KEYS
} from '../src/config/constants.js';
import {
  STORY_DATA,
  CHAPTER_SPOTLIGHTS,
  SPECIAL_EXPERIENCE_SPOTLIGHT,
  getLatestChapterSpotlight,
  getFeaturedSpotlights
} from '../src/domain/story.data.js';
import {
  FIVE_MONTHS_ACTS,
  FIVE_MONTHS_MOVEMENTS,
  getFiveMonthsActsWithMoments,
  getFiveMonthsMovementsWithMoments
} from '../src/domain/fiveMonths.data.js';
import { TIMELINE_ITEMS } from '../src/domain/timeline.data.js';
import { LETTERS_DATA, getLatestLetter } from '../src/domain/letters.data.js';
import { MOMENTS_DATA, filterMoments, pickRandomMoment } from '../src/domain/moments.data.js';
import { storageService } from '../src/services/storage.service.js';
import { calculateRelationshipMetrics } from '../src/utils/date.js';
import { escapeHtml, normalizeSearchText, estimateReadingTime } from '../src/utils/text.js';
import { SVG_ILLUSTRATIONS, TIMELINE_ICONS, UI_ICONS } from '../src/utils/svg.js';

import { appState, AppState } from '../src/ui/state.js';
import { renderHeaderView } from '../src/ui/views/header.view.js';
import { renderHeroView } from '../src/ui/views/hero.view.js';
import { renderMilestonesView } from '../src/ui/views/milestones.view.js';
import { renderFiveMonthsShowcaseView } from '../src/ui/views/fiveMonths.view.js';
import { renderStoryView } from '../src/ui/views/story.view.js';
import { renderTimelineView } from '../src/ui/views/timeline.view.js';
import { renderLettersSectionView } from '../src/ui/views/letters.view.js';
import { renderGalleryAndFooterView } from '../src/ui/views/gallery.view.js';
import { renderLightboxAndPlayerShell } from '../src/ui/components/lightbox.component.js';
import { renderRetrospectiveShell } from '../src/ui/components/retrospective.component.js';
import { renderToastRegion } from '../src/ui/components/toast.component.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const PUBLIC_ASSETS_DIR = path.join(PUBLIC_DIR, 'assets');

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

console.log('\n=== Verificando Integridade — Diogo & Bethânia (v3.0 · Edição 5 Meses) ===\n');

check('1. Versão v3.0, constantes do casal, cores de tema e chaves de storage estão íntegras', () => {
  assert.equal(ENV.APP_VERSION, '3.0.0');
  assert.equal(COUPLE.diogo, 'Diogo Leonardo');
  assert.equal(COUPLE.bethania, 'Bethânia Melquiades');
  assert.equal(KEY_DATES.relationshipStart.year, 2026);
  assert.equal(KEY_DATES.relationshipStart.month, 7);
  assert.equal(KEY_DATES.relationshipStart.day, 7);
  assert.equal(GALLERY_CATEGORIES.length, 6);
  assert.equal(THEME_COLORS.paper, '#f7f5ed');
  assert.equal(THEME_COLORS.night, '#0c1310');
  assert.ok(STORAGE_KEYS.THEME.endsWith('_v3'));
  assert.ok(LEGACY_STORAGE_KEYS.THEME.endsWith('_v2'));
});

check('2. Seção 01 (A História), Capítulo Dinâmico 05 Meses e Especial 04.10 estão completos', () => {
  assert.equal(STORY_DATA.paragraphs.length, 8);
  assert.ok(STORY_DATA.paragraphs.some((p) => p.type === 'highlight'));
  assert.ok(CHAPTER_SPOTLIGHTS.length >= 2);

  const featured = getFeaturedSpotlights();
  assert.equal(featured.latest.number, '05');
  assert.equal(featured.latest.illustrationType, 'fiveMonthsConstellation');
  assert.equal(featured.special.id, SPECIAL_EXPERIENCE_SPOTLIGHT.id);
  assert.equal(featured.special.ctaHref, 'birthday/');

  // Valida seleção dinâmica para capítulos futuros (ex.: 06 meses) sem alterar views
  const simulatedSixMonths = getLatestChapterSpotlight([
    ...CHAPTER_SPOTLIGHTS.map((c) => ({ ...c, isLatest: false })),
    { id: 'seis-meses-spotlight', isoDate: '2027-01-07', number: '06', isLatest: true }
  ]);
  assert.equal(simulatedSixMonths.number, '06');
});

check('3. Linha do Tempo possui os 13 marcos (12/06 a 07/12), rota /birthday/ e retrospectiva', () => {
  assert.equal(TIMELINE_ITEMS.length, 13);
  assert.equal(TIMELINE_ITEMS[0].date, '12 / 06 / 2026');
  assert.equal(TIMELINE_ITEMS[11].date, '26 / 11 / 2026');
  assert.equal(TIMELINE_ITEMS[12].date, '07 / 12 / 2026');
  TIMELINE_ITEMS.forEach((item) => {
    assert.ok(TIMELINE_ICONS[item.icon], `Ícone ausente para ${item.icon}`);
  });
  const birthdayItem = TIMELINE_ITEMS.find((i) => i.id === 'marco-aniversario-bethania');
  assert.ok(birthdayItem?.actions.some((a) => a.href === 'birthday/'));
  const fiveMonthsItem = TIMELINE_ITEMS.find((i) => i.id === 'marco-cinco-meses');
  assert.ok(fiveMonthsItem?.actions.some((a) => a.type === 'retrospective'));
});

check('4. Acervo de Cartas possui todas as 10 cartas completas (incl. 5 meses e 26/11 da Bethânia)', () => {
  assert.equal(LETTERS_DATA.length, 10);
  assert.equal(getLatestLetter().id, 'cinco-meses');
  const expectedIds = [
    'cinco-meses',
    'carta-bethania-quarto-mes',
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

  const fiveMonthsLetter = LETTERS_DATA.find((l) => l.id === 'cinco-meses');
  assert.ok(fiveMonthsLetter && fiveMonthsLetter.paragraphs.length >= 12, 'Carta de 5 meses deve conter o texto definitivo completo');
  const fiveMonthsText = fiveMonthsLetter.paragraphs.map((p) => p.html).join(' ');
  assert.ok(fiveMonthsText.includes('Rio das Ostras'), 'Carta de 5 meses deve citar Rio das Ostras');
  assert.ok(fiveMonthsText.includes('tulipas'), 'Carta de 5 meses deve citar o recado das tulipas');
  const attachedIds = (fiveMonthsLetter.attachedMoments || []).map((e) => (typeof e === 'object' ? e.id : e));
  assert.deepEqual(attachedIds, [54, 56], 'Carta de 5 meses deve anexar as fotos #54 e #56');

  const momentIds = new Set(MOMENTS_DATA.map((m) => m.id));
  LETTERS_DATA.forEach((letter) => {
    assert.ok(letter.paragraphs.length >= 3, `Carta ${letter.id} tem poucos parágrafos`);
    assert.ok(SVG_ILLUSTRATIONS[letter.vignetteType], `Vinheta ausente: ${letter.vignetteType}`);
    (letter.attachedMoments || []).forEach((entry) => {
      const id = typeof entry === 'object' ? entry.id : entry;
      assert.ok(momentIds.has(id), `Foto anexada #${id} inexistente na carta ${letter.id}`);
    });
  });
});

check('5. Edição 5 Meses (Bento 5 quadros + Cápsula 3 Movimentos e Selo) referencia fotos e SVGs válidos', () => {
  assert.equal(FIVE_MONTHS_ACTS.length, 5);
  assert.equal(FIVE_MONTHS_ACTS[0].momentId, 54);
  assert.equal(FIVE_MONTHS_ACTS[0].isFeature, true);

  const actsWithMoments = getFiveMonthsActsWithMoments();
  actsWithMoments.forEach((act) => {
    assert.ok(act.moment && act.moment.id === act.momentId, `Momento inválido no quadro ${act.id}`);
    assert.ok(SVG_ILLUSTRATIONS[act.vignetteType], `SVG ausente no quadro ${act.id}: ${act.vignetteType}`);
    assert.ok(act.poeticLine.length > 15);
  });

  assert.equal(FIVE_MONTHS_MOVEMENTS.length, 3);
  assert.equal(FIVE_MONTHS_MOVEMENTS[2].isFinalSeal, true);
  const movsWithMoments = getFiveMonthsMovementsWithMoments();
  movsWithMoments.forEach((mov) => {
    assert.ok(mov.moment && mov.moment.id === mov.momentId, `Momento inválido no movimento ${mov.id}`);
    assert.ok(SVG_ILLUSTRATIONS[mov.vignetteType], `SVG ausente no movimento ${mov.id}: ${mov.vignetteType}`);
  });
  assert.ok(SVG_ILLUSTRATIONS.fiveMonthsConstellation.includes('draw-path'));
});

check('6. Galeria possui todas as 57 fotos, assets em public/ e arquivo .nojekyll', () => {
  assert.equal(MOMENTS_DATA.length, 57);
  assert.ok(fs.existsSync(path.join(PUBLIC_DIR, '.nojekyll')), 'public/.nojekyll ausente');
  assert.ok(fs.existsSync(path.join(PUBLIC_ASSETS_DIR, 'logo-diogo-bethania.png')));
  assert.ok(fs.existsSync(path.join(PUBLIC_ASSETS_DIR, 'trilha.mp3')));
  assert.ok(UI_ICONS.sparkle, 'Ícone sparkle ausente em UI_ICONS');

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

check('7. Cálculo puro de tempo juntos (America/Sao_Paulo) funciona com precisão', () => {
  const simDate = new Date('2026-10-15T14:30:00-03:00');
  const metrics = calculateRelationshipMetrics(simDate);
  assert.equal(metrics.isStarted, true);
  assert.equal(metrics.months, 3);
  assert.equal(metrics.days, 8);
  assert.equal(metrics.totalDaysTogether, 100);
  assert.ok(metrics.formattedSummary.includes('3 meses, 8 dias'));
});

check('8. Filtros, sorteio puro pickRandomMoment(), sanitização XSS e leitura funcionam', () => {
  assert.equal(filterMoments({ category: 'all' }).length, 57);
  assert.equal(filterMoments({ category: 'favoritos', favorites: [1, 2, 3] }).length, 3);
  const searchResult = filterMoments({ category: 'all', query: 'praia' });
  assert.ok(searchResult.some((m) => m.id === 8));

  const picked = pickRandomMoment(MOMENTS_DATA, 1, () => 0);
  assert.notEqual(picked.id, 1, 'pickRandomMoment não deve repetir imediatamente excludeId');
  assert.equal(picked.id, 2);

  assert.equal(escapeHtml('<script>"oi"&</script>'), '&lt;script&gt;&quot;oi&quot;&amp;&lt;/script&gt;');
  assert.equal(normalizeSearchText('Bethânia & Coração'), 'bethania & coracao');
  assert.ok(estimateReadingTime([{ text: 'palavra '.repeat(400) }]).includes('min de leitura'));
});

check('9. Migração transparente de localStorage (v2 -> v3) preserva favoritos e tema', () => {
  storageService._clearMemory();
  storageService._setMemoryRaw(LEGACY_STORAGE_KEYS.THEME, 'night');
  storageService._setMemoryRaw(LEGACY_STORAGE_KEYS.FAVORITES, JSON.stringify([3, 7, 12]));

  assert.equal(storageService.getTheme(), 'night');
  assert.deepEqual(storageService.getFavorites(), [3, 7, 12]);

  storageService._clearMemory();
});

check('10. Abertura opaca #intro-splash e /birthday/ (sem CDN externa) estão íntegros', () => {
  const bdayHtmlPath = path.join(ROOT_DIR, 'birthday', 'index.html');
  assert.ok(fs.existsSync(bdayHtmlPath));
  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'birthday', 'styles.css')));
  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'birthday', 'script.js')));

  const bdayHtml = fs.readFileSync(bdayHtmlPath, 'utf8');
  assert.ok(!bdayHtml.includes('cdn.jsdelivr.net'), 'birthday/index.html não deve depender de CDN externa');
  assert.ok(bdayHtml.includes('id="route-curtain"'), 'birthday/index.html deve incluir a cortina de transição');
  assert.ok(bdayHtml.includes('data-curtain-nav="paper"'), 'birthday/index.html deve usar transição no retorno');

  const mainHtml = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  assert.ok(mainHtml.includes('id="intro-splash"'), 'index.html deve incluir a abertura #intro-splash');
  assert.ok(mainHtml.includes("history.scrollRestoration = 'manual'"), 'index.html deve desabilitar restauração automática de scroll');
  assert.ok(mainHtml.includes('window.scrollTo(0, 0)'), 'index.html deve forçar scroll 0 no início');
  assert.ok(mainHtml.includes('class="intro-circle draw-path"'), 'Abertura deve animar o círculo');
  assert.ok(mainHtml.includes('class="intro-rose-path draw-path"'), 'Abertura deve animar a rosa branca');
  assert.ok(mainHtml.includes('class="intro-light-ray draw-path"'), 'Abertura deve animar os raios do ponto de luz');
  assert.ok(SVG_ILLUSTRATIONS.symbolStack.includes('symbol-stack-svg'), 'symbolStack deve ser 100% SVG animável');

  const eventsSrc = fs.readFileSync(path.join(ROOT_DIR, 'src', 'ui', 'controllers', 'events.controller.js'), 'utf8');
  assert.ok(!eventsSrc.includes('history.replaceState'), 'Navegação interna não deve poluir a URL com #hash');

  const animCss = fs.readFileSync(path.join(ROOT_DIR, 'src', 'styles', 'animations.css'), 'utf8');
  assert.ok(animCss.includes('html.is-intro-active #app'), 'Abertura deve ocultar #app para fundo 100% opaco');
});

check('11. Todas as Views e Componentes (Mesa 5 Meses, Retrospectiva, Toast e 04.10) renderizam HTML limpo', () => {
  const st = appState.getState();
  const milestonesHtml = renderMilestonesView();
  const fiveMonthsHtml = renderFiveMonthsShowcaseView();
  const timelineHtml = renderTimelineView();
  const galleryHtml = renderGalleryAndFooterView(st);
  const retroHtml = renderRetrospectiveShell(st);
  const toastHtml = renderToastRegion(st);

  const lettersHtml = renderLettersSectionView(st);
  const blocks = [
    renderHeaderView(st),
    renderHeroView(),
    milestonesHtml,
    fiveMonthsHtml,
    renderStoryView(),
    timelineHtml,
    lettersHtml,
    galleryHtml,
    renderLightboxAndPlayerShell(st),
    retroHtml,
    toastHtml
  ];

  blocks.forEach((html, idx) => {
    assert.ok(typeof html === 'string' && html.length > 100, `Bloco ${idx} vazio`);
    assert.ok(!html.includes('undefined'), `Bloco ${idx} contém 'undefined'`);
  });

  assert.ok(lettersHtml.includes('letter-polaroid-pair'), 'Polaroids anexadas à carta de 5 meses ausentes');
  assert.ok(lettersHtml.includes('momento-54') && lettersHtml.includes('momento-56'), 'Fotos #54 e #56 ausentes na carta de 5 meses');

  const bethaniaLetterHtml = renderLettersSectionView({ ...st, activeLetterId: 'carta-bethania-quarto-mes' });
  assert.ok(bethaniaLetterHtml.includes('letter-polaroid-pair'), 'Polaroids anexadas à carta da Bethânia ausentes');
  assert.ok(bethaniaLetterHtml.includes('momento-47') && bethaniaLetterHtml.includes('momento-48'), 'Fotos #47 e #48 ausentes na carta');

  assert.ok(milestonesHtml.includes('spotlight-banner is-birthday'), 'Card especial 04.10 ausente nos destaques');
  assert.ok(milestonesHtml.includes('data-open-retrospective'), 'Botão da cápsula ausente no destaque 05 meses');
  assert.ok(fiveMonthsHtml.includes('id="bento-5m-grid"'), 'Painel Bento assimétrico dos 5 meses ausente');
  assert.ok(fiveMonthsHtml.includes('five-months-voice-bridge'), 'Ponte de diálogo entre vozes ausente');
  assert.ok(!fiveMonthsHtml.includes('id="constellation-rail-fill"'), 'Trilho vertical legado não deve existir no novo painel Bento');
  assert.ok(retroHtml.includes('id="retrospective-modal"'), 'Modal da Cápsula Interativa ausente');
  assert.ok(retroHtml.includes('id="capsule-seal-btn"'), 'Selo tátil Hold-to-Seal ausente na Cápsula');
  assert.ok(timelineHtml.includes('id="timeline-progress-line"'), 'Linha de progresso ausente na timeline');
  assert.ok(galleryHtml.includes('id="random-memory-btn"'), 'Botão Lembrança ao acaso ausente na galeria');
  assert.ok(toastHtml.includes('id="editorial-toast"'), 'Componente de Toast ausente');
});

check('12. Store reativa (appState) sempre abre na carta mais recente (5 meses) e gerencia estado completo', () => {
  // Garante que mesmo com carta antiga no localStorage, uma nova sessão sempre abre na mais recente
  storageService._setMemoryRaw(STORAGE_KEYS.ACTIVE_LETTER, 'carta-aniversario');
  storageService._setMemoryRaw(LEGACY_STORAGE_KEYS.ACTIVE_LETTER, 'carta-aniversario');
  const freshState = new AppState();
  assert.equal(freshState.getState().activeLetterId, getLatestLetter().id);
  assert.equal(freshState.getState().activeLetterId, 'cinco-meses');
  storageService._clearMemory();
  assert.equal(appState.getState().activeLetterId, getLatestLetter().id);
  assert.equal(appState.getState().activeLetterId, 'cinco-meses');

  const initialTheme = appState.getState().theme;
  const toggled = appState.toggleTheme();
  assert.notEqual(toggled, initialTheme);
  appState.setTheme('paper');

  assert.equal(appState.selectLetter('carta-bethania'), true);
  assert.equal(appState.getState().activeLetterId, 'carta-bethania');
  assert.equal(appState.getState().lastLetterDirection, 'next');

  appState.setLetterViewMode('accordion');
  const accordionHtml = renderLettersSectionView(appState.getState());
  assert.ok(accordionHtml.includes('id="reading-room-accordion"'));
  appState.setLetterViewMode('book');

  const randomMoment = appState.openRandomMoment(() => 0.25);
  assert.ok(randomMoment && randomMoment.id > 0);
  assert.equal(appState.getState().lightboxMomentId, randomMoment.id);
  assert.ok(appState.getState().toastMessage.includes(`#${randomMoment.code}`));

  appState.clearToast();
  assert.equal(appState.getState().toastMessage, null);

  appState.openLightbox(1, true);
  assert.equal(appState.getState().lightboxMomentId, 1);
  assert.equal(appState.getState().isSlideshowPlaying, true);
  appState.stepLightbox(1);
  assert.equal(appState.getState().lightboxMomentId, 2);
  appState.closeLightbox();
  assert.equal(appState.getState().lightboxMomentId, null);
});

console.log(`\nSucesso: ${passed} verificações passaram sem erros!\n`);
