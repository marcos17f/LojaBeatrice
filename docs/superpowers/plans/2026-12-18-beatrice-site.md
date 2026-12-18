# Site Beatrice Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Vitrine premium da boutique Beatrice com catálogo e carrinho que finaliza o pedido pelo WhatsApp.

**Architecture:** Next.js App Router, página única. Lógica do carrinho em funções puras (`lib/`), testadas com Vitest, expostas por um contexto React. Catálogo e dados da loja em JSON. Sem backend.

**Tech Stack:** Next.js + TypeScript + Tailwind + GSAP (`@gsap/react`) + Vitest.

**Spec:** `docs/superpowers/specs/2026-12-18-beatrice-site-design.md`

## Global Constraints

- Idioma de toda a interface e dos textos: PT-BR.
- Paleta: fundo creme, texto marrom-café, detalhes dourados. Título serifada, corpo sans leve.
- Pedido sai por `https://wa.me/<número>?text=<mensagem>`; sem pagamento, frete ou backend.
- Linha do carrinho identificada por `id + tamanho + cor`.
- `localStorage` sempre em try/catch; o site funciona sem ele.
- Respeitar `prefers-reduced-motion` (`gsap.matchMedia`).
- Dados de exemplo marcados como tal em `produtos.json` e `loja.json` (número de WhatsApp placeholder).
- Sem menção a Claude/Anthropic em commits ou arquivos.

## Review Focus

- Nome do cliente ou produto com `&`, `#`, acento ou emoji: a mensagem do WhatsApp deve chegar íntegra (Task 2).
- Mesmo produto com tamanhos diferentes: linhas separadas; mesmo tamanho: soma quantidade (Task 2).
- Quantidade que chega a 0 remove a linha; quantidade negativa ou não inteira é ignorada (Task 2).
- `localStorage` bloqueado ou com JSON corrompido: sacola começa vazia, sem erro (Task 3).
- Peça indisponível: sem botão de adicionar (Task 4).
- Sacola vazia: finalizar desabilitado (Task 3).

---

### Task 1: Scaffold do projeto

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `vitest.config.ts`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `.gitignore`

**Interfaces:**
- Produces: projeto que roda `npm run dev` (porta 3500), `npm test` e `npm run build`.

- [ ] **Step 1:** Em `C:\Users\okiss\Desktop\beatrice-site`, rodar `specify init --here --force --non-interactive --integration claude --script ps` (regra do CLAUDE.md global) e commitar o que ele gerar.
- [ ] **Step 2:** Criar o app Next com TypeScript, Tailwind e App Router sem `src/`; instalar `gsap @gsap/react` e `vitest` como dev. Scripts: `dev` em `-p 3500`, `test` = `vitest run`.
- [ ] **Step 3:** Em `layout.tsx`, carregar uma fonte serifada (títulos) e uma sans (corpo) via `next/font/google`; definir tokens de cor creme/marrom/dourado em `globals.css`; `lang="pt-BR"`.
- [ ] **Step 4:** Verificar: `npm run build` conclui sem erro e `npm test` roda (sem testes ainda, sai 0 com `--passWithNoTests`).
- [ ] **Step 5:** Commit `chore: scaffold next + tailwind + vitest`.

### Task 2: Lógica do carrinho e mensagem do WhatsApp

**Files:**
- Create: `lib/types.ts`, `lib/cart.ts`, `lib/whatsapp.ts`, `data/produtos.json`, `data/loja.json`
- Test: `lib/cart.test.ts`, `lib/whatsapp.test.ts`

**Interfaces:**
- Produces (`lib/types.ts`): `Produto { id: string; nome: string; preco: number; categoria: string; fotos: string[]; tamanhos: string[]; cores: string[]; disponivel: boolean; destaque?: boolean }`, `Linha { id: string; nome: string; preco: number; tamanho?: string; cor?: string; qtd: number }`.
- Produces (`lib/cart.ts`): `chaveLinha(l: Pick<Linha,'id'|'tamanho'|'cor'>): string`, `adicionar(linhas: Linha[], nova: Linha): Linha[]`, `alterarQtd(linhas: Linha[], chave: string, qtd: number): Linha[]`, `remover(linhas: Linha[], chave: string): Linha[]`, `total(linhas: Linha[]): number`.
- Produces (`lib/whatsapp.ts`): `montarMensagem(linhas: Linha[], cliente?: { nome?: string; cidade?: string }): string`, `linkWhatsapp(numero: string, mensagem: string): string`.
- Produces (`data/loja.json`): `{ whatsapp, endereco, horario, instagram, bioSite }` e `data/produtos.json` com ~8 peças de exemplo (incluir 1 indisponível e 3 Cartões Presente de R$ 100/200/300 com categoria `cartao-presente`).

- [ ] **Step 1: Testes que falham** em `cart.test.ts`: `adicionar` soma qtd para mesma chave e cria linha nova para outro tamanho; `alterarQtd(…, 0)` remove; `alterarQtd(…, -1)` e `alterarQtd(…, 1.5)` não mudam nada; `total` soma `preco*qtd`; `total([]) === 0`.
- [ ] **Step 2: Testes que falham** em `whatsapp.test.ts`: `montarMensagem` contém nome, tamanho, cor, qtd, preço e subtotal em R$ (formato `R$ 1.234,50`); omite nome/cidade quando ausentes; `linkWhatsapp('5589999999999', 'Olá & #1 ção')` começa com `https://wa.me/5589999999999?text=` e o texto decodificado com `decodeURIComponent` é igual ao original.
- [ ] **Step 3:** Rodar `npx vitest run` e confirmar FAIL por funções inexistentes.
- [ ] **Step 4:** Implementar as funções acima, imutáveis. `linkWhatsapp` usa `encodeURIComponent`; moeda via `Intl.NumberFormat('pt-BR')`.
- [ ] **Step 5:** Rodar `npx vitest run` e confirmar PASS.
- [ ] **Step 6:** Commit `feat: lógica do carrinho e mensagem do WhatsApp`.

### Task 3: Contexto do carrinho e gaveta

**Files:**
- Create: `components/CartProvider.tsx`, `components/CartDrawer.tsx`, `lib/storage.ts`
- Modify: `app/layout.tsx` (envolver em `CartProvider`)
- Test: `lib/storage.test.ts`

**Interfaces:**
- Consumes: `lib/cart.ts`, `lib/whatsapp.ts`, `data/loja.json`.
- Produces (`lib/storage.ts`): `carregar(): Linha[]` (retorna `[]` se storage indisponível, JSON inválido ou não for array), `salvar(linhas: Linha[]): void` (nunca lança).
- Produces (`CartProvider.tsx`): hook `useCart(): { linhas: Linha[]; adicionar(l: Linha): void; alterarQtd(chave: string, qtd: number): void; remover(chave: string): void; total: number; aberto: boolean; setAberto(v: boolean): void; qtdItens: number }`.

- [ ] **Step 1: Testes que falham** em `storage.test.ts` (ambiente sem `localStorage` / com `getItem` lançando / valor `"{x"` / valor `{"a":1}`): `carregar()` retorna `[]` em todos; `salvar` não lança quando `setItem` lança.
- [ ] **Step 2:** Implementar `storage.ts`; rodar e ver PASS.
- [ ] **Step 3:** `CartProvider` hidrata de `carregar()` em `useEffect` (evita mismatch de SSR) e chama `salvar` a cada mudança.
- [ ] **Step 4:** `CartDrawer`: gaveta lateral acessível (`role="dialog"`, foco preso, Esc fecha), lista com quantidade +/−, remover, subtotal, campos opcionais nome/cidade, botão "Finalizar pelo WhatsApp" que abre `linkWhatsapp` em nova aba e fica `disabled` com sacola vazia.
- [ ] **Step 5:** Verificar no navegador (dev server): adicionar via console/botão temporário, recarregar e a sacola persiste; mobile 375px sem scroll horizontal.
- [ ] **Step 6:** Commit `feat: carrinho com gaveta e persistência`.

### Task 4: Coleção, card de produto e Cartão Presente

**Files:**
- Create: `components/Colecao.tsx`, `components/ProdutoCard.tsx`, `components/CartaoPresente.tsx`, `components/IconeSacola.tsx` (botão fixo com contador)
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `Produto`, `useCart().adicionar`, `data/produtos.json`.
- Produces: `<Colecao />` (filtro por categoria, exclui `cartao-presente`), `<CartaoPresente />` (3 valores fixos do JSON).

- [ ] **Step 1:** `ProdutoCard`: foto, nome, preço; seletor de tamanho e cor obrigatórios quando a lista não é vazia (botão desabilitado até escolher); `disponivel: false` mostra "Indisponível" sem botão; ao adicionar, abre a gaveta.
- [ ] **Step 2:** `Colecao`: chips de categoria derivados do JSON, "Todas" por padrão.
- [ ] **Step 3:** `CartaoPresente`: seleciona um dos valores e adiciona linha com `id` do cartão, sem tamanho/cor.
- [ ] **Step 4:** Verificar no navegador: filtro funciona, peça indisponível sem botão, cartão presente entra na sacola e na mensagem.
- [ ] **Step 5:** Commit `feat: coleção, card de produto e cartão presente`.

### Task 5: Demais seções e animações

**Files:**
- Create: `components/Hero.tsx`, `components/ElasUsam.tsx`, `components/AgrotecShow.tsx`, `components/Trocas.tsx`, `components/VisiteALoja.tsx`, `components/Rodape.tsx`, `lib/motion.ts`
- Modify: `app/page.tsx` (ordem do spec)

**Interfaces:**
- Consumes: `data/loja.json` (endereço, horário, trocas, links).
- Produces (`lib/motion.ts`): `revelar(container: HTMLElement): gsap.Context` — entrada com fade/translate, desligada sob `prefers-reduced-motion`.

- [ ] **Step 1:** Implementar as seções na ordem: Hero, ElasUsam, Colecao, AgrotecShow, CartaoPresente, Trocas, VisiteALoja (mapa via iframe do Google Maps com `title`), Rodapé. Hero com formato próprio, sem vídeo repetido de outros sites.
- [ ] **Step 2:** Usar GSAP via `useGSAP` com escopo e cleanup; aplicar `revelar` nas seções. Seguir as skills gsap-react e gsap-core.
- [ ] **Step 3:** Imagens: placeholders locais em `public/` (não copiar fotos do Instagram sem autorização); todas com `alt`.
- [ ] **Step 4:** Verificar em 375px e 1440px: sem scroll horizontal, sem layout shift visível, contraste do texto marrom sobre creme adequado.
- [ ] **Step 5:** Commit `feat: seções da página e animações`.

### Task 6: Verificação final

**Files:**
- Create: `README.md` (PT-BR: como rodar, como trocar produtos e WhatsApp, pendências)

- [ ] **Step 1:** `npm test` passa; `npm run build` passa sem erros de tipo.
- [ ] **Step 2:** Fluxo completo no navegador: adicionar 2 peças + cartão presente, mudar quantidade, remover uma, finalizar; conferir a URL `wa.me` aberta e a mensagem decodificada.
- [ ] **Step 3:** README com lista de pendências do spec (WhatsApp real, preços, fotos autorizadas, horário, trocas, domínio, repositório).
- [ ] **Step 4:** Commit `docs: README e pendências`.
