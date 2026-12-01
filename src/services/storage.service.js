/**
 * Serviço de Persistência Local Resiliente (LocalStorage + Migração v2 -> v3 + Fallback em Memória)
 */

import { STORAGE_KEYS, LEGACY_STORAGE_KEYS } from '../config/constants.js';
import { ENV } from '../config/env.js';

const memoryFallback = new Map();
const DEFAULT_FAVORITES = [1, 4, 8, 19, 25, 29];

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

/**
 * Lê uma chave v3; se ainda não existir, migra automaticamente o valor salvo na v2.
 */
export function readWithMigration(v3Key, v2Key) {
  const current = readRaw(v3Key);
  if (current !== null) return current;
  if (!v2Key) return null;

  const legacy = readRaw(v2Key);
  if (legacy !== null) {
    writeRaw(v3Key, legacy);
    return legacy;
  }
  return null;
}

export const storageService = Object.freeze({
  getTheme() {
    const saved = readWithMigration(STORAGE_KEYS.THEME, LEGACY_STORAGE_KEYS.THEME);
    return saved === 'night' || saved === 'paper' ? saved : ENV.DEFAULT_THEME;
  },

  setTheme(theme) {
    const safeTheme = theme === 'night' ? 'night' : 'paper';
    writeRaw(STORAGE_KEYS.THEME, safeTheme);
    return safeTheme;
  },

  getFavorites() {
    try {
      const raw = readWithMigration(STORAGE_KEYS.FAVORITES, LEGACY_STORAGE_KEYS.FAVORITES);
      if (!raw) return [...DEFAULT_FAVORITES];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(Number).filter(Boolean) : [];
    } catch (_) {
      return [...DEFAULT_FAVORITES];
    }
  },

  saveFavorites(favorites) {
    const clean = [...new Set(favorites.map(Number).filter(Boolean))];
    writeRaw(STORAGE_KEYS.FAVORITES, JSON.stringify(clean));
    return clean;
  },

  getActiveLetterId(fallbackId = '') {
    return (
      readWithMigration(STORAGE_KEYS.ACTIVE_LETTER, LEGACY_STORAGE_KEYS.ACTIVE_LETTER) ||
      fallbackId
    );
  },

  setActiveLetterId(letterId) {
    if (!letterId) return;
    writeRaw(STORAGE_KEYS.ACTIVE_LETTER, String(letterId));
  },

  getLetterViewMode() {
    const mode = readWithMigration(
      STORAGE_KEYS.LETTER_VIEW_MODE,
      LEGACY_STORAGE_KEYS.LETTER_VIEW_MODE
    );
    return mode === 'accordion' || mode === 'book' ? mode : ENV.DEFAULT_LETTER_MODE;
  },

  setLetterViewMode(mode) {
    const safeMode = mode === 'accordion' ? 'accordion' : 'book';
    writeRaw(STORAGE_KEYS.LETTER_VIEW_MODE, safeMode);
    return safeMode;
  },

  /** Utilitário exclusivo para testes automatizados em memória */
  _setMemoryRaw(key, value) {
    memoryFallback.set(key, value);
  },

  _clearMemory() {
    memoryFallback.clear();
  }
});
