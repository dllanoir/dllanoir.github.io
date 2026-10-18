/**
 * Dados de Domínio — Hero, Destaques Comemorativos e Seção 01 (A História)
 */

export const HERO_DATA = Object.freeze({
  eyebrow: 'DIOGO & BETHÂNIA · DESDE 07.07.2026',
  titleHtml: 'O universo<br>mora nos<br><em>detalhes.</em>',
  descriptionHtml: 'Uma rosa branca. Uma conversa sem fim.<br>E a vida ficando mais bonita com você.',
  primaryCta: {
    label: 'Ler a carta de três meses',
    href: '#tres-meses',
    letterId: 'tres-meses'
  },
  secondaryCta: {
    label: 'Experiência de aniversário (04.10)',
    href: 'birthday/'
  },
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

export const MILESTONES_SPOTLIGHT = Object.freeze({
  threeMonths: {
    id: 'tres-meses-spotlight',
    number: '03',
    numberLabel: 'MESES DE NÓS',
    eyebrow: 'NOSSO CAPÍTULO MAIS RECENTE · 07 OUT 2026',
    titleHtml: 'Não apenas momentos.<br><em>Uma vida com você.</em>',
    description: 'O sonho de um dia em que nove e meia da noite seja só o começo de estar em casa, construindo juntos o nosso lugar no mundo.',
    ctaLabel: 'Abrir a carta de três meses',
    ctaHref: '#tres-meses',
    letterId: 'tres-meses',
    artCaptionHtml: 'um lugar para voltar,<br>sem precisar ir embora.'
  },
  birthday: {
    id: 'aniversario-spotlight',
    number: '04.10',
    numberLabel: 'ANIVERSÁRIO',
    eyebrow: 'ESPECIAL · 04 DE OUTUBRO DE 2026',
    titleHtml: 'Feliz aniversário,<br><em>Bethânia.</em>',
    description: 'Hoje eu não conto apenas os meses que temos. Hoje eu celebro o dia em que você chegou ao mundo — em uma rota cinematográfica inteira com trilha sonora e 17 cenas interativas.',
    experienceHref: 'birthday/',
    experienceLabel: 'Abrir experiência interativa',
    letterHref: '#carta-aniversario',
    letterId: 'carta-aniversario',
    letterLabel: 'Ler a carta de aniversário',
    artCaptionHtml: 'o nosso universo<br>em festa por você.'
  }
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
