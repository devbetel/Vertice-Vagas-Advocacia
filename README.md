# Vértice & Vargas Advocacia — site conceitual

Site institucional **one-page** para um escritório de advocacia **fictício** de Direito Empresarial e Contratos em São Paulo/SP. O visual é editorial e noturno (tinta, marfim e latão), com animação em três camadas independentes e conteúdo em português do Brasil.

> **Projeto conceitual para fins de portfólio. Marca, pessoas e dados são fictícios.**
> O formulário de contato é simulado no navegador: nenhum dado sai da máquina de quem visita, e não há backend, banco de dados ou APIs externas.

---

## Stack

| Camada             | Escolha                                                                        |
| ------------------ | ------------------------------------------------------------------------------ |
| Base               | React 19 + Vite 8 + TypeScript                                                 |
| Estilo             | Tailwind CSS v4 com tokens em `@theme` (`src/index.css`), sem biblioteca de UI |
| Animação principal | Motion (`motion/react`) — só no hero, no fio de progresso e no `§`             |
| Reveal em seções   | AOS 2.3.4 (`aos` + `@types/aos` + `aos/dist/aos.css`)                          |
| Reveal próprio     | `IntersectionObserver` + `requestAnimationFrame` sem biblioteca                |
| Ícones             | `lucide-react` (decorativos, sempre `aria-hidden`)                             |
| Utilitários        | `clsx` + `tailwind-merge` (`cn`)                                               |
| Tipografia         | Google Fonts: Instrument Serif, Inter Tight, JetBrains Mono (`display=swap`)   |

**Versões e decisão sobre o TypeScript:** o template do Vite trouxe TypeScript 7 e `oxlint`; o pacote `typescript-eslint` usado na configuração de lint ainda não suporta o TS 7, então o projeto fixou **TypeScript `~6.0.3`**, trocou o lint por **ESLint 10** (flat config) + **Prettier 3** e instalou com `--legacy-peer-deps` (todas as dependências estão listadas no `package.json`; não há peer dependency real conflitante). O `tsconfig.app.json` usa `strict: true` e o `tsconfig.json` raiz apenas referencia `tsconfig.app.json` e `tsconfig.node.json` (project references, sem `include` próprio).

> **Deploy:** o projeto é 100% Vite (não há Next.js). O `vercel.json` na raiz fixa `framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"` e `installCommand: "npm install --legacy-peer-deps"`. O pacote `next` **não** faz parte das dependências — mantê-lo em `package.json` faz a Vercel detectar um projeto Next.js e falhar com `[NEXT_OUTPUT_DIR_MISSING]` ao procurar `.next/`. Na Vercel, o preset de framework deve ser **Vite**, com diretório de saída `dist` e comando de instalação `npm install --legacy-peer-deps` (o `vercel.json` já cobre isso; se o painel do projeto tiver "Framework Preset = Next.js" salvo, troque para Vite ou deixe em "Other" com Output Directory `dist`).

---

## Como rodar

```bash
cd vertice-vargas

# 1. Dependências (o --legacy-peer-deps evita o conflito de peer do typescript-eslint com o TS 6)
npm install --legacy-peer-deps

# 2. Desenvolvimento
npm run dev

# 3. Produção
npm run build      # tsc -b && vite build
npm run preview    # serve a pasta dist/
```

Scripts auxiliares:

| Script                 | O que faz                                                                    |
| ---------------------- | ---------------------------------------------------------------------------- |
| `npm run lint`         | ESLint (`no-explicit-any`, `consistent-type-imports`, hooks etc.)            |
| `npm run format`       | Prettier em todo o projeto                                                   |
| `npm run format:check` | Confere a formatação sem alterar arquivos                                    |
| `npm run og`           | Regenera `public/og-vertice-vargas.jpg` (1200×630) com Playwright + Chromium |

> **Pré-requisitos opcionais do `npm run og`:** Python 3 com `playwright` e o Chromium do Playwright instalados (`pip install playwright && playwright install chromium`). O script baixa as fontes do Google Fonts durante a geração; a imagem final já está versionada em `public/` e em `dist/` após o build.

---

## Estrutura de arquivos

```
vertice-vargas/
├── index.html                      # SEO, Open Graph/Twitter, JSON-LD LegalService, fontes
├── vercel.json                     # deploy Vercel: framework vite, build npm run build, saída dist
├── public/
│   ├── favicon.svg                 # quadrado tinta + "§" em latão (Instrument Serif em path)
│   ├── og-vertice-vargas.jpg       # imagem OG 1200×630 (gerada por scripts/generate_og.py)
│   ├── image.jpg                   # placa fotográfica ilustrativa — Atuação 01 (1200×675)
│   ├── imagem-2.jpeg               # placa fotográfica ilustrativa — Atuação 02 (860×570)
│   ├── image-3.jpg                 # placa fotográfica ilustrativa — Método 01 (1500×999)
│   └── image-4.jpg                 # placa fotográfica ilustrativa — Método 02 (744×391)
├── scripts/
│   └── generate_og.py              # gera a imagem OG com HTML tipográfico + Playwright
├── src/
│   ├── main.tsx                    # bootstrap do React
│   ├── App.tsx                     # composição das seções + skip-link + grão
│   ├── index.css                   # tema Tailwind v4, utilitários, keyframes, reduced-motion
│   ├── data/
│   │   └── content.ts              # todo o texto do site (PT-BR), tipado com "as const"
│   ├── utils/
│   │   ├── cn.ts                   # clsx + tailwind-merge
│   │   └── format.ts               # máscara de telefone brasileiro
│   ├── hooks/
│   │   ├── useFocusTrap.ts         # prende o foco em diálogos, Esc, devolve foco ao gatilho
│   │   ├── useLockBodyScroll.ts    # trava o scroll do body com diálogo aberto
│   │   ├── useMediaQuery.ts        # media query reativa (useSyncExternalStore)
│   │   ├── usePrefersReducedMotion.ts
│   │   └── useScrolled.ts          # true após N pixels de scroll (header)
│   └── components/
│       ├── motion/
│       │   ├── AosProvider.tsx     # AOS.init único (once, 700ms, offset 80, reduced-motion)
│       │   ├── ScrollProgress.tsx  # "o fio da cláusula": linha de latão 2px no topo (Motion)
│       │   ├── ScrollWordReveal.tsx# manifesto palavra por palavra (IO + rAF)
│       │   └── CountUp.tsx         # contagem dos números do Panorama (rAF, easeOutExpo)
│       ├── layout/
│       │   ├── Header.tsx          # header fixo 72px + menu mobile em portal
│       │   └── Footer.tsx          # rodapé em 4 colunas + linha legal
│       ├── ui/
│       │   ├── Logo.tsx            # logotipo textual "Vértice & Vargas Advocacia"
│       │   ├── SectionHeading.tsx  # eyebrow + h2 + intro (tom tinta ou papel)
│       │   ├── SectionRule.tsx     # divisor fino (o fio da cláusula entre seções)
│       │   ├── Modal.tsx           # diálogo acessível em portal (usado em Leituras)
│       │   ├── PhotoPlate.tsx      # placa fotográfica editorial (tratamento, cantos, legenda, selo)
│       │   └── ContactForm.tsx     # formulário validado + envio simulado (800ms)
│       └── sections/
│           ├── Hero.tsx            # 100dvh, entrada Motion, § gigante com paralaxe
│           ├── Manifesto.tsx       # seção alta (~220vh) com texto sticky
│           ├── Practice.tsx        # Atuação: 2 placas fotográficas + 4 áreas em acordeão
│           ├── Panorama.tsx        # único bloco claro (papel): dados do CNJ
│           ├── Method.tsx          # Método: 2 placas fotográficas + cartões sticky (CSS puro)
│           ├── Partners.tsx        # Sócios: retratos tipográficos 4:5 (monogramas)
│           ├── Insights.tsx        # Leituras: 3 artigos ilustrativos + modal
│           ├── Faq.tsx             # Dúvidas frequentes: acordeão acessível
│           ├── Contact.tsx         # Contato: dados fictícios + formulário
│           └── FinalCta.tsx        # faixa de CTA final "Antes do próximo contrato…"
├── package.json
├── vite.config.ts
├── eslint.config.js
├── .prettierrc.json / .prettierignore / .gitignore
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
└── README.md
```

---

## A página, seção por seção

1. **Header fixo (72px)** — logotipo textual, navegação âncora (Atuação, Método, Panorama, Sócios, Contato) e pill "Agendar conversa". Transparente sobre o hero; após 24px de rolagem ganha fundo `bg-ink/80` + `backdrop-blur-md` + borda inferior `border-brass/15`. No mobile (< 1024px), o botão hambúrguer abre um diálogo em portal com foco preso, `Esc`, trava de rolagem e fechamento ao clicar em qualquer link ou ao cruzar 1024px.
2. **Hero (100vh com fallback, 100dvh, mínimo 680px)** — eyebrow "Direito empresarial e contratos · São Paulo", H1 "Decisões que não esperam, / contratos que sustentam." (2ª linha em itálico marfim 72%), subtítulo limitado a 42ch, CTA primário "Agendar conversa" (`#contato`) e link fantasma "Conhecer a atuação" (`#atuacao`), índice das áreas e inscrição fictícia. O `§` gigante em contorno de latão fica à direita, atrás do texto.
3. **Manifesto** — trilha de `220vh` no desktop (≥ 769px) com o parágrafo sticky; cada palavra vai de 18% a 100% de opacidade conforme o scroll, com itálico em "improvável" e "imprevisto". Em telas ≤ 768px o bloco é fluido, sem a trilha alta. Abaixo, três bullets.
4. **Atuação** — "Quatro frentes, uma leitura de negócio." Abre com duas placas fotográficas ilustrativas (tratamento de cor sóbrio, moldura e cantos em latão, selo "Imagem ilustrativa" e legenda sobre gradiente) em composição assimétrica 7/5 alinhada pela base no desktop. Em seguida, a lista editorial 01–04: cada linha é um `<button>` com `aria-expanded`/`aria-controls` que expande descrição e temas em um painel `role="region"` (um aberto por vez). No desktop, hover/focus revela o teaser de uma linha e destaca o índice em latão.
5. **Panorama em números** — único bloco claro (`#EFE9DB`, texto tinta). Dados públicos do **CNJ — Justiça em Números 2026** (ano-base 2025): 75,5 milhões de processos em tramitação, 40,9 milhões de casos novos e 62,6% de taxa de congestionamento, com link para a fonte oficial.
6. **Método** — "Como trabalhamos." Título sticky à esquerda; à direita, duas placas fotográficas ilustrativas em duas colunas iguais (3:2) abrem a coluna e, abaixo, quatro cartões altos empilham com `position: sticky` (top `96px + i×16px`) e leve escala de profundidade (0.98 → 1). Empilhamento 100% CSS.
7. **Sócios** — três perfis fictícios com retratos tipográficos 4:5 (monogramas HV, RV e CM em Instrument Serif sobre tinta, moldura e cantos em latão), função, inscrição fictícia e mini bio.
8. **Leituras** — três artigos ilustrativos com categoria em mono, título, resumo e "Ler (exemplo)". O botão abre um modal acessível com dois parágrafos fictícios e o aviso de conteúdo ilustrativo.
9. **Dúvidas frequentes** — acordeão acessível com 5 perguntas; a primeira já vem aberta.
10. **Contato** — dados fictícios à esquerda e, à direita, o formulário "Solicite um contato": validação em tempo real após blur ou tentativa de envio (`aria-invalid` + `aria-describedby`), máscara de telefone, estado "Enviando..." por ~800ms e painel de sucesso inline com resumo dos dados. Nenhum dado sai do navegador.
11. **CTA final e rodapé** — faixa com "Antes do próximo contrato, uma conversa." e botão "Agendar conversa"; rodapé em 4 colunas (marca, navegação, contato, registro fictício) e linha final com copyright, aviso de projeto conceitual e crédito "Dados: CNJ — Justiça em Números 2026".

---

## Mapa de animação — três camadas que nunca se sobrepõem

Regra seguida em todo o projeto: **cada elemento usa um único sistema de animação**. Nenhum nó recebe `data-aos` e componente Motion/reveal próprio ao mesmo tempo.

### A) Motion (`motion/react`) — hero, fio de progresso e `§`

| Onde                 | Como                                                                                                                                                                                                                                                                                                     |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ScrollProgress.tsx` | `useScroll()` + `useSpring({ stiffness: 90, damping: 24 })` → `scaleX` de 0 a 1, `origin-left`, 2px de altura, latão, `fixed top-0`, `z-[60]`. Com `prefers-reduced-motion`, usa o progresso direto (sem mola).                                                                                          |
| `Hero.tsx` — entrada | `containerVariants` com `delayChildren: 0.1` e `staggerChildren: 0.12`: eyebrow → linhas do H1 (máscara `overflow: hidden`, `y: 112% → 0%`, 0.9s, `cubic-bezier(0.22, 1, 0.36, 1)`) → subtítulo (0.7s) → CTAs → rodapé do hero. Conclui em ~1.4s. Com reduced-motion, `initial={false}` (sem transição). |
| `Hero.tsx` — `§`     | `useScroll` + `useTransform` ligando o scroll a `translateY(0 → −60px)` e opacidade `0.16 → 0.07`. Desligado em touch/coarse pointer (`(hover: hover) and (pointer: fine)`) e com reduced-motion.                                                                                                        |

O header não usa Motion: alterna classes CSS com o hook `useScrolled(24)`. Não há `whileInView` do Motion em nenhum lugar.

### B) AOS 2.3.4 — seções abaixo da dobra

`AosProvider.tsx` chama `AOS.init({ once: true, duration: 700, offset: 80, easing: 'ease-out-cubic', disable: () => prefers-reduced-motion })` uma única vez (protegido contra o duplo efeito do StrictMode) e importa `aos/dist/aos.css`. `data-aos="fade-up"` em **16 elementos**, todos com delays múltiplos de 50–120ms (máximo 200ms):

| Seção              | Elementos com AOS                    | Delays        |
| ------------------ | ------------------------------------ | ------------- |
| Atuação            | cabeçalho + 2 placas fotográficas    | 0 / 0 / 120   |
| Sócios             | cabeçalho + 3 cartões de perfil      | 0 / 100 / 200 |
| Leituras           | cabeçalho + 3 cartões de artigo      | 0 / 100 / 200 |
| Dúvidas frequentes | coluna do título + bloco da lista    | 0 / 100       |
| Contato            | coluna de dados + card do formulário | 0 / 150       |
| CTA final          | bloco de conteúdo                    | 0             |

**Sem AOS:** hero, manifesto, panorama, método (cartões sticky), contadores, fio de progresso, `§`, campos do formulário, rodapé e menu mobile. O máximo de elementos `[data-aos]` visíveis ao mesmo tempo em qualquer ponto da rolagem é 6 (limite pedido: ~12).

### C) Reveal próprio (sem biblioteca) e CSS puro

| Onde                                     | Como                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ScrollWordReveal.tsx` (Manifesto)       | Um `IntersectionObserver` liga/desliga os listeners de scroll só enquanto a trilha está visível; `requestAnimationFrame` calcula o progresso (desktop: `-track.top / (track.height − viewport)`; mobile: janela fluida) e mapeia cada palavra de 0.18 a 1 em sequência. Em `prefers-reduced-motion`, todas as palavras ficam em 1 e a trilha vira bloco fluido. Cleanup completo (rAF, listeners, observer).                                                                                                                                           |
| `CountUp.tsx` (Panorama)                 | `IntersectionObserver` com `threshold: 0.4` dispara uma única vez; `requestAnimationFrame` com `easeOutExpo` em 1.4s formata em `pt-BR` (`Intl.NumberFormat`, 1 casa decimal → 75,5 / 40,9 / 62,6). `tabular-nums` evita CLS; leitores de tela recebem o valor final via `.sr-only`, o número animado é `aria-hidden`. Reduced-motion mostra o valor final direto.                                                                                                                                                                                     |
| Microinterações CSS                      | Botões com hover `scale(1.02)` (≤ 1.03) e `:active scale(0.97)`; seta `↗` em círculo (`.arrow-chip`) que gira e desloca 2px no hover/focus do grupo; sublinhados que crescem da esquerda (`.nav-link`, `.link-underline`, `.ghost-link`); transições de 150–250ms. Nada de pulso, flutuação, shimmer ou marquee. Placas fotográficas (`.photo-plate-img` / `.photo-plate-shade`) clareiam e ganham `scale(1.045)` no hover com ponteiro fino; cartões de sócios ganham brilho radial de latão no rodapé; artigos de Leituras acendem a borda superior. |
| Método (sticky stacking)                 | 100% CSS: `.method-card` é o próprio `<li>` flex item com `position: sticky`, `top: calc(96px + var(--stack-index) × 16px)` e `transform: scale(var(--stack-scale))`. Um espaçador `li` invisível (`30vh`, só em `lg`) mantém o 4º cartão fixo por mais tempo antes da saída conjunta.                                                                                                                                                                                                                                                                 |
| Acordeões (Atuação e Dúvidas)            | `grid-template-rows: 0fr → 1fr` com transição; `inert` quando fechado.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Modal, menu mobile e estados interativos | Keyframes próprios de fade/deslize (`dialog-overlay`, `dialog-panel`, `menu-overlay`, `menu-content`), ícones `Plus` que rotacionam 45°, campos com foco/erro em latão e `danger-line`.                                                                                                                                                                                                                                                                                                                                                                |

### `prefers-reduced-motion`

- AOS desabilitado no `disable` do `AOS.init` e, por CSS, todo `[data-aos]` fica visível e sem transform.
- Motion: hero sem transição (`initial={false}`), `§` sem paralaxe, fio de progresso sem mola.
- `ScrollWordReveal` e `CountUp` vão direto ao estado final; `.reveal-track` vira bloco fluido (sem `220vh`).
- CSS global zera animações/transições, força visibilidade de `.reveal-word`, `.practice-teaser` e `.collapse-inner`, remove a transição dos acordeões, desliga o zoom/filtro animado das placas fotográficas (`.photo-plate-img` fica com filtro fixo mais suave e sem `scale`) e troca `scroll-behavior` para `auto`.

---

## Acessibilidade

- `lang="pt-BR"`, skip-link "Ir para o conteúdo" como primeiro elemento focável, `main#conteudo` focável.
- Um único `h1`; hierarquia `h1 → h2 (seções) → h3 (itens/cartões/perguntas) → h4 (só no título do sucesso do formulário)`.
- Header, nav, main, section (todas com `aria-labelledby` ou `id`) e footer como landmarks; `address` no rodapé e no contato.
- Foco visível em latão (2px, offset 3px) em fundo tinta; sobre o papel do Panorama o anel de foco passa a tinta para manter contraste.
- Acordeões com `aria-expanded`, `aria-controls`, `role="region"`, `aria-labelledby` e `inert` quando fechados; conteúdo aberto/fechado com altura animada.
- Modal e menu mobile: portal no `body`, `role="dialog"`, `aria-modal="true"`, foco inicial no botão fechar, foco preso (Tab/Shift+Tab), `Esc` e clique no backdrop fecham, rolagem do body travada e foco devolvido ao gatilho (inclusive no fechamento por backdrop, com `preventDefault` no `mousedown`).
- Formulário: `<label>` para todos os campos, `required`, `aria-invalid` e `aria-describedby` somente quando há erro, foco no primeiro campo inválido, `aria-busy` durante o envio, `role="status"` no sucesso, título do sucesso focado programaticamente e botão "Enviar outra solicitação" que restaura o formulário e foca o campo Nome.
- Contraste: texto secundário em `ivory/65–70` sobre tinta e `ink/65–70` sobre papel; latão só como acento, linha, ícone ou texto mono em caixa alta com contraste suficiente, nunca em textos corridos pequenos.
- Ícones decorativos sempre `aria-hidden="true"`; botões com `type` explícito.

## SEO

- `<title>` exato: "Vértice & Vargas Advocacia — Direito Empresarial e Contratos em São Paulo | Projeto conceitual".
- `meta description` com 158 caracteres; `meta name="theme-color" content="#0C0D0B"`; `color-scheme` escuro.
- Open Graph e Twitter Card completos (`og:title`, `og:description`, `og:image` 1200×630, `og:image:alt`, `og:url`, `og:locale`), `canonical` e favicon SVG com o `§`.
- JSON-LD `LegalService` com nome, descrição, `disambiguatingDescription` ("Projeto conceitual para fins de portfólio…"), endereço, telefone, e-mail, inscrição fictícia, fundadores, colaboradora e catálogo com as 4 áreas de atuação. Todos os dados são fictícios e o domínio usa `.example`.
- `public/og-vertice-vargas.jpg` (1200×630) é gerada por `scripts/generate_og.py` com HTML tipográfico (mesma paleta, fontes e o `§` em contorno) fotografado por Playwright/Chromium.

## Conformidade com a publicidade na advocacia (Provimento 205/2021 da OAB)

- Conteúdo informativo e sóbrio, sem promessa de resultado, sem "melhor", "especialista", "consulta grátis", preços, descontos, promoções, urgência artificial, prêmios, rankings, "anos de experiência" ou casos de clientes.
- Honorários tratados apenas de forma institucional: "Após o entendimento do escopo, com proposta escrita e nos limites do Código de Ética da OAB. O projeto é conceitual e não traz valores."
- Inscrição fictícia **OAB/SP 000.000** no hero, no contato e no rodapé; nos perfis, OAB/SP 000.001 a 000.003, todas marcadas como fictícias.
- Aviso de projeto conceitual visível no hero, no rodapé, no menu mobile, nos modais e no `<noscript>`.
- Nenhuma coleta ou envio de dados: o formulário valida, simula 800ms de envio e exibe um resumo local. Também não há WhatsApp, analytics, pixel ou requisição a terceiros.

## Fonte dos números do Panorama

Os três números do bloco Panorama vêm do relatório **Justiça em Números 2026** do Conselho Nacional de Justiça (ano-base 2025), para o artigo oficial:

<https://www.cnj.jus.br/justica-em-numeros-2026-estoque-de-processos-cai-em-ano-de-maior-demanda-da-serie-historica/>

- **75,5 milhões** — processos em tramitação no fim de 2025.
- **40,9 milhões** — casos novos em 2025, maior volume da série histórica iniciada em 2009.
- **62,6%** — taxa de congestionamento.

Nenhum outro número, prêmio ou taxa foi inventado para o site. O crédito "Dados: CNJ — Justiça em Números 2026" aparece no rodapé e a fonte é linkada no próprio bloco.

## Identidade visual

- **Paleta:** tinta `#0C0D0B` (fundo), tinta elevada `#121411` (cartões), marfim `#F1EBDD` (texto), latão `#C69C5F` (único acento), papel `#EFE9DB` (bloco Panorama); linhas em latão a 15–20%; erro em `#F4B6A0` / `#E29176`.
- **Tipografia:** Instrument Serif (títulos, itálico para acentos), Inter Tight (corpo) e JetBrains Mono (eyebrows, índices e créditos).
- **Assinatura "o fio da cláusula":** fio de latão de 2px no topo que preenche com o scroll, divisor fino entre seções (`SectionRule`) e o `§` gigante em contorno no hero e no CTA final.
- **Fotografia ilustrativa:** quatro fotos em `public/` (duas na Atuação, duas no Método) entram como placas editoriais (`PhotoPlate`), nunca como banco de imagens decorativo: tratamento sóbrio (`saturate(0.6) sepia(0.16) contrast(1.06) brightness(0.84)`), gradiente de tinta, moldura e cantos em latão, índice em mono, selo "Imagem ilustrativa" e legenda em Instrument Serif. No desktop com ponteiro fino, o hover clareia a cor e aproxima levemente a imagem (`scale(1.045)`). As demais imagens continuam ausentes por opção: sem martelo, balança ou aperto de mão; retratos de sócios são monogramas tipográficos; o grão de papel é um SVG `feTurbulence` inline a 6% de opacidade (`pointer-events: none`).
- **Layout:** container de até 1240px de conteúdo (1368px com padding), gutters de 22px (mobile) a 64px (≥ 1280px), ritmo vertical de 76px a 128px, grid de 12 colunas no desktop, `overflow-x: clip` no root e quebras de título manuais.

## Observações e limites

- Todos os nomes, endereços, e-mails (`.example`), telefones, inscrições e textos institucionais são fictícios e existem apenas para demonstrar o design.
- Como o projeto não tem backend, o envio do formulário é uma simulação local de 800ms; nenhuma requisição é disparada.
- O projeto foi verificado em Chromium (Playwright) nas larguras 360, 390, 768, 1024 e 1440px, sem rolagem horizontal, erros de console, violações de foco/teclado ou conteúdo oculto com `prefers-reduced-motion`.
