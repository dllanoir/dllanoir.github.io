/**
 * Controller de Coreografia e Movimento do Álbum Principal (GSAP + ScrollTrigger + Lenis)
 * Mantém contenção editorial: anima apenas os pontos de foco e honra prefers-reduced-motion.
 */

import {
  gsap,
  ScrollTrigger,
  createSmoothScroll,
  prepareDrawPaths,
  redrawDrawPaths,
  prefersReducedMotion
} from '../../services/motion.service.js';

let smoothScrollController = null;
let activeSheetAnimation = null;

function updateReadingProgress() {
  const progressBar = document.getElementById('reading-progress-bar');
  if (!progressBar) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  progressBar.style.transform = `scaleX(${ratio})`;
}

function setupSectionSpy() {
  if (!('IntersectionObserver' in window)) return;

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.18) {
          const id = entry.target.getAttribute('id');
          document.querySelectorAll('.main-nav a[data-section]').forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('data-section') === id);
          });
        }
      });
    },
    { threshold: [0.18, 0.45] }
  );

  ['destaque', 'historia', 'caminho', 'cartas', 'momentos'].forEach((id) => {
    const section = document.getElementById(id);
    if (section) sectionObserver.observe(section);
  });
}

function revealAllImmediately() {
  document.querySelectorAll('.reveal-item').forEach((el) => {
    el.classList.add('is-visible');
  });
  document.querySelectorAll('.constellation-photo-mask').forEach((el) => {
    el.classList.add('is-revealed');
  });
  const line = document.getElementById('timeline-progress-line');
  if (line) {
    line.style.transform = 'scaleY(1)';
  }
  const constellationRail = document.getElementById('constellation-rail-fill');
  if (constellationRail) {
    constellationRail.style.transform = 'scaleY(1)';
  }
}

function isElementInFocusZone(el) {
  if (!el || typeof window === 'undefined') return false;
  const rect = el.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0 && rect.top < window.innerHeight * 0.85 && rect.bottom > 40;
}

/**
 * Observa um container SVG usando geometria real do viewport (imune a mudanças de altura
 * acima na página, como abertura/fechamento de acordeões e troca de cartas).
 */
function observeDrawOnVisible(container, options = {}) {
  if (!container || prefersReducedMotion()) return;

  prepareDrawPaths('.draw-path', container);

  const play = () => {
    redrawDrawPaths('.draw-path', {
      scope: container,
      duration: options.duration ?? 1.75,
      stagger: options.stagger ?? 0.14,
      ease: options.ease ?? 'power1.inOut'
    });
  };

  if (!('IntersectionObserver' in window)) {
    play();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          play();
        }
      });
    },
    {
      rootMargin: options.rootMargin ?? '0px 0px -18% 0px',
      threshold: options.threshold ?? 0.28
    }
  );

  observer.observe(container);
}

function setupHeroChoreography() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const h1 = hero.querySelector('h1');
  const eyebrow = hero.querySelector('.eyebrow');
  const desc = hero.querySelector('.hero-description');
  const actions = hero.querySelector('.hero-actions');
  const capsule = hero.querySelector('.time-capsule-card');
  const photo = hero.querySelector('.hero-photo');
  const bottom = hero.querySelector('.hero-bottom');

  const tl = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } });

  if (eyebrow) {
    tl.from(eyebrow, { opacity: 0, duration: 0.42 }, 0);
  }
  if (h1) {
    tl.from(h1, { opacity: 0, y: 16, duration: 0.65 }, 0);
  }
  if (photo) {
    tl.from(photo, { opacity: 0, scale: 0.96, y: 14, duration: 0.72 }, 0.06);
  }
  if (desc) {
    tl.from(desc, { opacity: 0, y: 10, duration: 0.52 }, 0.1);
  }
  if (actions) {
    tl.from(actions, { opacity: 0, y: 8, duration: 0.48 }, 0.15);
  }
  if (capsule) {
    tl.from(capsule, { opacity: 0, y: 10, duration: 0.52 }, 0.2);
  }
  if (bottom) {
    tl.from(bottom, { opacity: 0, duration: 0.4 }, 0.22);
  }

  // Parallax sutil na polaroid principal durante a rolagem do Hero
  const photoWrap = hero.querySelector('.hero-photo-wrap');
  if (photoWrap) {
    gsap.to(photoWrap, {
      y: -26,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.8
      }
    });
  }
}

function setupSectionRevealsAndDrawings() {
  // Usa IntersectionObserver nativo para .reveal-item: sempre preciso mesmo quando
  // cartas/acordeões mudam a altura do documento acima da Seção 04 (#momentos).
  const revealTargets = [...document.querySelectorAll('.reveal-item:not(.is-visible)')];
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.92) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // Mesa Fotográfica Viva — Edição 5 Meses (clip-path, fio dourado, mini-SVGs e micro-parallax)
  const constellationStage = document.getElementById('constellation-stage');
  const constellationRailFill = document.getElementById('constellation-rail-fill');
  if (constellationStage && constellationRailFill) {
    gsap.fromTo(
      constellationRailFill,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: constellationStage,
          start: 'top 64%',
          end: 'bottom 64%',
          scrub: 0.45
        }
      }
    );

    const isDesktop = window.matchMedia('(min-width: 851px)').matches;
    const polaroids = [...constellationStage.querySelectorAll('.constellation-polaroid')];

    const revealPolaroidMask = (polaroidEl) => {
      polaroidEl.querySelector('.constellation-photo-mask')?.classList.add('is-revealed');
    };

    if ('IntersectionObserver' in window) {
      // Observa o container pai (.constellation-polaroid, sem clip-path) para que o
      // navegador nunca calcule área de interseção 0 devido ao inset(0 0 100% 0) da máscara.
      const maskObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.92) {
              revealPolaroidMask(entry.target);
              maskObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
      );
      polaroids.forEach((polaroidEl) => maskObserver.observe(polaroidEl));
    } else {
      polaroids.forEach(revealPolaroidMask);
    }

    constellationStage.querySelectorAll('.constellation-item').forEach((item) => {
      const miniSvg = item.querySelector('.constellation-mini-svg');
      if (miniSvg) {
        observeDrawOnVisible(miniSvg, {
          duration: 1.55,
          stagger: 0.12,
          rootMargin: '0px 0px -16% 0px',
          threshold: 0.3
        });
      }

      ScrollTrigger.create({
        trigger: item,
        start: 'top 62%',
        onEnter: () => {
          item.classList.add('is-reached');
          item.querySelector('.constellation-photo-mask')?.classList.add('is-revealed');
        },
        onLeaveBack: () => item.classList.remove('is-reached')
      });

      if (isDesktop) {
        const polaroid = item.querySelector('.constellation-polaroid');
        if (polaroid) {
          gsap.fromTo(
            polaroid,
            { y: 18 },
            {
              y: -18,
              ease: 'none',
              scrollTrigger: {
                trigger: item,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75
              }
            }
          );
        }
      }
    });
  }

  // Ilustração da rosa branca (Seção 01 - A História): dispara somente quando a própria rosa entra em foco
  const flowerArt = document.querySelector('#historia .flower-art');
  if (flowerArt) {
    observeDrawOnVisible(flowerArt, {
      duration: 2.1,
      stagger: 0.22,
      rootMargin: '0px 0px -20% 0px',
      threshold: 0.35
    });
  }

  // Ilustrações dos Destaques (Capítulo Mais Recente + Especial 04.10)
  document.querySelectorAll('#destaque .spotlight-art').forEach((artEl) => {
    observeDrawOnVisible(artEl, {
      duration: 1.85,
      stagger: 0.14,
      rootMargin: '0px 0px -16% 0px',
      threshold: 0.3
    });
  });

  // Vinheta da carta inicial aberta (Modo Livro ou Modo Acordeão)
  const initialVignette =
    document.querySelector('#active-manuscript-sheet .letter-vignette') ||
    document.querySelector('details.letter[open] .letter-vignette');
  if (initialVignette) {
    observeDrawOnVisible(initialVignette, {
      duration: 1.75,
      stagger: 0.14,
      rootMargin: '0px 0px -18% 0px',
      threshold: 0.35
    });
  }

  // Linha viva de progresso da Timeline (#caminho) sincronizada com o acendimento dos ícones
  const timelineTrack = document.getElementById('timeline-track');
  const timelineLine = document.getElementById('timeline-progress-line');
  if (timelineTrack && timelineLine) {
    gsap.fromTo(
      timelineLine,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timelineTrack,
          start: 'top 60%',
          end: 'bottom 60%',
          scrub: 0.45
        }
      }
    );

    timelineTrack.querySelectorAll('.timeline-item').forEach((item) => {
      ScrollTrigger.create({
        trigger: item,
        start: 'top 60%',
        onEnter: () => item.classList.add('is-reached'),
        onLeaveBack: () => item.classList.remove('is-reached')
      });
    });
  }
}

/**
 * Executa a abertura cinematográfica com o Símbolo Tríplice (Círculo + Rosa Branca + Ponto de Luz)
 * sobre fundo escuro 100% opaco antes de revelar o Hero com fade suave. Interrompível por clique ou Esc.
 */
function playIntroSplash(onRevealHero) {
  const splash = document.getElementById('intro-splash');
  const root = document.documentElement;

  const completeImmediately = () => {
    root.classList.remove('is-intro-active');
    if (splash) splash.classList.add('is-done');
    onRevealHero();
  };

  if (!splash || root.classList.contains('is-intro-skipped') || prefersReducedMotion()) {
    completeImmediately();
    return;
  }

  smoothScrollController?.stop();

  const emblemSvg = document.getElementById('intro-emblem-svg');
  const circlePath = splash.querySelector('.intro-circle');
  const rosePaths = [...splash.querySelectorAll('.intro-rose-path')];
  const lightRays = [...splash.querySelectorAll('.intro-light-ray')];
  const lightCore = splash.querySelector('.intro-light-core');
  const lightHalo = splash.querySelector('.intro-light-halo');
  const whisper = splash.querySelector('.intro-whisper');
  const stage = splash.querySelector('.intro-stage');

  if (emblemSvg) {
    prepareDrawPaths('.draw-path', emblemSvg);
    if (lightRays.length) {
      gsap.set(lightRays, { opacity: 0 });
    }
    gsap.set(emblemSvg, { opacity: 1 });
  }

  let finished = false;
  let heroTriggered = false;
  const tl = gsap.timeline();

  const triggerHeroOnce = () => {
    if (heroTriggered) return;
    heroTriggered = true;
    root.classList.remove('is-intro-active');
    forceScrollTop();
    smoothScrollController?.start();
    forceScrollTop();
    onRevealHero();
    ScrollTrigger.refresh();
    requestAnimationFrame(() => {
      if (window.scrollY > 0) {
        forceScrollTop();
      }
    });
  };

  const cleanupListeners = () => {
    splash.removeEventListener('click', onSkip);
    document.removeEventListener('keydown', onKeySkip);
  };

  const finishIntro = (fast = false) => {
    if (finished) return;
    finished = true;
    cleanupListeners();
    tl.kill();

    const exitDuration = fast ? 0.34 : 0.72;
    const stageDuration = fast ? 0.24 : 0.44;

    // Libera o #app por baixo enquanto a tela escura ainda está 100% opaca
    triggerHeroOnce();

    if (stage) {
      gsap.to(stage, {
        opacity: 0,
        scale: 1.03,
        duration: stageDuration,
        ease: 'power2.out'
      });
    }

    gsap.to(splash, {
      opacity: 0,
      duration: exitDuration,
      delay: fast ? 0.04 : 0.12,
      ease: 'power2.out',
      onComplete: () => {
        splash.classList.add('is-done');
      }
    });
  };

  const onSkip = () => finishIntro(true);
  const onKeySkip = (e) => {
    if (e.key === 'Escape') finishIntro(true);
  };

  splash.addEventListener('click', onSkip);
  document.addEventListener('keydown', onKeySkip);

  // 1. O Círculo (o infinito / as alianças) se desenha com calma em 360°
  if (circlePath) {
    tl.to(
      circlePath,
      {
        strokeDashoffset: 0,
        duration: 1.35,
        ease: 'power2.inOut'
      },
      0.18
    );
  }

  // 2. A Rosa Branca se desenha em sobreposição suave (caule/folhas -> contorno -> pétalas)
  if (rosePaths.length) {
    tl.to(
      rosePaths,
      {
        strokeDashoffset: 0,
        duration: 1.45,
        stagger: 0.24,
        ease: 'power1.inOut'
      },
      0.7
    );
  }

  // 3. O Pontinho de Luz chega em trajetória curta e PARA no lugar (sem ir e voltar)
  if (lightCore) {
    tl.fromTo(
      lightCore,
      { x: -16, y: 12, opacity: 0, scale: 0.88 },
      { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.62, ease: 'power3.out' },
      2.12
    );
  }
  if (lightHalo) {
    tl.fromTo(
      lightHalo,
      { x: -16, y: 12, opacity: 0, scale: 0.88 },
      { x: 0, y: 0, opacity: 0.82, scale: 1, duration: 0.62, ease: 'power3.out' },
      2.12
    );
  }

  // 4. Somente DEPOIS que o pontinho para (2.78s), o brilho/raios ao redor dele se desenham
  if (lightRays.length) {
    tl.set(lightRays, { opacity: 1 }, 2.78).to(
      lightRays,
      {
        strokeDashoffset: 0,
        duration: 0.64,
        stagger: 0.14,
        ease: 'power2.out'
      },
      2.78
    );
  }

  // 5. Assinatura discreta (apenas fade, sem deslocamento)
  if (whisper) {
    tl.to(whisper, { opacity: 0.8, duration: 0.5, ease: 'power2.out' }, 3.12);
  }

  // 6. Respiro final para contemplar o símbolo completo e fade suave para a página principal
  tl.call(() => finishIntro(false), null, 3.85);
}

/**
 * Garante que a página volte exatamente ao scroll 0 (topo), sincronizando DOM e Lenis.
 */
export function forceScrollTop() {
  if (typeof window === 'undefined') return;
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  if (document.body) {
    document.body.scrollTop = 0;
  }
  if (smoothScrollController) {
    smoothScrollController.scrollTo(0, { immediate: true, force: true });
  }
  updateReadingProgress();
}

/**
 * Inicializa Lenis, barra de progresso, scroll-spy, abertura e coreografia editorial do álbum.
 */
export function initAlbumMotion() {
  if (typeof window === 'undefined') return;

  forceScrollTop();

  window.addEventListener('scroll', updateReadingProgress, { passive: true });
  window.addEventListener('resize', updateReadingProgress, { passive: true });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      forceScrollTop();
      ScrollTrigger.refresh();
    }
  });
  updateReadingProgress();
  setupSectionSpy();

  if (prefersReducedMotion()) {
    document.documentElement.classList.remove('is-intro-active');
    document.getElementById('intro-splash')?.classList.add('is-done');
    forceScrollTop();
    revealAllImmediately();
    return;
  }

  smoothScrollController = createSmoothScroll({
    duration: 1.05,
    wheelMultiplier: 0.88
  });

  forceScrollTop();
  setupSectionRevealsAndDrawings();
  playIntroSplash(() => {
    setupHeroChoreography();
  });

  window.addEventListener(
    'load',
    () => {
      if (document.documentElement.classList.contains('is-intro-active')) {
        forceScrollTop();
      }
      ScrollTrigger.refresh();
      updateReadingProgress();
    },
    { once: true }
  );
}

/**
 * Redesenha o SVG (.letter-vignette) de uma carta aberta (Livro ou Acordeão).
 * Se a vinheta ainda estiver fora da tela (ex.: rolando a partir do Hero),
 * aguarda ela entrar no viewport para desenhar ao vivo.
 */
export function redrawLetterVignette(container, options = {}) {
  if (!container || prefersReducedMotion()) return;
  const vignette = container.matches('.letter-vignette')
    ? container
    : container.querySelector('.letter-vignette');
  if (!vignette) return;

  if (options.immediate || isElementInFocusZone(vignette)) {
    redrawDrawPaths('.draw-path', {
      scope: vignette,
      duration: options.duration ?? 1.65,
      stagger: options.stagger ?? 0.13,
      ease: 'power1.inOut'
    });
  } else {
    observeDrawOnVisible(vignette, {
      duration: options.duration ?? 1.65,
      stagger: options.stagger ?? 0.13,
      rootMargin: '0px 0px -15% 0px',
      threshold: 0.25
    });
  }
}

/**
 * Prepara/reseta os traços SVG de uma carta ao fechá-la, evitando flash antes do próximo redesenho.
 */
export function prepareLetterVignette(container) {
  if (!container || prefersReducedMotion()) return;
  const vignette = container.matches('.letter-vignette')
    ? container
    : container.querySelector('.letter-vignette');
  if (!vignette) return;
  prepareDrawPaths('.draw-path', vignette);
}

/**
 * Anima suavemente a troca de carta na Sala de Leitura ("folhear página"),
 * interrompendo animações em andamento caso o usuário clique rapidamente.
 * @param {'next' | 'prev' | 'direct'} [direction='direct']
 */
export function animateActiveLetterTransition(direction = 'direct') {
  const sheet = document.getElementById('active-manuscript-sheet');
  if (!sheet || prefersReducedMotion()) return;

  if (activeSheetAnimation) {
    activeSheetAnimation.kill();
    activeSheetAnimation = null;
  }

  const yOffset = direction === 'prev' ? -8 : 8;
  activeSheetAnimation = gsap.fromTo(
    sheet,
    {
      opacity: 0.35,
      y: yOffset,
      filter: 'blur(2px)'
    },
    {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.24,
      ease: 'power2.out',
      clearProps: 'transform,opacity,filter',
      onComplete: () => {
        activeSheetAnimation = null;
      }
    }
  );

  redrawLetterVignette(sheet, { duration: 1.65, stagger: 0.13 });
}

export function pauseSmoothScroll() {
  smoothScrollController?.stop();
}

export function resumeSmoothScroll() {
  smoothScrollController?.start();
}

export function refreshScrollTriggers() {
  if (typeof window === 'undefined' || prefersReducedMotion()) return;
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
    updateReadingProgress();
  });
}

/**
 * Rola suavemente até um elemento, seletor ou posição numérica (ex.: 0) integrando-se ao Lenis.
 */
export function scrollToTarget(target, offset = -92) {
  if (target === 0) {
    if (smoothScrollController) {
      smoothScrollController.scrollTo(0, { duration: 0.95 });
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    }
    return;
  }

  if (!target) return;
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;

  if (smoothScrollController) {
    smoothScrollController.scrollTo(el, { offset, duration: 0.95 });
  } else {
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start'
    });
  }
}
