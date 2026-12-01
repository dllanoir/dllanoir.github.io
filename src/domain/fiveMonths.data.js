/**
 * Dados de Domínio — Edição 5 Meses ("Cinco Constelações" · 07.12.2026)
 * Curadoria dos 5 atos usando fotografias reais do acervo (MOMENTS_DATA) e SVGs simbólicos.
 */

import { MOMENTS_DATA } from './moments.data.js';

export const FIVE_MONTHS_META = Object.freeze({
  eyebrow: 'EDIÇÃO 05 MESES · 07.07 → 07.12.2026',
  titleHtml: 'Cinco constelações<br><em>do nosso ano.</em>',
  subtitle:
    'Cinco capítulos revelados em fotografia e traço — da primeira saída juntos até o reflexo mais doce de dezembro.',
  retrospectiveBtnLabel: 'Assistir retrospectiva (15s)'
});

export const FIVE_MONTHS_ACTS = Object.freeze([
  Object.freeze({
    id: 'ato-01',
    monthNumber: '01',
    dateLabel: 'JUL · AGO 2026',
    chapterTitle: 'Onde tudo começou',
    momentId: 25,
    vignetteType: 'storyRose',
    poeticLine: 'Antes mesmo do primeiro "sim", o seu sorriso já tinha virado o meu lugar favorito.'
  }),
  Object.freeze({
    id: 'ato-02',
    monthNumber: '02',
    dateLabel: '07 SET 2026',
    chapterTitle: 'Faça sol ou faça chuva',
    momentId: 4,
    vignetteType: 'umbrellaRain',
    poeticLine: 'Um buquê nas mãos, cuidado no gesto e a certeza de querer estar perto em qualquer tempo.'
  }),
  Object.freeze({
    id: 'ato-03',
    monthNumber: '03',
    dateLabel: '07 OUT 2026',
    chapterTitle: 'Paz de estar com você',
    momentId: 8,
    vignetteType: 'sunsetLagoa',
    poeticLine: 'Areia branca, sol aberto e a leveza de descobrir que o lar não é um endereço — é você.'
  }),
  Object.freeze({
    id: 'ato-04',
    monthNumber: '04',
    dateLabel: '07 NOV 2026',
    chapterTitle: 'Passos combinando',
    momentId: 26,
    vignetteType: 'roadPartnership',
    poeticLine: 'Na rotina, no asfalto e nas conquistas: a gente aprendeu a caminhar no mesmo compasso.'
  }),
  Object.freeze({
    id: 'ato-05',
    monthNumber: '05',
    dateLabel: '07 DEZ 2026',
    chapterTitle: 'Cinco meses de luz',
    momentId: 30,
    vignetteType: 'fiveMonthsConstellation',
    poeticLine: 'Fechando o ano juntos com a certeza tranquila de que a nossa constelação só está começando.'
  })
]);

/**
 * Combina de forma pura cada um dos 5 atos com os metadados completos da foto correspondente.
 */
export function getFiveMonthsActsWithMoments(acts = FIVE_MONTHS_ACTS, moments = MOMENTS_DATA) {
  const byId = new Map(moments.map((m) => [m.id, m]));
  return acts.map((act) => {
    const moment = byId.get(act.momentId) || moments[0];
    return Object.freeze({
      ...act,
      moment
    });
  });
}
