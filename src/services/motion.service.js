/**
 * Serviço Compartilhado de Movimento & Rolagem Editorial (GSAP + ScrollTrigger + Lenis)
 * Utilizado tanto pelo álbum principal quanto pela experiência cinematográfica /birthday/.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Verifica se o dispositivo prefere redução de movimento.
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Inicializa Lenis sincronizado ao ticker do GSAP e ao ScrollTrigger.
 * Retorna null automaticamente quando prefers-reduced-motion está ativo.
 * @param {object} [options]
 */
export function createSmoothScroll(options = {}) {
  if (typeof window === 'undefined' || prefersReducedMotion()) {
    return null;
  }

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.88,
    touchMultiplier: 1,
    ...options
  });

  document.documentElement.classList.add('lenis', 'lenis-smooth');

  const onLenisScroll = () => {
    ScrollTrigger.update();
  };
  lenis.on('scroll', onLenisScroll);

  const onTick = (time) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  return {
    lenis,
    stop() {
      lenis.stop();
    },
    start() {
      lenis.start();
    },
    scrollTo(target, scrollOptions = {}) {
      lenis.scrollTo(target, scrollOptions);
    },
    destroy() {
      gsap.ticker.remove(onTick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    }
  };
}

/**
 * Resolve lista de elementos SVG desenháveis (.draw-path) a partir de seletor ou container.
 */
function resolveDrawPaths(target, scope = document) {
  if (typeof document === 'undefined') return [];
  let nodes = [];

  if (typeof target === 'string') {
    nodes = [...scope.querySelectorAll(target)];
  } else if (target instanceof Element) {
    nodes = target.matches('.draw-path')
      ? [target]
      : [...target.querySelectorAll('.draw-path')];
  } else if (Array.isArray(target)) {
    nodes = target;
  }

  return nodes.filter((el) => typeof el?.getTotalLength === 'function');
}

/**
 * Prepara traços SVG para serem desenhados com comprimento real,
 * interrompendo qualquer animação anterior nesses caminhos.
 */
export function prepareDrawPaths(target, scope = document) {
  const paths = resolveDrawPaths(target, scope);
  if (!paths.length) return [];

  gsap.killTweensOf(paths);

  if (prefersReducedMotion()) {
    paths.forEach((path) => {
      path.style.strokeDasharray = '';
      path.style.strokeDashoffset = '';
    });
    return paths;
  }

  paths.forEach((path) => {
    const length = Math.ceil(path.getTotalLength());
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length
    });
  });

  return paths;
}

/**
 * Redesenha traços SVG imediatamente a partir do zero (ideal ao abrir/reabrir cartas).
 */
export function redrawDrawPaths(target, options = {}) {
  return animateDrawPaths(target, null, options);
}

/**
 * Anima traços SVG (.draw-path) uma única vez quando o container entra em tela
 * (ou imediatamente se trigger === null).
 */
export function animateDrawPaths(target, trigger = null, options = {}) {
  const paths = resolveDrawPaths(target, options.scope || document);
  if (!paths.length) return null;

  if (prefersReducedMotion()) {
    paths.forEach((path) => {
      gsap.set(path, { clearProps: 'strokeDasharray,strokeDashoffset' });
    });
    return null;
  }

  prepareDrawPaths(paths);

  const tweenConfig = {
    strokeDashoffset: 0,
    duration: options.duration ?? 1.45,
    stagger: options.stagger ?? 0.12,
    delay: options.delay ?? 0,
    ease: options.ease ?? 'power2.out',
    onComplete: () => {
      paths.forEach((path) => {
        path.style.strokeDasharray = '';
        path.style.strokeDashoffset = '';
      });
    }
  };

  if (trigger) {
    tweenConfig.scrollTrigger = {
      trigger,
      start: options.start ?? 'top 76%',
      once: true
    };
  }

  return gsap.to(paths, tweenConfig);
}

export { gsap, ScrollTrigger };
