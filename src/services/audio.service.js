/**
 * Serviço de Áudio e Trilha Sonora (Vitrola Digital)
 * Gerencia a reprodução de assets/trilha.mp3 sem acoplamento direto ao DOM de componentes.
 */

import { SOUNDTRACK } from '../config/constants.js';

class AudioService {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.progress = 0;
    this.currentTime = 0;
    this.duration = 0;
    this.listeners = new Set();
  }

  init() {
    if (this.audio || typeof window === 'undefined' || typeof Audio === 'undefined') {
      return;
    }

    this.audio = new Audio(SOUNDTRACK.audioSrc);
    this.audio.loop = true;
    this.audio.preload = 'metadata';
    this.audio.volume = 0.85;

    this.audio.addEventListener('play', () => {
      this.isPlaying = true;
      this.notify();
    });

    this.audio.addEventListener('pause', () => {
      this.isPlaying = false;
      this.notify();
    });

    this.audio.addEventListener('ended', () => {
      this.isPlaying = false;
      this.notify();
    });

    this.audio.addEventListener('loadedmetadata', () => {
      this.duration = this.audio.duration || 0;
      this.notify();
    });

    this.audio.addEventListener('timeupdate', () => {
      this.currentTime = this.audio.currentTime || 0;
      this.duration = this.audio.duration || 0;
      this.progress = this.duration > 0 ? Math.min(1, this.currentTime / this.duration) : 0;
      this.notify();
    });
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    const snapshot = {
      isPlaying: this.isPlaying,
      progress: this.progress,
      currentTime: this.currentTime,
      duration: this.duration
    };
    this.listeners.forEach((fn) => {
      try {
        fn(snapshot);
      } catch (_) {}
    });
  }

  async play() {
    this.init();
    if (!this.audio) return false;
    try {
      await this.audio.play();
      this.isPlaying = true;
      this.notify();
      return true;
    } catch (_) {
      this.isPlaying = false;
      this.notify();
      return false;
    }
  }

  pause() {
    if (!this.audio) return;
    try {
      this.audio.pause();
    } catch (_) {}
    this.isPlaying = false;
    this.notify();
  }

  async toggle() {
    this.init();
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    return this.play();
  }

  seekToRatio(ratio) {
    this.init();
    if (!this.audio || !this.duration) return;
    const clamped = Math.max(0, Math.min(1, Number(ratio) || 0));
    this.audio.currentTime = clamped * this.duration;
    this.progress = clamped;
    this.notify();
  }
}

export const audioService = new AudioService();
