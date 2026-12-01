/**
 * Store Reativa de Estado da Interface (Pub/Sub) — v3.0
 */

import { storageService } from '../services/storage.service.js';
import { LETTERS_DATA, getLatestLetter } from '../domain/letters.data.js';
import { MOMENTS_DATA, filterMoments, pickRandomMoment } from '../domain/moments.data.js';

class AppState {
  constructor() {
    this.listeners = new Set();
    const defaultLetterId = getLatestLetter().id;
    const savedLetterId = storageService.getActiveLetterId(defaultLetterId);
    const validLetter = LETTERS_DATA.some((l) => l.id === savedLetterId)
      ? savedLetterId
      : defaultLetterId;

    this.state = {
      theme: storageService.getTheme(), // 'paper' | 'night'
      activeSection: 'inicio',
      activeLetterId: validLetter,
      lastLetterDirection: 'direct', // 'next' | 'prev' | 'direct'
      letterViewMode: storageService.getLetterViewMode(), // 'book' | 'accordion'
      galleryCategory: 'all',
      galleryQuery: '',
      favorites: storageService.getFavorites(),
      lightboxMomentId: null,
      isSlideshowPlaying: false,
      isAudioPlaying: false,
      audioProgress: 0,
      toastMessage: null,
      toastId: 0
    };
  }

  getState() {
    return this.state;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  setState(patch, reason = 'update') {
    const prevState = this.state;
    this.state = { ...prevState, ...patch };
    this.listeners.forEach((listener) => {
      try {
        listener(this.state, prevState, reason);
      } catch (_) {}
    });
  }

  toggleTheme() {
    const nextTheme = this.state.theme === 'paper' ? 'night' : 'paper';
    storageService.setTheme(nextTheme);
    this.setState({ theme: nextTheme }, 'theme');
    return nextTheme;
  }

  setTheme(theme) {
    const safeTheme = storageService.setTheme(theme);
    this.setState({ theme: safeTheme }, 'theme');
  }

  selectLetter(letterId) {
    const nextIndex = LETTERS_DATA.findIndex((l) => l.id === letterId);
    if (nextIndex === -1) return false;

    const prevIndex = LETTERS_DATA.findIndex((l) => l.id === this.state.activeLetterId);
    let direction = 'direct';
    if (prevIndex !== -1 && prevIndex !== nextIndex) {
      direction = nextIndex > prevIndex ? 'next' : 'prev';
    }

    storageService.setActiveLetterId(letterId);
    this.setState(
      { activeLetterId: letterId, lastLetterDirection: direction },
      'letter'
    );
    return true;
  }

  setLetterViewMode(mode) {
    const safeMode = storageService.setLetterViewMode(mode);
    this.setState({ letterViewMode: safeMode }, 'letterMode');
  }

  setGalleryCategory(category) {
    this.setState({ galleryCategory: category }, 'gallery');
  }

  setGalleryQuery(query) {
    this.setState({ galleryQuery: query }, 'gallery');
  }

  toggleFavorite(momentId) {
    const id = Number(momentId);
    const current = new Set(this.state.favorites);
    let added = false;
    if (current.has(id)) {
      current.delete(id);
    } else {
      current.add(id);
      added = true;
    }
    const updated = storageService.saveFavorites([...current]);
    this.setState({ favorites: updated }, 'favorites');
    return added;
  }

  getFilteredMoments() {
    return filterMoments({
      category: this.state.galleryCategory,
      query: this.state.galleryQuery,
      favorites: this.state.favorites
    });
  }

  openLightbox(momentId, startSlideshow = false) {
    this.setState(
      {
        lightboxMomentId: Number(momentId),
        isSlideshowPlaying: Boolean(startSlideshow)
      },
      'lightbox'
    );
  }

  openRandomMoment(rng = Math.random) {
    const filtered = this.getFilteredMoments();
    const pool = filtered.length > 0 ? filtered : MOMENTS_DATA;
    const picked = pickRandomMoment(pool, this.state.lightboxMomentId, rng);
    if (!picked) return null;

    this.openLightbox(picked.id, false);
    this.showToast(`Memória #${picked.code} aberta ao acaso`);
    return picked;
  }

  closeLightbox() {
    this.setState(
      {
        lightboxMomentId: null,
        isSlideshowPlaying: false
      },
      'lightbox'
    );
  }

  stepLightbox(direction = 1) {
    const list = this.getFilteredMoments();
    const activeList = list.length > 0 ? list : filterMoments({ category: 'all' });
    if (!activeList.length) return;

    const currentIndex = activeList.findIndex((m) => m.id === this.state.lightboxMomentId);
    const nextIndex =
      currentIndex === -1
        ? 0
        : (currentIndex + direction + activeList.length) % activeList.length;

    this.setState({ lightboxMomentId: activeList[nextIndex].id }, 'lightbox');
  }

  toggleSlideshow(forceState) {
    const next = typeof forceState === 'boolean' ? forceState : !this.state.isSlideshowPlaying;
    this.setState({ isSlideshowPlaying: next }, 'slideshow');
    return next;
  }

  setAudioStatus({ isPlaying, progress }) {
    this.setState(
      {
        isAudioPlaying: Boolean(isPlaying),
        audioProgress: Number(progress) || 0
      },
      'audio'
    );
  }

  showToast(message) {
    const clean = typeof message === 'string' ? message.trim() : '';
    if (!clean) return;
    this.setState(
      {
        toastMessage: clean,
        toastId: this.state.toastId + 1
      },
      'toast'
    );
  }

  clearToast() {
    if (!this.state.toastMessage) return;
    this.setState({ toastMessage: null }, 'toast');
  }
}

export const appState = new AppState();
