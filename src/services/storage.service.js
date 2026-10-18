/**
 * Serviço de Persistência Local Resiliente (LocalStorage + Fallback em Memória)
 */

import { STORAGE_KEYS } from '../config/constants.js';
import { ENV } from '../config/env.js';

const memoryFallback = new Map();

function readRaw(key) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch (_) {}
  return memoryFallback.get(key) ?? null;
}

function writeRaw(key, value) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
      return;
    }
  } catch (_) {}
  memoryFallback.set(key, value);
}

export const storageService = Object.freeze({
  getTheme() {
    const saved = readRaw(STORAGE_KEYS.THEME);
    return saved === 'night' || saved === 'paper' ? saved : ENV.DEFAULT_THEME;
  },

  setTheme(theme) {
    const safeTheme = theme === 'night' ? 'night' : 'paper';
    writeRaw(STORAGE_KEYS.THEME, safeTheme);
    return safeTheme;
  },

  getFavorites() {
    try {
      const raw = readRaw(STORAGE_KEYS.FAVORITES);
      if (!raw) return [1, 4, 8, 19, 25, 29]; // Favoritos afetivos iniciais sugeridos
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(Number).filter(Boolean) : [];
    } catch (_) {
      return [1, 4, 8, 19, 25, 29];
    }
  },

  saveFavorites(favorites) {
    const clean = [...new Set(favorites.map(Number).filter(Boolean))];
    writeRaw(STORAGE_KEYS.FAVORITES, JSON.stringify(clean));
    return clean;
  },

  getActiveLetterId() {
    return readRaw(STORAGE_KEYS.ACTIVE_LETTER) || ENV.DEFAULT_LETTER_ID;
  },

  setActiveLetterId(letterId) {
    if (!letterId) return;
    writeRaw(STORAGE_KEYS.ACTIVE_LETTER, String(letterId));
  },

  getLetterViewMode() {
    const mode = readRaw(STORAGE_KEYS.LETTER_VIEW_MODE);
    return mode === 'accordion' || mode === 'book' ? mode : ENV.DEFAULT_LETTER_MODE;
  },

  setLetterViewMode(mode) {
    const safeMode = mode === 'accordion' ? 'accordion' : 'book';
    writeRaw(STORAGE_KEYS.LETTER_VIEW_MODE, safeMode);
    return safeMode;
  }
});
