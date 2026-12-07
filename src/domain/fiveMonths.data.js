/**
 * Dados de Domínio — Edição 5 Meses ("Depois da Tempestade · O Nosso Agora" · 07.12.2026)
 * Curadoria dos 5 retratos do 4º → 5º mês (Painel Bento Assimétrico) e dos 3 Movimentos + Selo Tátil.
 */

import { MOMENTS_DATA } from './moments.data.js';

export const FIVE_MONTHS_META = Object.freeze({
  eyebrow: 'EDIÇÃO 05 MESES · DO 4º AO 5º MÊS',
  titleHtml: 'Entre a tempestade e a calma,<br><em>o nosso agora.</em>',
  subtitle:
    'Sem olhar apenas pelo retrovisor: cinco retratos vivos do que nos ensinou a reparar, viajar, sorrir e continuar escolhendo um ao outro.',
  voiceBridge: Object.freeze({
    hers: Object.freeze({
      date: '26.11 · A VOZ DELA',
      title: 'O Desafio do quarto mês',
      quote: '“Que venha sol, chuva ou tempestade, o que importa é que a gente siga escolhendo ficar.”',
      letterId: 'carta-bethania-quarto-mes'
    }),
    his: Object.freeze({
      date: '07.12 · A MINHA RESPOSTA',
      title: 'Cinco meses: escolher ficar',
      quote: '“Você não me falta em nada: toda manhã em que abro os olhos, é você quem eu escolho.”',
      letterId: 'cinco-meses'
    })
  }),
  retrospectiveBtnLabel: 'Abrir cápsula interativa dos 5 meses'
});

export const FIVE_MONTHS_ACTS = Object.freeze([
  Object.freeze({
    id: 'agora-01',
    isFeature: true,
    tag: 'NOSSO REFLEXO · 07 DEZ',
    chapterTitle: 'A mesma leveza do primeiro olhar',
    momentId: 54,
    objectPosition: '50% 34%',
    vignetteType: 'fiveMonthsConstellation',
    poeticLine:
      'Diante do espelho iluminado, a certeza mais calma do mundo: ao seu lado eu me sinto inteiro e nada me falta.'
  }),
  Object.freeze({
    id: 'agora-02',
    isFeature: false,
    tag: 'DIÁLOGO & ABRIGO',
    chapterTitle: 'Nunca dormir sem paz',
    momentId: 47,
    objectPosition: '50% 56%',
    vignetteType: 'chosenStay',
    poeticLine:
      'Amor de verdade também atravessa dias difíceis, conversa, repara o que doeu e termina a noite no mesmo abraço.'
  }),
  Object.freeze({
    id: 'agora-03',
    isFeature: false,
    tag: 'PRIMEIRA VIAGEM · RIO DAS OSTRAS',
    chapterTitle: 'Novos horizontes perto do mar',
    momentId: 53,
    objectPosition: '50% 42%',
    vignetteType: 'sunsetLagoa',
    poeticLine:
      'Torcendo na remada, sentindo a brisa do mar e descobrindo a alegria de conhecer novos lugares com você.'
  }),
  Object.freeze({
    id: 'agora-04',
    isFeature: false,
    tag: 'FÉRIAS · 30 NOV → 07 DEZ',
    chapterTitle: 'Um mês inteiro em sete dias',
    momentId: 56,
    objectPosition: '50% 48%',
    vignetteType: 'ordinaryDaysHeart',
    poeticLine:
      'Do aniversário em família ao nosso japonês favorito: uma semana tão viva que parece ter durado um mês.'
  }),
  Object.freeze({
    id: 'agora-05',
    isFeature: false,
    tag: 'CUIDADO DIÁRIO · 2027 LOGO ALI',
    chapterTitle: 'Acordar às 5h e escolher você',
    momentId: 55,
    objectPosition: '50% 38%',
    vignetteType: 'infinityRings',
    poeticLine:
      'No café da manhã juntos, nas tulipas a caminho e na casa que vamos erguer: a resposta continua sendo nós.'
  })
]);

export const FIVE_MONTHS_MOVEMENTS = Object.freeze([
  Object.freeze({
    id: 'mov-1',
    isFinalSeal: false,
    stepLabel: 'MOVIMENTO I DE III · A TRAVESSIA',
    title: 'Amor real também atravessa tempestade.',
    poeticLine:
      'Nem todo dia entre o quarto e o quinto mês foi simples — mas nunca faltou respeito, conversa e a escolha de terminar o dia em paz, do mesmo lado.',
    momentId: 47,
    vignetteType: 'chosenStay',
    nextBtnLabel: 'Continuar para o nosso agora →'
  }),
  Object.freeze({
    id: 'mov-2',
    isFinalSeal: false,
    stepLabel: 'MOVIMENTO II DE III · UM MÊS EM SETE DIAS',
    title: 'Nossa primeira viagem e tanta vida pela frente.',
    poeticLine:
      'De acordar às cinco da manhã para te buscar até o mar de Rio das Ostras, o nosso japonês e cada risada dessas férias: você me completa em tudo.',
    momentId: 53,
    vignetteType: 'sunsetLagoa',
    nextBtnLabel: 'Avançar para o selo dos 5 meses →'
  }),
  Object.freeze({
    id: 'mov-3',
    isFinalSeal: true,
    stepLabel: 'MOVIMENTO III DE III · 07.12.2026',
    title: 'Eu escolho ficar. Todos os dias.',
    poeticLine:
      'Segure o selo dourado por um instante para fechar o círculo dos nossos cinco meses e abrir a carta que escrevi para você.',
    momentId: 54,
    vignetteType: 'fiveMonthsConstellation',
    sealHint: 'Mantenha pressionado por 1s para selar e abrir a carta'
  })
]);

/**
 * Combina de forma pura cada um dos 5 retratos com os metadados completos da foto correspondente.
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

/**
 * Combina os 3 movimentos da Cápsula Interativa com os metadados da foto de fundo correspondente.
 */
export function getFiveMonthsMovementsWithMoments(
  movements = FIVE_MONTHS_MOVEMENTS,
  moments = MOMENTS_DATA
) {
  const byId = new Map(moments.map((m) => [m.id, m]));
  return movements.map((mov) => {
    const moment = byId.get(mov.momentId) || moments[0];
    return Object.freeze({
      ...mov,
      moment
    });
  });
}
