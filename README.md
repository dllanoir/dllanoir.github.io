# Diogo & Bethânia — O Universo em Detalhes (v3.0)

Livro-arte interativo, memorial afetivo e experiência cinematográfica de **Diogo Leonardo & Bethânia Melquiades**, projetado sob **Clean Frontend Architecture** com **Vite**, **GSAP + ScrollTrigger**, **Lenis** e **GitHub Actions** para hospedagem no **GitHub Pages**.

---

## Destaques da v3.0

1. **Motor de Movimento Compartilhado (`GSAP + ScrollTrigger + Lenis`)**:
   - Empacotado via `npm` em um chunk dedicado (`vendor-motion`) compartilhado entre o álbum principal e `/birthday/`, eliminando CDNs externas e respeitando automaticamente `prefers-reduced-motion`.
   - Abertura coreografada do Hero, parallax sutil na Polaroid principal, ilustrações `.draw-path` desenhadas no scroll com comprimento vetorial real (`getTotalLength()`), linha de progresso viva na Linha do Tempo e barra de leitura em `scaleX` (zero layout thrashing).
2. **Reintegração do Especial `/birthday/` (`04.10`)**:
   - Exposto como **Capítulo Especial** nos Destaques (`#destaque`) e na Linha do Tempo (`#caminho`), mantendo sua estética noturna cinematográfica com **cortina de transição suave** (`transition.service.js`) na ida e na volta ao álbum.
3. **Atmosfera Editorial & Novos Recursos**:
   - Textura tátil de papel algodão / grão cinematográfico e aura quente no modo **Noite & Luz de Velas**, com sincronização automática de `<meta name="theme-color">`.
   - **Capítulo em Destaque Dinâmico**: seleciona automaticamente o marco/carta mais recente (`getFeaturedSpotlights()` e `getLatestLetter()`), pronto para a chegada dos **5 Meses (`07/12/2026`)** sem precisar alterar views.
   - **Lembrança ao Acaso**: sorteia e abre uma fotografia no Lightbox sem repetir a foto atual.
   - **Toasts Editoriais Discretos**: feedback não bloqueante (`aria-live="polite"`) ao favoritar memórias, alternar atmosfera, tocar a trilha ou sortear uma lembrança.
   - **Migração Transparente (`v2 → v3`)**: favoritos e preferências salvos no `localStorage` na v2 são migrados automaticamente para a v3 sem perda de dados.
4. **Higiene Mobile-Native**:
   - `viewport-fit=cover` com `env(safe-area-inset-*)`, `:hover` protegido por `@media (hover: hover) and (pointer: fine)`, feedback `:active` imediato (`scale(0.97)`), `touch-action: manipulation` e busca com `16px` em telas touch para evitar zoom acidental no iOS Safari.

---

## Estrutura Arquitetural

```text
├── .github/workflows/
│   ├── deploy.yml                # Pipeline oficial de Build & Deploy no GitHub Pages
│   └── ci.yml                    # Validação de testes e build em Pull Requests
├── birthday/                     # Experiência cinematográfica 04.10 (17 cenas, usa src/services/)
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── public/                       # Arquivos estáticos copiados diretamente para dist/
│   ├── .nojekyll                 # Garante bypass do Jekyll no GitHub Pages
│   ├── favicon.svg
│   └── assets/                   # 57 fotos (480w WebP, 960w WebP, JPG), logo e trilha.mp3
├── src/
│   ├── config/                   # Constantes de domínio, THEME_COLORS e configuração (v3.0.0)
│   ├── domain/                   # Dados puros (capítulos dinâmicos, linha do tempo, 10 cartas, 57 fotos)
│   ├── services/                 # motion.service (GSAP/Lenis), transition.service, audio e storage v2->v3
│   ├── styles/                   # Design Tokens, Reset mobile-native, Layout, Componentes e Animações
│   ├── ui/
│   │   ├── components/           # Lightbox Cinema + Vitrola e Toast Editorial
│   │   ├── controllers/          # events.controller.js e motion.controller.js
│   │   ├── views/                # Header, Hero, Destaques, História, Timeline, Cartas e Galeria
│   │   └── state.js              # Store reativa Pub/Sub
│   ├── utils/                    # Data/hora (America/Sao_Paulo), texto/XSS e biblioteca SVG
│   └── main.js                   # Orquestrador enxuto da aplicação principal
├── tests/
│   └── verify-project.mjs        # Suíte automatizada de verificação de integridade (11 checagens)
├── index.html                    # Template principal
├── vite.config.js                # Bundler multi-page com base './' e chunk vendor-motion
└── package.json
```

---

## Como Adicionar o Próximo Capítulo (ex.: 5 Meses em `07/12/2026`)

Na v3.0, as views de Hero, Destaques e Sala de Leitura são orientadas a dados:
1. Adicione a nova carta no topo de `LETTERS_DATA` em `src/domain/letters.data.js` com `isLatest: true` (e remova `isLatest` da anterior).
2. Adicione o novo destaque em `CHAPTER_SPOTLIGHTS` em `src/domain/story.data.js` com `isLatest: true` e `isoDate: '2026-12-07'`.
3. Adicione o novo marco em `TIMELINE_ITEMS` em `src/domain/timeline.data.js`.
4. Rode `npm test && npm run build`.

---

## Como Executar Localmente

```bash
# 1. Instalar dependências
npm install

# 2. Executar suíte de testes de integridade
npm test

# 3. Iniciar servidor de desenvolvimento (Vite)
npm run dev

# 4. Gerar build de produção em dist/
npm run build
```
