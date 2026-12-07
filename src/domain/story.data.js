/**
 * Dados de Domínio — Hero, Capítulos Dinâmicos em Destaque, Especial 04.10 e Seção 01 (A História)
 */

export const CHAPTER_SPOTLIGHTS = Object.freeze([
  Object.freeze({
    id: 'cinco-meses-spotlight',
    isoDate: '2026-12-07',
    isLatest: true,
    number: '05',
    numberLabel: 'MESES DE NÓS',
    eyebrow: 'NOSSO CAPÍTULO MAIS RECENTE · 07 DEZ 2026',
    titleHtml: 'Depois da tempestade,<br><em>escolher ficar.</em>',
    description:
      'Do aprendizado sincero entre o quarto e o quinto mês à nossa primeira viagem a Rio das Ostras e uma semana de férias que valeu por um mês inteiro: nada falta quando a escolha diária é você.',
    heroCtaLabel: 'Ler a carta de cinco meses',
    ctaLabel: 'Abrir a carta de cinco meses',
    ctaHref: '#cinco-meses',
    letterId: 'cinco-meses',
    retrospectiveLabel: 'Abrir cápsula dos 5 meses',
    illustrationType: 'fiveMonthsConstellation',
    artCaptionHtml: 'entre a tempestade e a calmaria,<br>escolhemos ficar todos os dias.'
  }),
  Object.freeze({
    id: 'quatro-meses-spotlight',
    isoDate: '2026-11-07',
    isLatest: false,
    number: '04',
    numberLabel: 'MESES DE NÓS',
    eyebrow: 'CAPÍTULO ANTERIOR · 07 NOV 2026',
    titleHtml: 'Minha parceira<br><em>para a vida toda.</em>',
    description:
      'Das alegrias silenciosas que preenchem a nossa rotina ao orgulho do seu estágio e ao vento no rosto nas entregas de moto: na alegria e na tristeza, onde você for, eu vou junto.',
    heroCtaLabel: 'Ler a carta de quatro meses',
    ctaLabel: 'Abrir a carta de quatro meses',
    ctaHref: '#quatro-meses',
    letterId: 'quatro-meses',
    illustrationType: 'roadPartnership',
    artCaptionHtml: 'na alegria e na tristeza,<br>onde você for, eu vou junto.'
  })
]);

export const SPECIAL_EXPERIENCE_SPOTLIGHT = Object.freeze({
  id: 'aniversario-0410-spotlight',
  isBirthday: true,
  number: '04.10',
  numberLabel: 'EXPERIÊNCIA CINEMATOGRÁFICA',
  eyebrow: 'CAPÍTULO ESPECIAL · ANIVERSÁRIO DA BETHÂNIA',
  titleHtml: 'Uma lembrança que<br><em>ganhou vida.</em>',
  description:
    'Dezessete cenas noturnas guiadas pela rolagem, do encontro inesperado à rosa branca, celebrando o dia em que você nasceu — com trilha sonora e carta reservada.',
  ctaLabel: 'Entrar na experiência 04.10',
  ctaHref: 'birthday/',
  secondaryLabel: 'Ler a carta de aniversário',
  secondaryHref: '#carta-aniversario',
  secondaryLetterId: 'carta-aniversario',
  illustrationType: 'symbolStack',
  artCaptionHtml: 'a rosa, o ponto de luz<br>e o círculo do nosso infinito.'
});

/**
 * Retorna automaticamente o capítulo mais recente (prioriza isLatest ou maior isoDate).
 */
export function getLatestChapterSpotlight(chapters = CHAPTER_SPOTLIGHTS) {
  if (!Array.isArray(chapters) || chapters.length === 0) return null;
  const explicitlyLatest = chapters.find((ch) => ch.isLatest);
  if (explicitlyLatest) return explicitlyLatest;

  return [...chapters].sort((a, b) => String(b.isoDate || '').localeCompare(String(a.isoDate || '')))[0];
}

/**
 * Retorna os destaques exibidos na vitrine (#destaque): capítulo mais recente + especial 04.10.
 */
export function getFeaturedSpotlights() {
  return Object.freeze({
    latest: getLatestChapterSpotlight(),
    special: SPECIAL_EXPERIENCE_SPOTLIGHT
  });
}

const LATEST_CHAPTER = getLatestChapterSpotlight();

export const HERO_DATA = Object.freeze({
  eyebrow: 'DIOGO & BETHÂNIA · DESDE 07.07.2026',
  titleHtml: 'O universo<br>mora nos<br><em>detalhes.</em>',
  descriptionHtml: 'Uma rosa branca. Uma conversa sem fim.<br>E a vida ficando mais bonita com você.',
  primaryCta: Object.freeze({
    label: LATEST_CHAPTER.heroCtaLabel || LATEST_CHAPTER.ctaLabel,
    href: LATEST_CHAPTER.ctaHref,
    letterId: LATEST_CHAPTER.letterId
  }),
  secondaryCta: null,
  togetherNote: 'e tanta vida pela frente.',
  heroPhoto: {
    src960: 'assets/momento-1-960.webp',
    src480: 'assets/momento-1-480.webp',
    fullJpg: 'assets/momento-1.jpg',
    alt: 'Diogo e Bethânia abraçados sob as árvores',
    caption: 'meu lugar favorito é com você.'
  },
  scrollCue: 'UM ÁLBUM DO QUE A GENTE É'
});

export const STORY_DATA = Object.freeze({
  eyebrow: '01 / O COMEÇO',
  titleHtml: 'Tudo começou<br>com uma <em>rosa branca.</em>',
  subtitleHtml: 'Antes de saber seu nome,<br>eu já queria ver você sorrir.',
  paragraphs: [
    {
      type: 'normal',
      html: 'Às vezes, a vida nos surpreende da maneira mais silenciosa e bonita possível. No meio do barulho dos dias, das rotinas automáticas e das certezas que achamos que temos, o destino decide cruzar caminhos de uma forma completamente inesperada. Eu não estava procurando, eu não planejava, nem sequer passava pela minha cabeça que um instante comum mudaria tanto a minha perspectiva.'
    },
    {
      type: 'normal',
      html: 'Tudo começou com um gesto despretensioso. Era Dia dos Namorados, e por algum motivo que a lógica não explica, você parou ali perto. Você comentou algo alto, e uma curiosidade repentina — daquelas que parecem guiadas por uma força maior — me fez te fazer uma pergunta simples: <em>"Você já ganhou uma rosa hoje?"</em>. Quando você respondeu que não, e que sua cor favorita era o branco, algo em mim se moveu.'
    },
    {
      type: 'highlight',
      html: 'Fui buscar aquela rosa branca sem saber seu nome, sem conhecer sua história, sem ter a menor ideia de quem você era. Era apenas a vontade pura de entregar um sorriso a uma desconhecida. Mal sabia eu que aquela rosa seria o primeiro verso de uma história linda.'
    },
    {
      type: 'normal',
      html: 'Os dias passaram, o destino fez questão de nos aproximar e finalmente descobri como você se chamava. Passamos a nos ver com uma certa frequência, e logo aquele encontro se estendeu para as telas do celular. Dois dias de conversas se transformaram em cinco. Cinco dias de diálogos ininterruptos, de mensagens que fluíam sem esforço e de uma conexão que parecia ignorar completamente a pressa do relógio. Parecia que estávamos apenas correndo para compensar o tempo em que não sabíamos da existência um do outro.'
    },
    {
      type: 'normal',
      html: 'E hoje, celebrando esse curto e intenso espaço de tempo, eu quis te dar um presente. Não era nada extravagante para os padrões de um mundo que muitas vezes só valoriza o excesso. Para mim, era algo simples; uma forma tangível de demonstrar que eu me importo, que eu presto atenção em você e que a sua presença faz diferença.'
    },
    {
      type: 'normal',
      html: 'Mas a sua reação redesenhou tudo dentro de mim. Ver a sua felicidade transbordar daquele jeito, ver o quanto você ficou genuinamente tocada e radiante por um gesto tão singelo, foi uma das cenas mais bonitas que já presenciei.'
    },
    {
      type: 'highlight',
      html: 'Nesse pouco tempo mergulhando no seu jeito, eu me vi completamente apaixonado por quem você é. Sou apaixonado pela forma como você enxerga a vida, pela sua sensibilidade e, acima de tudo, por essa capacidade mágica que você tem de voltar a ser criança diante das coisas simples.'
    },
    {
      type: 'normal',
      html: 'Ver você encontrar uma alegria tão pura na simplicidade me faz perceber o quão rara você é. Em um mundo complexo e apressado, a sua leveza é um refúgio. Tem sido absolutamente maravilhoso te conhecer a cada dia, descobrir seus detalhes e partilhar do seu tempo. Mas o que realmente faz meu coração acelerar é saber que, mesmo com pequenos gestos, eu tenho o privilégio de te fazer feliz.'
    }
  ]
});
