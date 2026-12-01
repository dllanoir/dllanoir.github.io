/**
 * Biblioteca de Ilustrações Vetoriais Autorais (SVGs)
 * Cada arte carrega os símbolos da história de Diogo & Bethânia.
 */

export const SVG_ILLUSTRATIONS = Object.freeze({
  /** Rosa branca principal da seção "O Começo" */
  storyRose: `
    <svg class="draw-svg illustration-svg" viewBox="0 0 160 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path class="draw-path" d="M81 88c-4 30 13 62-1 98M83 143c-22-2-34-15-37-29 22 0 35 10 37 29Zm3-24c20-4 29-16 31-29-21 3-30 13-31 29Z"/>
      <path class="draw-path" d="M80 91C52 82 38 59 50 40c6-10 17-13 27-9 9-11 25-9 33 1 19 4 26 24 13 37-9 17-26 24-43 22Z"/>
      <path class="draw-path" d="M80 91C59 66 59 45 77 31m3 60c25-18 39-39 30-59M63 42c18-5 40 10 43 25M54 57c12-4 27 0 35 13m-7-22c12-7 23-5 32 0M80 91l-16 5m16-5 15 8"/>
    </svg>
  `,

  /** Símbolo tríplice (Círculo + Rosa Branca + Ponto de Luz) do Aniversário 04.10 — 100% animável em SVG */
  symbolStack: `
    <svg class="draw-svg symbol-stack-svg" viewBox="0 0 220 240" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle class="draw-path" cx="112" cy="148" r="52" transform="rotate(-90 112 148)" stroke-width="1.45" opacity=".52"/>
      <g transform="translate(22, 14)">
        <path class="draw-path" stroke-width="1.5" d="M81 93c-3 37 12 77-1 108M80 142c-26-2-39-17-42-34 25 0 39 12 42 34Zm4-30c22-5 32-18 33-32-22 3-31 15-33 32Z"/>
        <path class="draw-path" stroke-width="1.5" d="M80 95C53 86 41 59 53 38c7-12 20-16 30-10 10-13 29-11 37 2 20 4 28 25 14 41-11 19-29 28-54 24Z"/>
        <path class="draw-path" stroke-width="1.15" opacity=".88" d="M80 95C61 67 62 45 78 31m2 64c25-19 40-40 31-61M63 43c18-5 40 10 43 26M55 59c12-4 27 0 35 13m-7-22c12-7 23-5 32 0"/>
      </g>
      <path class="draw-path" d="M168 43V77M151 60H185" stroke="#eadfbe" stroke-width="1.15" opacity=".78"/>
      <path class="draw-path" d="M159 51L177 69M177 51L159 69" stroke="#e2cb9f" stroke-width="0.9" opacity=".48"/>
      <circle class="draw-path" cx="168" cy="60" r="4" fill="#eadfbe" stroke="#eadfbe" stroke-width="1"/>
    </svg>
  `,

  /** Pôr do sol na Lagoa (Três Meses — 07.10) */
  sunsetLagoa: `
    <svg class="draw-svg illustration-svg" viewBox="0 0 160 140" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path class="draw-path" d="M50 88a30 30 0 0 1 60 0" stroke-width="1.6"/>
      <path class="draw-path" d="M60 88a20 20 0 0 1 40 0" stroke-dasharray="2 3" opacity=".5"/>
      <path class="draw-path" d="M80 50V40M93 52.3l3.4-9.4M67 52.3l-3.4-9.4M106.9 61.1l7-7M53.1 61.1l-7-7M115.7 75l9.4-3.4M44.3 75l-9.4-3.4" opacity=".7"/>
      <path class="draw-path" d="M14 88h132" stroke-width="1.6"/>
      <path class="draw-path" d="M56 97h48M63 105h34M70 113h20M76 121h8" opacity=".55"/>
      <path class="draw-path" d="M18 100c6-3 12-3 18 0s12 3 18 0M106 100c6-3 12-3 18 0s12 3 18 0" opacity=".4"/>
      <path class="draw-path" d="M26 113c5-2.5 10-2.5 15 0s10 2.5 15 0M104 113c5-2.5 10-2.5 15 0s10 2.5 15 0" opacity=".28"/>
      <path class="draw-path" d="M112 28c2.5-2.5 5-2.5 7 0 2-2.5 4.5-2.5 7 0M127 19c1.8-1.8 3.6-1.8 5 0 1.4-1.8 3.2-1.8 5 0" stroke-width="1.1" opacity=".6"/>
    </svg>
  `,

  /** Guarda-chuva (Dois Meses — Faça sol ou faça chuva) */
  umbrellaRain: `
    <svg class="draw-svg illustration-svg" viewBox="0 0 160 150" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path class="draw-path" d="M25 77a55 55 0 0 1 110 0c-9-10-18-10-27 0-9-10-19-10-28 0-9-10-18-10-27 0-9-10-19-10-28 0Z"/>
      <path class="draw-path" d="M80 22v-7m0 7C62 35 54 56 53 77m27-55c18 13 26 34 28 55M80 77v44c0 17 24 17 24 0"/>
      <path class="draw-path" d="m28 21-4 8m105 1-4 8M12 93l-4 8m130-4-4 8M49 110l-4 8" opacity=".55"/>
    </svg>
  `,

  /** Sol ao amanhecer / Carta da Bethânia */
  morningSun: `
    <svg class="draw-svg illustration-svg" viewBox="0 0 160 140" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle class="draw-path" cx="80" cy="72" r="24"/>
      <path class="draw-path" d="M80 32v-10M80 122v-10M40 72H30M130 72h-10M51.7 43.7l-7-7M115.3 107.3l-7-7M108.3 43.7l7-7M44.7 107.3l7-7"/>
      <path class="draw-path" d="M22 104c18-6 38-6 58 0s40 6 58 0" opacity=".5"/>
    </svg>
  `,

  /** Duas xícaras / Dias comuns extraordinários (Um Mês — 07.08) */
  ordinaryDaysHeart: `
    <svg class="draw-svg illustration-svg" viewBox="0 0 160 140" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path class="draw-path" d="M80 112C80 112 36 84 36 54c0-14 11-24 24-24 9 0 16 5 20 12 4-7 11-12 20-12 13 0 24 10 24 24 0 30-44 58-44 58Z"/>
      <path class="draw-path" d="M80 22v-8M62 24l-4-6M98 24l4-6" opacity=".55"/>
    </svg>
  `,

  /** Solitário / Ponto de Luz (11.07) */
  solitaireDiamond: `
    <svg class="draw-svg illustration-svg" viewBox="0 0 160 140" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path class="draw-path" d="M80 22 122 62 80 124 38 62 80 22Z"/>
      <path class="draw-path" d="M38 62h84M80 22 65 62l15 62 15-62-15-40Z" opacity=".75"/>
      <path class="draw-path" d="M118 28v14m-7-7h14" opacity=".85"/>
    </svg>
  `,

  /** Alianças / O Círculo do Nosso Infinito (15.07) */
  infinityRings: `
    <svg class="draw-svg illustration-svg" viewBox="0 0 160 120" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle class="draw-path" cx="62" cy="62" r="32"/>
      <circle class="draw-path" cx="98" cy="62" r="32"/>
      <path class="draw-path" d="M40 40c8-7 16-10 25-10M75 88c7 6 15 8 24 8" opacity=".5"/>
    </svg>
  `,

  /** Parceria de Asfalto e Estrada / Quatro Meses (07.11) */
  roadPartnership: `
    <svg class="draw-svg illustration-svg vignette-wide" viewBox="0 0 260 155" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <!-- Estrela / brilho guia no topo -->
      <path class="draw-path" d="M130 9V25M122 17H138" stroke-width="1.35" opacity=".9"/>
      <path d="M125.5 12.5L134.5 21.5M134.5 12.5L125.5 21.5" stroke-width="0.95" opacity=".55"/>

      <!-- Linhas suaves de vento e horizonte -->
      <g stroke-width="0.95" opacity=".45">
        <path d="M36 60H58M44 71H56"/>
        <path d="M202 60H224M204 71H216"/>
        <path d="M30 89H60M200 89H230"/>
      </g>

      <!-- Capacete esquerdo (dele, levemente inclinado ao centro) -->
      <g transform="translate(65, 33) rotate(-3, 30, 30)">
        <path class="draw-path" d="M5 35C4 16 17 4 36 4C50 4 59 12 61 23L40 25C36 25 34 28 34 33C34 38 37 41 42 42L62 43C61 49 57 54 50 55.5L16 54C9 53.5 5 46 5 35Z" stroke-width="1.65"/>
        <path class="draw-path" d="M61 23C64 29 64 37 62 43" stroke-width="1.5"/>
        <path d="M54 27C56 31 56 36 55 39" stroke-width="0.95" opacity=".5"/>
        <circle cx="35" cy="33.5" r="3.6" stroke-width="1.3"/>
        <circle cx="35" cy="33.5" r="1.15" fill="currentColor" stroke="none"/>
        <path d="M10 50.5L54 52" stroke-width="1" opacity=".55"/>
        <path d="M12 24C16 13 26 9 39 9" stroke-width="0.95" opacity=".45"/>
        <path d="M51 48.5H56.5" stroke-width="1.1" opacity=".7"/>
      </g>

      <!-- Capacete direito (dela, apoiado ao lado e voltado para ele) -->
      <g transform="translate(195, 36) scale(-0.94, 0.94) rotate(-4, 30, 30)">
        <path class="draw-path" d="M5 35C4 16 17 4 36 4C50 4 59 12 61 23L40 25C36 25 34 28 34 33C34 38 37 41 42 42L62 43C61 49 57 54 50 55.5L16 54C9 53.5 5 46 5 35Z" stroke-width="1.75"/>
        <path class="draw-path" d="M61 23C64 29 64 37 62 43" stroke-width="1.55"/>
        <path d="M54 27C56 31 56 36 55 39" stroke-width="1" opacity=".5"/>
        <circle cx="35" cy="33.5" r="3.6" stroke-width="1.35"/>
        <circle cx="35" cy="33.5" r="1.2" fill="currentColor" stroke="none"/>
        <path d="M10 50.5L54 52" stroke-width="1.05" opacity=".55"/>
        <path d="M12 24C16 13 26 9 39 9" stroke-width="1" opacity=".45"/>
        <path d="M51 48.5H56.5" stroke-width="1.15" opacity=".7"/>
      </g>

      <!-- Estrada em perspectiva abrindo em curva suave -->
      <path class="draw-path" d="M119 102C112 115 92 129 64 139" stroke-width="1.6"/>
      <path class="draw-path" d="M141 102C148 115 168 129 196 139" stroke-width="1.6"/>
      <path d="M130 103V107M130 113V119M130 125V133M130 139V142" stroke-width="1.15" opacity=".75"/>
      <path d="M52 142H208" stroke-width="0.9" opacity=".4"/>
    </svg>
  `,

  /** Cinco Constelações / Cinco Meses de Luz (07.12 — Arco de dezembro, 5 estrelas ligadas e broto de 5 folhas) */
  fiveMonthsConstellation: `
    <svg class="draw-svg illustration-svg vignette-wide" viewBox="0 0 260 170" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <!-- Arco celeste de dezembro abraçando a constelação -->
      <path class="draw-path" d="M44 108C58 44 108 18 164 26C198 31 224 54 234 86" stroke-width="1.15" opacity=".46"/>
      <path class="draw-path" d="M208 26A18 18 0 1 0 226 48A14 14 0 1 1 208 26Z" stroke-width="1.35" opacity=".88"/>

      <!-- Linha dourada conectando os 5 meses -->
      <path class="draw-path" d="M36 96L82 64L130 82L178 46L222 72" stroke-width="1.3" opacity=".84"/>

      <!-- 5 Estrelas (1 para cada mês: 01 a 05) -->
      <path class="draw-path" d="M36 89V103M29 96H43" stroke-width="1.25" opacity=".85"/>
      <circle cx="36" cy="96" r="2.6" fill="currentColor" stroke="none"/>

      <path class="draw-path" d="M82 56V72M74 64H90" stroke-width="1.3" opacity=".88"/>
      <circle cx="82" cy="64" r="2.8" fill="currentColor" stroke="none"/>

      <path class="draw-path" d="M130 74V90M122 82H138" stroke-width="1.3" opacity=".9"/>
      <circle cx="130" cy="82" r="3" fill="currentColor" stroke="none"/>

      <path class="draw-path" d="M178 38V54M170 46H186" stroke-width="1.35" opacity=".92"/>
      <circle cx="178" cy="46" r="3.1" fill="currentColor" stroke="none"/>

      <!-- 5ª Estrela em destaque (Dezembro / 05 Meses) -->
      <path class="draw-path" d="M222 61V83M211 72H233" stroke-width="1.5"/>
      <path class="draw-path" d="M215 65L229 79M229 65L215 79" stroke-width="0.95" opacity=".62"/>
      <circle cx="222" cy="72" r="3.8" fill="currentColor" stroke="none"/>

      <!-- Broto botânico de 5 folhas na base (ecoando a rosa branca e as plantinhas) -->
      <path class="draw-path" d="M130 156C130 136 130 120 130 108" stroke-width="1.35" opacity=".85"/>
      <path class="draw-path" d="M130 144C116 142 108 134 107 125C118 126 126 133 130 144Z" stroke-width="1.2" opacity=".78"/>
      <path class="draw-path" d="M130 140C144 138 152 130 153 121C142 122 134 129 130 140Z" stroke-width="1.2" opacity=".78"/>
      <path class="draw-path" d="M130 128C118 125 113 118 114 110C123 113 128 119 130 128Z" stroke-width="1.15" opacity=".82"/>
      <path class="draw-path" d="M130 124C142 121 147 114 146 106C137 109 132 115 130 124Z" stroke-width="1.15" opacity=".82"/>
      <path class="draw-path" d="M130 112C125 104 126 98 130 94C134 98 135 104 130 112Z" stroke-width="1.2" opacity=".9"/>
      <path d="M78 158H182" stroke-width="0.85" opacity=".35"/>
    </svg>
  `,

  /** Sol, chuva e escolha de ficar / Carta da Bethânia — O Desafio do quarto mês (26.11) */
  chosenStay: `
    <svg class="draw-svg illustration-svg vignette-wide" viewBox="0 0 220 132" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <!-- Estrela guia acima da flor -->
      <path class="draw-path" d="M110 10V22M104 16H116" stroke-width="1.2" opacity=".82"/>

      <!-- Nuvem suave e chuva à esquerda (tempestade) -->
      <path class="draw-path" d="M40 58C40 50 48 45 56 47C60 40 72 40 76 48C83 48 88 53 87 60C87 65 82 68 76 68H48C43 68 40 64 40 58Z" stroke-width="1.45" opacity=".82"/>
      <path class="draw-path" d="M50 75L46 84M62 77L58 86M74 75L70 84" stroke-width="1.15" opacity=".55"/>

      <!-- Rosa-coração central (a escolha de ficar e não soltar a mão) -->
      <path class="draw-path" d="M110 98C110 84 110 72 110 58" stroke-width="1.5"/>
      <path class="draw-path" d="M110 84C98 82 91 75 90 68C101 68 108 74 110 84Z" stroke-width="1.35" opacity=".88"/>
      <path class="draw-path" d="M110 77C122 75 129 68 130 61C119 61 112 67 110 77Z" stroke-width="1.35" opacity=".88"/>
      <path class="draw-path" d="M110 58C95 51 91 37 99 30C104 26 108 29 110 33C112 29 116 26 121 30C129 37 125 51 110 58Z" stroke-width="1.55"/>
      <path class="draw-path" d="M104 42C107 37 113 37 116 42C116 47 110 50 107 47" stroke-width="1.15" opacity=".78"/>

      <!-- Sol sereno à direita -->
      <circle class="draw-path" cx="162" cy="54" r="14" stroke-width="1.45"/>
      <path class="draw-path" d="M162 28V34M162 74V80M182 54H188M136 54H142M176 40L180 36M148 68L144 72M176 68L180 72M148 40L144 36" stroke-width="1.15" opacity=".68"/>

      <!-- Arco do caminho comum abaixo -->
      <path class="draw-path" d="M34 108Q110 88 186 108" stroke-width="1.35" opacity=".55"/>
    </svg>
  `
});

/** Ícones dos marcos da Linha do Tempo (24x24) */
export const TIMELINE_ICONS = Object.freeze({
  rose: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 13c-5-1-8-5-5-8 1-2 4-2 5-1 2-2 5-1 6 1 2 4-1 7-6 8Zm0 0v8m0-5c-3 0-5-2-5-4 3 0 5 1 5 4Zm0 2c3 0 5-2 5-4-3 0-5 1-5 4M9 6c3-1 6 2 6 4M8 9c2-1 4 0 5 2"/></svg>`,
  message: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3 3 10l7 3 3 8 8-18ZM10 13 21 3"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 5c-2-2-6-1-8 2-2-3-6-4-8-2-5 5 2 10 8 15 6-5 13-10 8-15Z"/></svg>`,
  diamond: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="m4 9 4-5h8l4 5-8 12L4 9Zm0 0h16M8 4l4 17 4-17M8 4l4 5 4-5"/></svg>`,
  rings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.5" cy="13" r="6"/><circle cx="15.5" cy="13" r="6"/></svg>`,
  letter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7m-18 12 6-6m12 6-6-6"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M4 10h16m-9 4 1-1v5m-2 0h4"/></svg>`,
  umbrella: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 18 0c-2-2-4-2-6 0-2-2-4-2-6 0-2-2-4-2-6 0Zm9 0v7c0 4 5 4 5 0M12 3V1m0 2c-2 2-3 5-3 9m3-9c2 2 3 5 3 9"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  helmet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14C3 7.5 7.5 4 13 4c4.5 0 7.5 2.5 8 6.5l-7 .7c-1.3 0-2 1-2 2.4 0 1.4.8 2.3 2.2 2.4l6.8.4c-.3 2-1.8 3.6-4 3.6H6.5C4.2 20 3 17.6 3 14Z"/><path d="M21 10.5c.8 1.8.8 4 0 5.9"/><circle cx="11.8" cy="13.6" r="1.2"/></svg>`,
  constellation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16 9 10 14 13 20 6"/><circle cx="4" cy="16" r="1.5" fill="currentColor"/><circle cx="9" cy="10" r="1.5" fill="currentColor"/><circle cx="14" cy="13" r="1.5" fill="currentColor"/><circle cx="20" cy="6" r="1.8" fill="currentColor"/></svg>`
});

/** Ícones micro-vetoriais editoriais para a interface (substituindo emojis) */
export const UI_ICONS = Object.freeze({
  book: `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/></svg>`,
  album: `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18"/></svg>`,
  clock: `<svg class="ui-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  music: `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  sun: `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  play: `<svg class="ui-icon" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
  pause: `<svg class="ui-icon" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`,
  heartOutline: `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  heartFilled: `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  sparkle: `<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 1.9 5.8L19.7 10.7l-5.8 1.9L12 18.4l-1.9-5.8-5.8-1.9 5.8-1.9L12 3Z"/><path d="M19 3v4M17 5h4"/></svg>`
});
