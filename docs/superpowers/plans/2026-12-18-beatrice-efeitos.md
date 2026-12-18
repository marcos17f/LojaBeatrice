# Site Beatrice — Efeitos da Referência Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Aplicar na Beatrice os efeitos da landing de referência (loader, hero com lente, categorias gigantes, pins, carrossel 3D de looks, arara, manifesto, rodapé), mantendo a identidade da loja.

**Architecture:** Sobre o site já pronto (branch `feat/site`). Lógica de looks em funções puras testadas (`lib/looks.ts`); o filtro da Coleção sobe para um contexto compartilhado com as Categorias; cada efeito é um componente cliente isolado, animado com GSAP via `useGSAP`.

**Tech Stack:** Next.js 16 + TS + Tailwind 4 + GSAP (`gsap`, `@gsap/react`, ScrollTrigger, SplitText, Draggable se necessário) + Vitest.

**Spec:** `docs/superpowers/specs/2026-12-18-beatrice-site-design.md` (seção "Adendo: efeitos da referência"). Plano base já executado: `docs/superpowers/plans/2026-12-18-beatrice-site.md`.

## Global Constraints

- Mesmos efeitos da referência, **identidade Beatrice**: creme `#f6efe4`, café `#3b2a20`, dourado `#b8913f`; serifada nos títulos; logo "B"; mídia da loja. Não copiar textos, marca nem imagens da referência: os títulos das seções são próprios (Veja no corpo, Monte seu look, Na arara).
- Tudo em PT-BR.
- Animar só `transform`/`opacity`. `prefers-reduced-motion`: loader pulado, lente estática, manifesto sem split (texto visível), carrossel sem transição longa. Usar `gsap.matchMedia`.
- Tudo que depende de hover tem equivalente em toque. Pins e carrossel focáveis com `aria-label`; Esc fecha o cartão do pin.
- `sessionStorage`/`localStorage` sempre em try/catch.
- Sem backend nem dependência paga. Consultar a documentação atual do GSAP (Context7) antes de usar `SplitText`/`Draggable`.
- Dados de looks/pins referenciam `produtoId` de `data/produtos.json`; id desconhecido é ignorado, nunca quebra a página.
- Sem menção a Claude/Anthropic em commits ou arquivos.

## Review Focus

- `produtoId` inexistente em look ou pin: item ignorado, sem erro (Task 7 e 10).
- Look com peça indisponível: não entra no carrinho nem no total (Task 7).
- Peça que exige tamanho/cor sem escolha: "Adicionar o look" desabilitado e `adicionarLook` ignora a escolha incompleta (Task 7 e 11).
- Adicionar o mesmo look duas vezes soma quantidade nas mesmas linhas (Task 7).
- Loader com `sessionStorage` bloqueado ou `reduced-motion`: página aparece sem travar (Task 8).
- Categoria sem peças ou filtro inválido: Coleção mostra "Todas" (Task 9).
- Carrossel com 1 só look: sem erro e sem setas mortas (Task 11).

---

### Task 7: Dados e lógica de looks

**Files:**
- Create: `lib/looks.ts`, `data/looks.json`
- Modify: `lib/types.ts`
- Test: `lib/looks.test.ts`

**Interfaces:**
- Consumes: `adicionar` de `lib/cart.ts`; `Produto`, `Linha`.
- Produces (`lib/types.ts`): `Look { id: string; nome: string; foto: string; itens: { produtoId: string }[] }`, `Pin { x: number; y: number; produtoId: string }` (x,y em %), `Cena { foto: string; pins: Pin[] }`, `Escolha { produto: Produto; tamanho?: string; cor?: string }`.
- Produces (`lib/looks.ts`): `resolverProdutos(ids: string[], produtos: Produto[]): Produto[]` (ignora ids desconhecidos, mantém a ordem); `escolhaCompleta(e: Escolha): boolean` (true se `produto.disponivel` e, para cada lista não vazia de tamanhos/cores, há escolha dentro da lista); `totalLook(escolhas: Escolha[]): number` (soma só as disponíveis); `adicionarLook(linhas: Linha[], escolhas: Escolha[]): Linha[]` (uma linha por escolha completa, qtd 1, via `adicionar`; ignora as demais).
- Produces (`data/looks.json`): `{ "looks": Look[], "cena": Cena }`. 6 looks com as fotos de estúdio já em `public/midia/` (conjunto-vermelho-1, vestido-branco-1, conjunto-azul-1, vestido-preto-1, conjunto-jeans-1, vestido-laranja-1), cada um com o `produtoId` do produto correspondente em `data/produtos.json`. `cena`: `foto: "/midia/elas-2.jpg"` com 1 pin sobre o conjunto jeans (`produtoId: "exemplo-conjunto-jeans"`).

- [ ] **Step 1: Testes que falham** em `lib/looks.test.ts`: `resolverProdutos` ignora id desconhecido e mantém ordem; `escolhaCompleta` é false para indisponível, false para produto com tamanhos sem tamanho escolhido, false para tamanho fora da lista, true para produto sem opções (ex.: cartão); `totalLook` ignora indisponível; `adicionarLook` cria uma linha por escolha completa, ignora incompleta, e chamar duas vezes com as mesmas escolhas deixa `qtd` 2 nas mesmas linhas.
- [ ] **Step 2:** `npx vitest run lib/looks` → FAIL (módulo inexistente).
- [ ] **Step 3:** Implementar `lib/looks.ts` e os tipos; criar `data/looks.json` com ids reais (conferir contra `data/produtos.json`).
- [ ] **Step 4:** `npx vitest run` → toda a suíte verde. Adicionar um teste que lê `data/looks.json` e afirma que todo `produtoId` (looks e pins) existe em `produtos.json`.
- [ ] **Step 5:** Commit `feat: dados e lógica de looks`.

### Task 8: Loader e hero com lente

**Files:**
- Create: `components/Loader.tsx`, `components/LenteVidro.tsx`
- Modify: `components/Hero.tsx`, `app/page.tsx`, `lib/motion.ts`

**Interfaces:**
- Produces: `<Loader />` (cobre a tela, desenha o "B" dourado em SVG com `stroke-dashoffset`, sobe e some; chave `beatrice:loader` em `sessionStorage`); `<LenteVidro />` (círculo de vidro posicionado dentro do hero, `pointer-events-none`); `Hero` passa a ser tela cheia com vídeo `/midia/hero.mp4` de fundo e título embaixo, mantendo os CTAs.

- [ ] **Step 1:** `Loader`: se `sessionStorage` já marcou ou `prefers-reduced-motion: reduce`, não renderiza nada; senão anima ~1,6 s e marca. Storage em try/catch; se falhar, mostra o loader sem travar (remove ao fim da animação).
- [ ] **Step 2:** `LenteVidro`: círculo ~180 px com `backdrop-filter: blur(2px) saturate(1.3)`, borda dourada fina e gradiente radial claro. Com ponteiro fino segue o mouse via `gsap.quickTo(x/y)` com easing suave; em toque (`(pointer: coarse)`) flutua por uma timeline `yoyo` infinita; sob `reduced-motion` fica parada no centro. Consultar GSAP (Context7) para `quickTo`.
- [ ] **Step 3:** Reescrever `Hero` (vídeo tela cheia com overlay marrom suave, título serifado grande no canto inferior, `LenteVidro` por cima). Garantir contraste do texto claro sobre o overlay.
- [ ] **Step 4:** Verificar no navegador: loader aparece 1× e não volta ao recarregar na mesma sessão; lente segue o mouse; mobile 390 px sem scroll horizontal; com `reduced-motion` ativado (DevTools) nada anima.
- [ ] **Step 5:** `npx tsc --noEmit`, `npx vitest run` e `npm run build` passam. Commit `feat: loader e hero com lente de vidro`.

### Task 9: Categorias gigantes e filtro compartilhado

**Files:**
- Create: `components/FiltroProvider.tsx`, `components/Categorias.tsx`
- Modify: `components/Colecao.tsx`, `app/layout.tsx` (ou `app/page.tsx`) para envolver em `FiltroProvider`

**Interfaces:**
- Produces (`FiltroProvider.tsx`): `useFiltro(): { filtro: string; setFiltro(v: string): void }` com `"todas"` como padrão.
- Produces: `<Categorias />` lista as categorias derivadas de `produtos.json` (excluindo `cartao-presente`) com "Todas" primeiro.

- [ ] **Step 1:** `FiltroProvider` com estado `filtro`; `Colecao` troca seu `useState` local por `useFiltro()`. Filtro que não existe nas categorias cai em "Todas" (derivado na renderização, sem efeito).
- [ ] **Step 2:** `Categorias`: linhas em caixa alta, fonte serifada enorme; linha ativa/hover ganha tarja café (`clip-path`/`scaleX` animado com GSAP) e duas miniaturas de peças da categoria deslizam pelas laterais (`x` + `opacity`). Em toque, tocar na linha a ativa. Cada linha é `button` com `aria-pressed`. Clicar chama `setFiltro` e rola até `#colecao` (`behavior: "smooth"`, `"auto"` sob `reduced-motion`).
- [ ] **Step 3:** Verificar no navegador: clicar "Conjuntos" filtra a grade e rola até ela; "Todas" restaura; categoria única com 1 peça não quebra o layout.
- [ ] **Step 4:** `tsc`, `vitest`, `build` verdes. Commit `feat: categorias gigantes com filtro compartilhado`.

### Task 10: Veja no corpo (pins)

**Files:**
- Create: `components/VejaNoCorpo.tsx`

**Interfaces:**
- Consumes: `data/looks.json` (`cena`), `resolverProdutos`, `useCart().adicionar/setAberto`.
- Produces: `<VejaNoCorpo />`.

- [ ] **Step 1:** Foto grande (`cena.foto`) com `Image fill`; cada pin é `button` posicionado em `left:x%; top:y%` com pulso discreto (anel dourado animado por `transform/opacity`) e `aria-label="Ver <nome da peça>"`. Pin com `produtoId` desconhecido é omitido.
- [ ] **Step 2:** Pin abre um cartão ancorado (nome, preço, seletor de tamanho/cor como no `ProdutoCard`, "Adicionar à sacola"); Esc e clique fora fecham; foco vai ao cartão ao abrir e volta ao pin ao fechar. Reaproveitar `ProdutoCard` se possível em vez de duplicar seletores.
- [ ] **Step 3:** Verificar no navegador: pin abre, adiciona à sacola com tamanho escolhido, Esc fecha, mobile sem cartão fora da tela.
- [ ] **Step 4:** `tsc`, `vitest`, `build` verdes. Commit `feat: veja no corpo com pins`.

### Task 11: Monte seu look (carrossel 3D)

**Files:**
- Create: `components/MonteSeuLook.tsx`

**Interfaces:**
- Consumes: `data/looks.json`, `resolverProdutos`, `totalLook`, `adicionarLook`, `escolhaCompleta`, `useCart`.
- Produces: `<MonteSeuLook />`.

- [ ] **Step 1:** Carrossel com índice ativo: o card central em escala 1, os vizinhos menores com `rotateY`, `scale`, `opacity` e `filter: blur()` (blur só nos laterais; `transform`/`opacity` animados por GSAP, o blur é estático por classe). Navegação por setas (botões com `aria-label`), teclado (← →), clique no card lateral e arraste/swipe horizontal (pointer events; limiar de 40 px). Com 1 look: sem setas, sem erro.
- [ ] **Step 2:** Painel "Compre o look" ao lado (empilha abaixo em mobile): para cada peça do look ativo, nome, preço e seletores de tamanho/cor; total via `totalLook`; botão "Adicionar o look" desabilitado enquanto alguma `Escolha` não for `escolhaCompleta`; ao clicar usa `adicionarLook` por meio do `useCart` (uma chamada `adicionar` por linha retornada) e abre a gaveta. Trocar de look zera as escolhas.
- [ ] **Step 3:** Verificar no navegador: arrastar, setas e teclado trocam de look; sem escolher tamanho o botão fica desabilitado; adicionar leva as linhas certas à sacola; mobile 390 px sem scroll horizontal.
- [ ] **Step 4:** `tsc`, `vitest`, `build` verdes. Commit `feat: monte seu look com carrossel 3d`.

### Task 12: Na arara, manifesto, rodapé e ordem final

**Files:**
- Create: `components/NaArara.tsx`, `components/Manifesto.tsx`
- Modify: `components/Rodape.tsx`, `app/page.tsx`, `lib/motion.ts`

**Interfaces:**
- Consumes: `produtos.json`, `useCart`, GSAP SplitText/ScrollTrigger.
- Produces: `<NaArara />`, `<Manifesto />`.

- [ ] **Step 1:** `NaArara`: barra de latão (div dourado fino) no topo; 5 peças destacadas (`destaque` ou as primeiras) como cartões pendurados por um gancho; balançam em `rotate` (pivô no gancho) ao `hover`/foco e, em toque, uma vez ao entrar na tela (ScrollTrigger). Clique leva ao card da peça na Coleção (`#colecao`) aplicando o filtro da categoria dela.
- [ ] **Step 2:** `Manifesto`: seção `bg-cafe` com ~3 linhas de copy provisória sobre a Beatrice (elegância, exclusividade, envio para todo o Brasil; sem inventar fatos), revelada letra a letra com SplitText + ScrollTrigger `scrub`; sob `reduced-motion` o texto aparece inteiro, sem split. O texto completo existe no DOM (leitores de tela) com `aria-label` no contêiner.
- [ ] **Step 3:** `Rodape`: adicionar "B" gigante dourado (SVG ou texto serifado ~40vw) cortado pela base do rodapé, atrás dos links.
- [ ] **Step 4:** `app/page.tsx` na ordem do spec: Loader → Hero → Categorias → VejaNoCorpo → MonteSeuLook → Colecao → NaArara → Manifesto → ElasUsam → AgrotecShow → CartaoPresente → Trocas → VisiteALoja → Rodapé.
- [ ] **Step 5:** Verificação final no navegador: percorrer a página inteira em 1536 px e 390 px (iframe), conferir sem scroll horizontal, sem erro no console, loader 1×, filtro das Categorias e da arara, fluxo completo do carrinho até a URL `wa.me`. Registrar o peso do JS inicial (`npm run build`) e adiar o que estiver abaixo da dobra se passar de ~250 kB gzip de first-load.
- [ ] **Step 6:** Atualizar o `README.md` (efeitos, `data/looks.json`, pendência de fotos de peças soltas). `tsc`, `vitest`, `build` verdes. Commit `feat: arara, manifesto, rodapé e ordem final`.
