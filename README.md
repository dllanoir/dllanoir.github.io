# Diogo & Bethânia — O Universo em Detalhes (v2.0)

Livro-arte interativo, memorial afetivo e experiência cinematográfica de **Diogo Leonardo & Bethânia Melquiades**, projetado sob **Clean Frontend Architecture** com **Vite** e **GitHub Actions** para hospedagem no **GitHub Pages**.

---

## Destaques da Nova Geração (v2.0)

1. **Livro-Arte Editorial & Cinematográfico Unificado**:
   - Alternância instantânea entre duas atmosferas: **Papel Algodão (`paper`)** e **Noite & Luz de Velas (`night`)**.
   - **Cápsula do Tempo Ao Vivo** no fuso de São Paulo (`America/Sao_Paulo`): anos, meses, dias, horas, minutos e segundos desde `07/07/2026`, além de dias desde a primeira rosa branca (`12/06/2026`) e contagem para o próximo mesversário.
2. **Acervo Consolidado**:
   - **Painel Duplo de Destaques**: Capítulo de **3 Meses (`07/10/2026`)** + **Especial de Aniversário (`04/10/2026`)**.
   - **A História (`01 / O Começo`)**: *"Tudo começou com uma rosa branca"* com ilustração vetorial autoral.
   - **A Linha do Tempo (`02 / As Lembranças`)**: Todos os **10 marcos** cronológicos (`12/06/2026` a `07/10/2026`).
   - **Sala de Leitura (`03 / Palavras que Ficam`)**: Todas as **7 cartas completas** (*Três Meses*, *Aniversário 04.10*, *Dois Meses*, *Carta da Bethânia*, *Um Mês*, *Carta das Alianças* e *Carta do Solitário*) com alternância entre **Modo Livro Editorial** e **Modo Álbum Acordeão**.
   - **Galeria Curada (`04 / O que a Gente Guarda`)**: Todas as **32 fotografias** (`momento-1` a `momento-32`) com filtros por coleção temática, busca em tempo real, favoritos salvos localmente (`♡`) e **Lightbox Cinema com Slideshow Musical**.
   - **Vitrola Flutuante Persistente**: Mini-player de áudio integrado (`assets/trilha.mp3`) com vinil animado e equalizador.
   - **Rota Cinematográfica `/birthday/`**: Experiência de 17 cenas interativas com GSAP + ScrollTrigger + Lenis integrada ao build multi-page do Vite.

---

## Estrutura Arquitetural

```text
├── .github/workflows/
│   ├── deploy.yml                # Pipeline oficial de Build & Deploy no GitHub Pages
│   └── ci.yml                    # Validação de testes e build em Pull Requests
├── birthday/                     # Experiência cinematográfica multi-page (04.10)
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── public/                       # Arquivos estáticos copiados diretamente para dist/
│   ├── favicon.svg
│   └── assets/                   # 32 fotos (480w WebP, 960w WebP, JPG), logo e trilha.mp3
├── src/
│   ├── config/                   # Constantes de domínio e configuração de ambiente
│   ├── domain/                   # Dados desacoplados (história, linha do tempo, 7 cartas, 32 fotos)
│   ├── services/                 # Persistência (localStorage) e serviço de áudio (trilha.mp3)
│   ├── styles/                   # Design Tokens, Reset, Layout, Componentes e Animações
│   ├── ui/                       # Store reativa (state.js), Views e Componentes (Lightbox/Vitrola)
│   ├── utils/                    # Funções puras de data/hora, texto/XSS e biblioteca SVG
│   └── main.js                   # Ponto de entrada da aplicação principal
├── tests/
│   └── verify-project.mjs        # Suíte automatizada de verificação de integridade
├── index.html                    # Template principal
├── vite.config.js                # Bundler multi-page com base './'
└── package.json
```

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
