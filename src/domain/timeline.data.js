/**
 * Dados de Domínio - Linha do Tempo ("02 / As Lembranças - O caminho até nós")
 * Todos os 13 marcos cronológicos de 12/06/2026 até 07/12/2026.
 */

export const TIMELINE_SECTION_META = Object.freeze({
  eyebrow: '02 / AS LEMBRANÇAS',
  titleHtml: 'O caminho até <em>nós.</em>',
  subtitle: 'Algumas datas. Uma história que continua.'
});

export const TIMELINE_ITEMS = Object.freeze([
  {
    id: 'marco-rosa-branca',
    date: '12 / 06 / 2026',
    isoDate: '2026-06-12',
    icon: 'rose',
    tag: 'O Acaso',
    title: 'Dia dos Namorados',
    description: 'O dia em que o acaso agiu. Uma rosa branca entregue a quem eu ainda nem sabia o nome, mas que desde aquele instante, já desorganizava docemente a minha rotina.',
    actions: [
      { label: 'Relembrar o começo ↑', href: '#historia', type: 'anchor' }
    ]
  },
  {
    id: 'marco-primeira-mensagem',
    date: '30 / 06 / 2026',
    isoDate: '2026-06-30',
    icon: 'message',
    tag: 'Conexão',
    title: 'Primeira mensagem',
    description: 'O início de tudo no mundo virtual. A partir daqui, as conversas diárias pelo Instagram encurtaram distâncias, abrindo espaço para cinco dias intensos de sintonia absoluta.',
    actions: []
  },
  {
    id: 'marco-pedido-namoro',
    date: '07 / 07 / 2026',
    isoDate: '2026-07-07',
    icon: 'heart',
    tag: 'Início Oficial',
    title: 'Pedido de namoro',
    description: 'Com um gesto simples e carinhoso, o que nossos corações já sabiam foi oficializado. O dia em que escolhi segurar sua mão e caminhar ao seu lado com certeza e afeto.',
    actions: []
  },
  {
    id: 'marco-ponto-de-luz',
    date: '11 / 07 / 2026',
    isoDate: '2026-07-11',
    icon: 'diamond',
    tag: 'Promessa',
    title: 'Um ponto de luz',
    description: 'O dia em que decidi eternizar o seu brilho próprio. Um anel solitário entregue para lembrar que a sua presença é única, iluminando tudo ao meu redor através de um gesto sincero e cheio de cuidado.',
    inlineExcerpt: [
      'Assim como aquela rosa branca que te entreguei sem nem saber o teu nome, hoje eu quis colocar em suas mãos um pequeno ponto de luz. Um anel solitário.',
      'O solitário carrega uma única pedra, delicada e brilhante, que se destaca por si só. Ele me lembra a forma como você brilha no mundo: única, singular, capaz de transformar um dia comum em algo extraordinário com o seu sorriso mais puro.',
      'Ver o teu olhar se iluminar ao receber esse detalhe me deu a certeza de que o amor mora, de fato, na simplicidade. Esse anel é o meu início silencioso, o meu olhar admirado voltado inteiramente para você. Ele é uma promessa bonita de que esse brilho que vi em você desde o primeiro dia agora tem um lugar seguro para repousar. É o primeiro passo de um caminho que eu já não imagino trilhar sem você.'
    ],
    actions: [
      { label: 'Abrir na Sala de Leitura ↗', href: '#carta-solitario', letterId: 'carta-solitario', type: 'letter' }
    ]
  },
  {
    id: 'marco-aliancas',
    date: '15 / 07 / 2026',
    isoDate: '2026-07-15',
    icon: 'rings',
    tag: 'Alianças',
    title: 'O círculo do nosso infinito',
    description: 'O momento em que o "eu" e o "você" finalmente se transformam em um elo inquebrável. O dia de buscar nossas alianças para carregar um ao outro na rotina e selar a escolha de caminhar lado a lado.',
    inlineExcerpt: [
      'Há poucos dias, eu te entreguei um ponto de luz. Um detalhe solitário que celebrava quem você é. Hoje, aquele brilho ganha companhia, ganha forma e ganha o seu significado mais bonito.',
      'Estas alianças que agora dividimos não são apenas duas peças de metal. Elas são um círculo perfeito — sem começo e sem fim. Elas representam a nossa escolha diária de caminhar lado a lado, de compartilhar os risos desatentos, as conversas infinitas que começaram de repente e aquela alegria quase infantil que você me faz sentir e que me deixa cada vez mais apaixonado.',
      'O solitário era a promessa; a aliança é o nosso presente e o rascunho do nosso futuro. Ao colocar esse anel em seu dedo, e ao carregar o meu comigo, eu levo um pedaço de você para onde quer que eu vá. Obrigado por me ensinar que o amor mais bonito nasce do inesperado, cresce no detalhe de uma rosa e se eterniza na decisão de sermos, finalmente, um "nós".'
    ],
    actions: [
      { label: 'Abrir na Sala de Leitura ↗', href: '#carta-aliancas', letterId: 'carta-aliancas', type: 'letter' }
    ]
  },
  {
    id: 'marco-carta-bethania',
    date: '22 / 07 / 2026',
    isoDate: '2026-07-22',
    icon: 'letter',
    tag: 'Voz da Bethânia',
    title: 'Quando o amor acontece',
    description: 'Dizem que o amor verdadeiro surge quando menos esperamos. Você não apenas chegou, mas aconteceu em minha vida, trazendo luz, desfazendo meus medos antigos e me mostrando a beleza de um sentimento simples e genuíno.',
    actions: [
      { label: 'Ler a carta da Bethânia ↗', href: '#carta-bethania', letterId: 'carta-bethania', type: 'letter' }
    ]
  },
  {
    id: 'marco-um-mes',
    date: '07 / 08 / 2026',
    isoDate: '2026-08-07',
    icon: 'calendar',
    tag: '1º Mês',
    title: 'Um mês de nós',
    description: 'Hoje a gente completa um mês de namoro. E, ao mesmo tempo em que parece que foi ontem que tudo começou, também parece que eu já vivi tanta coisa ao seu lado que um único mês parece pouco para guardar tudo o que a gente já construiu.',
    actions: [
      { label: 'Ler a carta de um mês ↗', href: '#um-mes', letterId: 'um-mes', type: 'letter' }
    ]
  },
  {
    id: 'marco-dois-meses',
    date: '07 / 09 / 2026',
    isoDate: '2026-09-07',
    icon: 'umbrella',
    tag: '2º Mês',
    title: 'Dois meses, faça sol ou faça chuva',
    description: 'Uma entrega na chuva, o frio e a certeza de querer estar perto. Mais um capítulo do amor que a gente encontra nos dias comuns.',
    actions: [
      { label: 'Ler a carta de dois meses ↗', href: '#dois-meses', letterId: 'dois-meses', type: 'letter' }
    ]
  },
  {
    id: 'marco-aniversario-bethania',
    date: '04 / 10 / 2026',
    isoDate: '2026-10-04',
    icon: 'star',
    tag: 'Especial · 04.10',
    isSpecial: true,
    title: 'O dia em que você nasceu',
    description: 'O dia que, sem você saber, começou a existir a pessoa que um dia eu encontraria. Uma celebração a quem você é, antes de tudo.',
    actions: [
      { label: 'Ler a carta de aniversário ↗', href: '#carta-aniversario', letterId: 'carta-aniversario', type: 'letter' },
      { label: 'Abrir a experiência interativa ↗', href: 'birthday/', type: 'external-route' }
    ]
  },
  {
    id: 'marco-tres-meses',
    date: '07 / 10 / 2026',
    isoDate: '2026-10-07',
    icon: 'home',
    tag: '3º Mês',
    title: 'Três meses: a vida com você',
    description: 'Não apenas momentos contados no relógio, mas a certeza de querer construir um lar, uma rotina e uma vida inteira ao seu lado.',
    actions: [
      { label: 'Ler a carta de três meses ↗', href: '#tres-meses', letterId: 'tres-meses', type: 'letter' }
    ]
  },
  {
    id: 'marco-quatro-meses',
    date: '07 / 11 / 2026',
    isoDate: '2026-11-07',
    icon: 'helmet',
    tag: '4º Mês',
    isLatest: false,
    title: 'Quatro meses: minha parceira de vida',
    description: 'A conquista do seu estágio, nossas quatro plantinhas, os fins de semana juntos, as entregas de moto lado a lado e a certeza de caminhar com você na alegria e na tristeza.',
    actions: [
      { label: 'Ler a carta de quatro meses ↗', href: '#quatro-meses', letterId: 'quatro-meses', type: 'letter' }
    ]
  },
  {
    id: 'marco-carta-bethania-quarto-mes',
    date: '26 / 11 / 2026',
    isoDate: '2026-11-26',
    icon: 'letter',
    tag: 'Voz da Bethânia',
    isLatest: false,
    title: 'O Desafio do quarto mês',
    description: 'Um capítulo sincero escrito pela Bethânia sobre os gestos simples da rotina, a responsabilidade afetiva e a escolha diária de ficar juntos, faça sol, chuva ou tempestade.',
    actions: [
      { label: 'Ler a carta da Bethânia ↗', href: '#carta-bethania-quarto-mes', letterId: 'carta-bethania-quarto-mes', type: 'letter' }
    ]
  },
  {
    id: 'marco-cinco-meses',
    date: '07 / 12 / 2026',
    isoDate: '2026-12-07',
    icon: 'constellation',
    tag: '5º Mês · Mais Recente',
    isLatest: true,
    title: 'Cinco meses: escolher ficar, todos os dias',
    description: 'Depois dos desafios que ensinaram cuidado e diálogo, celebramos cinco meses com nossa primeira viagem a Rio das Ostras, férias intensas e a certeza de acordar escolhendo um ao outro.',
    actions: [
      { label: 'Ler a carta de cinco meses ↗', href: '#cinco-meses', letterId: 'cinco-meses', type: 'letter' },
      { label: 'Abrir cápsula dos 5 meses ↗', href: '#cinco-meses-galeria', type: 'retrospective' }
    ]
  }
]);
