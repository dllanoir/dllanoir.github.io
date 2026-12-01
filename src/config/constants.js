/**
 * Constantes de Domínio — Diogo & Bethânia: O Universo em Detalhes
 */

export const COUPLE = Object.freeze({
  diogo: 'Diogo Leonardo',
  bethania: 'Bethânia Melquiades',
  title: 'Diogo & Bethânia',
  subtitle: 'O universo em detalhes',
  monogram: 'd&b',
  logoSrc: 'assets/logo-diogo-bethania.png',
  logoAlt: 'Logo d&b com uma rosa branca — Diogo e Bethânia'
});

export const TIMEZONE = 'America/Sao_Paulo';

export const KEY_DATES = Object.freeze({
  firstRose: { year: 2026, month: 6, day: 12, label: '12 de junho de 2026', title: 'A primeira rosa branca' },
  firstMessage: { year: 2026, month: 6, day: 30, label: '30 de junho de 2026', title: 'Primeira mensagem' },
  relationshipStart: { year: 2026, month: 7, day: 7, label: '7 de julho de 2026', title: 'Pedido de namoro' },
  bethaniaBirthday: { month: 10, day: 4, label: '4 de outubro', title: 'Aniversário da Bethânia' },
  latestMilestone: { year: 2026, month: 12, day: 7, label: '7 de dezembro de 2026', title: 'Cinco meses de nós' }
});

export const SOUNDTRACK = Object.freeze({
  audioSrc: 'assets/trilha.mp3',
  eyebrow: 'PARA ACOMPANHAR AS LEMBRANÇAS',
  title: 'Nossa trilha sonora',
  subtitle: 'Tem música que parece guardar um pedacinho da gente.',
  youtubeSongUrl: 'https://www.youtube.com/watch?v=OFcKm-5jSQE&list=RDOFcKm-5jSQE&start_radio=1',
  youtubePlaylistUrl: 'https://www.youtube.com/playlist?list=PLJBHEs2fY9oQ'
});

export const GALLERY_CATEGORIES = Object.freeze([
  { id: 'all', label: 'Todas as memórias', shortLabel: 'Todas' },
  { id: 'nos-dois', label: 'Nós dois & Encontros', shortLabel: 'Nós dois' },
  { id: 'sorrisos', label: 'Sorrisos & Dengo', shortLabel: 'Sorrisos' },
  { id: 'familia-pets', label: 'Família & Quatro Patas', shortLabel: 'Família & Pets' },
  { id: 'sol-rotina', label: 'Sol, Praia & Rotina', shortLabel: 'Sol & Rotina' },
  { id: 'favoritos', label: 'Guardadas com ♡', shortLabel: 'Favoritas ♡' }
]);

export const THEME_COLORS = Object.freeze({
  paper: '#f7f5ed',
  night: '#0c1310'
});

export const STORAGE_KEYS = Object.freeze({
  THEME: 'db_universo_theme_v3',
  FAVORITES: 'db_universo_favorites_v3',
  ACTIVE_LETTER: 'db_universo_active_letter_05m_v3',
  LETTER_VIEW_MODE: 'db_universo_letter_mode_v3'
});

export const LEGACY_STORAGE_KEYS = Object.freeze({
  THEME: 'db_universo_theme_v2',
  FAVORITES: 'db_universo_favorites_v2',
  ACTIVE_LETTER: 'db_universo_active_letter_04m_v2',
  LETTER_VIEW_MODE: 'db_universo_letter_mode_v2'
});
