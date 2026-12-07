/**
 * Dados de Domínio — Galeria de Momentos ("04 / O que a gente guarda — Pequenos instantes. Nosso mundo inteiro.")
 * Todas as 57 fotografias com legendas originais, textos alt e categorias afetivas.
 */

import { normalizeSearchText } from '../utils/text.js';

export const GALLERY_SECTION_META = Object.freeze({
  eyebrow: '04 / O QUE A GENTE GUARDA',
  titleHtml: 'Pequenos instantes.<br><em>Nosso mundo inteiro.</em>',
  subtitle: 'Toque em uma fotografia para ficar um pouco mais, filtrar por memória ou assistir em modo cinema.'
});

const RAW_MOMENTS = [
  {
    id: 1,
    caption: 'De olhos fechados, só existíamos nós dois',
    alt: 'Casal se abraçando embaixo de árvores, de olhos fechados sob o sol',
    categories: ['nos-dois', 'sol-rotina']
  },
  {
    id: 2,
    caption: 'Em qualquer canto vira o nosso lar',
    alt: 'Casal sorridente em uma mesa de restaurante',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 3,
    caption: 'Um buquê pra provar o quanto eu penso em você',
    alt: 'Casal sorrindo com um buquê de flores rosas',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 4,
    caption: 'Nem o buquê esconde esse sorriso todo seu',
    alt: 'Selfie no espelho com buquê de girassóis',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 5,
    caption: 'Nossa família, entre pelos e bagunça',
    alt: 'Casal sorrindo no sofá com dois cachorros',
    categories: ['familia-pets', 'nos-dois']
  },
  {
    id: 6,
    caption: 'A leveza de sermos bobos e felizes juntos',
    alt: 'Diogo e Bethânia mostrando a língua de forma descontraída e divertida',
    categories: ['sorrisos', 'nos-dois']
  },
  {
    id: 7,
    caption: 'Um dengo desses desmonta qualquer rotina',
    alt: 'Diogo sorrindo com ternura e Bethânia fazendo um biquinho carinhoso para a câmera',
    categories: ['sorrisos', 'nos-dois']
  },
  {
    id: 8,
    caption: 'Areia branca, sol e a paz de estar com você',
    alt: 'Diogo e Bethânia relaxando na areia branca da praia em um dia de sol',
    categories: ['sol-rotina', 'nos-dois']
  },
  {
    id: 9,
    caption: 'Parceria até no treino e no suor da rotina',
    alt: 'Diogo e Bethânia sorridentes na academia após o treino',
    categories: ['sol-rotina', 'nos-dois']
  },
  {
    id: 10,
    caption: 'Quatro versões da nossa melhor palhaçada',
    alt: 'Colagem com quatro fotos de Diogo e Bethânia fazendo caretas e mostrando a língua',
    categories: ['sorrisos', 'nos-dois']
  },
  {
    id: 11,
    caption: 'Gente querida ao redor pra celebrar a vida',
    alt: 'Diogo reunido com amigos na mesa com bolo de aniversário',
    categories: ['familia-pets', 'sorrisos']
  },
  {
    id: 12,
    caption: 'Mais um ano bem vivido e bem acompanhado',
    alt: 'Diogo sorrindo ao lado de amigo em frente ao bolo de aniversário de 33 anos',
    categories: ['familia-pets', 'sorrisos']
  },
  {
    id: 13,
    caption: 'A alegria pura de quem comemora junto',
    alt: 'Diogo e menino sorridentes na mesa do bolo de aniversário',
    categories: ['familia-pets', 'sorrisos']
  },
  {
    id: 14,
    caption: 'Um beijo que cabe em qualquer cantinho do dia',
    alt: 'Bethânia dando um beijinho carinhoso na bochecha de Diogo',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 15,
    caption: 'Companhia garantida até na hora de se arrumar',
    alt: 'Selfie no espelho do salão de beleza com Diogo e Bethânia se divertindo',
    categories: ['nos-dois', 'sol-rotina']
  },
  {
    id: 16,
    caption: 'Sorrisos largos em volta da nossa mesa',
    alt: 'Diogo celebrando aniversário de 33 anos sorrindo à mesa com bolo',
    categories: ['familia-pets', 'sorrisos']
  },
  {
    id: 17,
    caption: 'Gosto de férias e paz debaixo do sol',
    alt: 'Diogo saboreando água e polpa de coco verde ao ar livre',
    categories: ['sol-rotina']
  },
  {
    id: 18,
    caption: 'Aquele sorriso iluminando o salão inteiro',
    alt: 'Bethânia radiante sorrindo no salão de beleza acompanhada de Diogo',
    categories: ['sorrisos', 'nos-dois']
  },
  {
    id: 19,
    caption: 'Celebrando meus 33 ao lado do meu amor',
    alt: 'Diogo e Bethânia abraçados e sorridentes na mesa com o bolo de aniversário',
    categories: ['nos-dois', 'familia-pets', 'sorrisos']
  },
  {
    id: 20,
    caption: 'Uma taça, uma risada e a melhor companhia',
    alt: 'Diogo relaxando com uma taça de vinho e rindo descontraído',
    categories: ['sorrisos', 'sol-rotina']
  },
  {
    id: 21,
    caption: 'Comida quentinha e palhaçadas de sempre',
    alt: 'Diogo fazendo cara engraçada enquanto come uma tigela de lámen',
    categories: ['sorrisos', 'sol-rotina']
  },
  {
    id: 22,
    caption: 'Na garupa da vida, indo onde o dia mandar',
    alt: 'Diogo sorridente de capacete em cima da moto em uma rua ensolarada',
    categories: ['sol-rotina']
  },
  {
    id: 23,
    caption: 'Paz de domingo em forma de ronrom',
    alt: 'Gatinho cinza dormindo aconchegado no cobertor com Diogo',
    categories: ['familia-pets']
  },
  {
    id: 24,
    caption: 'Nosso guardião de quatro patas no peito',
    alt: 'Gatinho pousado calmamente sobre o peito de Diogo',
    categories: ['familia-pets']
  },
  {
    id: 25,
    caption: 'A primeira vez que saímos juntos, antes de começar a namorar',
    alt: 'Selfie de Bethânia e Diogo na primeira vez que saíram juntos, antes de começar a namorar',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 26,
    caption: 'Nossos passos combinando em cada detalhe',
    alt: 'Diogo com camisa do Mario e Bethânia encostando a cabeça com carinho',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 27,
    caption: 'Abraço apertado no nosso pedacinho de nuvem',
    alt: 'Diogo abraçando carinhosamente um gato branco peludo no colo',
    categories: ['familia-pets']
  },
  {
    id: 28,
    caption: 'Amor que não cabe no colo de tanto dengo',
    alt: 'Diogo segurando um cachorrinho pug nos braços com sorriso meigo',
    categories: ['familia-pets']
  },
  {
    id: 29,
    caption: 'Bem cedinho num sábado, vendo o sol nascer com você',
    alt: 'Diogo nas dunas de areia bem cedinho num sábado para assistir ao nascer do sol',
    categories: ['sol-rotina', 'nos-dois']
  },
  {
    id: 30,
    caption: 'O reflexo mais doce do final do dia',
    alt: 'Selfie no espelho onde Bethânia beija a bochecha de Diogo com luz suave',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 31,
    caption: 'A bagunça boa que enche a casa de vida',
    alt: 'Selfie espontânea e divertida de Bethânia, Diogo e criança deitados sorrindo',
    categories: ['familia-pets', 'sorrisos']
  },
  {
    id: 32,
    caption: 'Fogo aceso, cheiro de brasa e tarde sem pressa',
    alt: 'Diogo assando churrasco ao ar livre cercado por coqueiros e sol',
    categories: ['sol-rotina', 'familia-pets']
  },
  {
    id: 33,
    caption: 'Sorriso de capacete e o coração leve na noite',
    alt: 'Diogo de capacete vermelho sorrindo à noite em cima da moto',
    categories: ['sorrisos', 'sol-rotina']
  },
  {
    id: 34,
    caption: 'Um sorriso largo no espelho e o abraço mais leve',
    alt: 'Selfie no espelho com Bethânia abraçando Diogo por trás enquanto ele sorri largo',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 35,
    caption: 'No balanço da Raiz, guardando mais uma noite bonita',
    alt: 'Bethânia sentada em um balanço de madeira sob a placa Raiz e Diogo sorrindo logo atrás',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 36,
    caption: 'Preguiça boa no sofá, sem pressa para o dia passar',
    alt: 'Bethânia e Diogo descansando juntinhos no sofá sob a janela de vitral',
    categories: ['nos-dois', 'sol-rotina']
  },
  {
    id: 37,
    caption: 'Até a ida ao mercado vira passeio quando é com você',
    alt: 'Selfie no espelho do mercado com Bethânia e Diogo sorrindo durante as compras',
    categories: ['nos-dois', 'sol-rotina']
  },
  {
    id: 38,
    caption: 'Macarrão de camarão no fogão e cheiro de casa feliz',
    alt: 'Frigideira sobre o fogão com macarrão cremoso de camarão e cheiro-verde',
    categories: ['sol-rotina']
  },
  {
    id: 39,
    caption: 'Um pedacinho da minha infância guardado nas suas mãos',
    alt: 'Mão de Bethânia segurando uma pequena foto antiga de infância de Diogo',
    categories: ['familia-pets', 'sorrisos']
  },
  {
    id: 40,
    caption: 'Tábua caprichada, vinho e uma noite inteira nossa',
    alt: 'Tábua de frios com queijos, uvas, azeitonas e salame ao lado de vinho sobre mesa floral',
    categories: ['sol-rotina', 'nos-dois']
  },
  {
    id: 41,
    caption: 'A gente nunca perde a chance de fazer careta junto',
    alt: 'Bethânia e Diogo fazendo caretas divertidas frente a frente em um restaurante',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 42,
    caption: 'Biquinho dela, sorriso dele e a melhor mesa da noite',
    alt: 'Selfie em restaurante com Bethânia mandando beijinho e Diogo sorrindo ao lado',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 43,
    caption: 'Em volta da mesa celebrando mais um ciclo em família',
    alt: 'Selfie à mesa com Diogo, Bethânia e familiar celebrando aniversário com bolo',
    categories: ['familia-pets', 'sorrisos']
  },
  {
    id: 44,
    caption: 'Céu azul aberto, brisa leve e a sua companhia',
    alt: 'Selfie sob céu azul com nuvens de Bethânia fazendo biquinho e Diogo bebendo ao lado',
    categories: ['nos-dois', 'sol-rotina']
  },
  {
    id: 45,
    caption: 'Pizza caseira com manjericão feita a quatro mãos',
    alt: 'Mãos segurando fatias de pizza caseira com tomate amarelo e folhas de manjericão fresco',
    categories: ['sol-rotina']
  },
  {
    id: 46,
    caption: 'Cuidando das nossas plantinhas sob o sol do quintal',
    alt: 'Diogo borrifando água e cuidando das plantas no quintal ensolarado',
    categories: ['sol-rotina', 'familia-pets']
  },
  {
    id: 47,
    caption: 'Embaixo do cobertor na rede, no cantinho mais quentinho',
    alt: 'Bethânia e Diogo aconchegados sob um cobertor xadrez na rede à noite',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 48,
    caption: 'Beijo demorado no rosto e um sorriso que ilumina tudo',
    alt: 'Diogo dando um beijo carinhoso no rosto de Bethânia enquanto ela sorri para a câmera',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 49,
    caption: 'Escolhendo o jantar entre uma taça de vinho e outra',
    alt: 'Diogo lendo o cardápio em um restaurante japonês à noite com vinho e guioza à mesa',
    categories: ['sol-rotina']
  },
  {
    id: 50,
    caption: 'Um beijo de filme debaixo das palmeiras à beira-mar',
    alt: 'Bethânia e Diogo trocando um beijo romântico em pé junto às palmeiras perto da praia',
    categories: ['nos-dois', 'sol-rotina']
  },
  {
    id: 51,
    caption: 'Trilha verde, cheiro de mar e a paz de caminhar junto',
    alt: 'Bethânia e Diogo abraçados e sorrindo em uma trilha cercada de árvores com o mar ao fundo',
    categories: ['nos-dois', 'sol-rotina']
  },
  {
    id: 52,
    caption: 'Clima de Natal no ar e aquele bom humor de sempre',
    alt: 'Diogo sorrindo ao lado de um urso gigante e árvores de Natal decoradas no shopping',
    categories: ['sorrisos', 'sol-rotina']
  },
  {
    id: 53,
    caption: 'Sobre as pedras, com o mar inteiro de testemunha',
    alt: 'Diogo e Bethânia trocando um beijo sobre as pedras à beira do mar com ondas ao fundo',
    categories: ['nos-dois', 'sol-rotina']
  },
  {
    id: 54,
    caption: 'Diante do espelho iluminado, o sorriso mais bonito continua sendo o nosso',
    alt: 'Bethânia e Diogo sorrindo juntos diante de um espelho com moldura infinita de luz quente',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 55,
    caption: 'Um beijo entre luzes e a paz de terminar o dia bem',
    alt: 'Bethânia e Diogo trocando um beijo carinhoso em frente ao espelho com luzes infinitas',
    categories: ['nos-dois', 'sorrisos']
  },
  {
    id: 56,
    caption: 'De outro ângulo na nossa mesa, em uma semana que valeu por um mês',
    alt: 'Foto pelo espelho do teto mostrando Diogo e Bethânia sentados à mesa do restaurante com piso decorado',
    categories: ['nos-dois', 'sol-rotina', 'sorrisos']
  },
  {
    id: 57,
    caption: 'Encostada pertinho de mim, onde qualquer dia difícil desacelera',
    alt: 'Bethânia encostando o rosto com carinho perto de Diogo diante do espelho iluminado',
    categories: ['nos-dois', 'sorrisos']
  }
];

export const MOMENTS_DATA = Object.freeze(
  RAW_MOMENTS.map((item) =>
    Object.freeze({
      ...item,
      code: String(item.id).padStart(2, '0'),
      thumb480: `assets/momento-${item.id}-480.webp`,
      medium960: `assets/momento-${item.id}-960.webp`,
      fullJpg: `assets/momento-${item.id}.jpg`,
      searchIndex: normalizeSearchText(`${item.caption} ${item.alt}`)
    })
  )
);

/**
 * Filtra os momentos de forma pura por categoria, favoritos e termo de busca.
 * @param {object} options
 * @param {string} [options.category='all']
 * @param {string} [options.query='']
 * @param {number[]} [options.favorites=[]]
 */
export function filterMoments({ category = 'all', query = '', favorites = [] } = {}) {
  const normalizedQuery = normalizeSearchText(query);
  const favSet = new Set(favorites);

  return MOMENTS_DATA.filter((moment) => {
    const matchesCategory =
      category === 'all' ||
      (category === 'favoritos' ? favSet.has(moment.id) : moment.categories.includes(category));

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    return moment.searchIndex.includes(normalizedQuery);
  });
}

/**
 * Sorteia um momento ao acaso sem repetir imediatamente a fotografia atualmente aberta.
 * Função 100% pura com gerador injetável para testes determinísticos.
 * @param {readonly object[]} [moments=MOMENTS_DATA]
 * @param {number|null} [excludeId=null]
 * @param {() => number} [rng=Math.random]
 */
export function pickRandomMoment(moments = MOMENTS_DATA, excludeId = null, rng = Math.random) {
  if (!Array.isArray(moments) || moments.length === 0) return null;
  if (moments.length === 1) return moments[0];

  const candidates =
    excludeId !== null && excludeId !== undefined
      ? moments.filter((m) => m.id !== Number(excludeId))
      : moments;

  const pool = candidates.length > 0 ? candidates : moments;
  const raw = Number(rng());
  const normalized = Number.isFinite(raw) ? Math.min(0.999999, Math.max(0, raw)) : 0;
  const index = Math.floor(normalized * pool.length);
  return pool[index];
}
