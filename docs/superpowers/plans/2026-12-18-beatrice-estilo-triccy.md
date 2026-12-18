# Site Beatrice — Estilo Triccy Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refazer a camada visual do site da Beatrice portando os componentes e efeitos do site da Triccy, com a identidade (marrom/dourado), a mídia e os dados da Beatrice.

**Architecture:** Os componentes da Triccy (`Desktop\Minhas Pastas\triccy-site\src\components`) dependem de um único contrato: `@/data/catalog` (exports) e `useCart` (`count`, `add`, `addMany`, `open`). Reproduzimos esse contrato com os dados da Beatrice e ligamos o carrinho à lógica testada (`lib/cart.ts`, `lib/whatsapp.ts`, `lib/storage.ts`). Assim os componentes portam com edições mínimas (marca, cores, textos).

**Tech Stack:** Next.js 16 + TS + GSAP (+ScrollTrigger) + Vitest; CSS próprio da Triccy (`globals.css`, `dock.css`), sem Tailwind nas seções portadas.

**Spec:** `docs/superpowers/specs/2026-12-18-beatrice-estilo-triccy-design.md`. Fonte do porte: `C:\Users\okiss\Desktop\Minhas Pastas\triccy-site\src` (somente leitura, não alterar).

## Global Constraints

- Branch `feat/estilo-triccy`; `feat/site` não é tocado.
- Paleta: `--cream #f3ecdc`/`--paper #f8f3e8` mantidos; `--green #2f3d22` → café `#3b2a20`; `--green2 #46583a` → café claro `#5a4333`; `--sage #8a9a74` → dourado `#b8913f`; `--ink #1c2315` → `#241812`; `--mute #7d806d` → `#8a7a6c`. Logo "B".
- Nada de "Triccy" no resultado: nome, "tricô", `@triccytrico`, WhatsApp `5517997721592`, `triccy-cart`, links dela. Textos em PT-BR, marca "Beatrice", slogan "Moda com elegância e exclusividade".
- WhatsApp da loja: `5589999999999` (exemplo; pendência), em um único lugar (`WHATSAPP` em `data/catalog.ts`).
- `prefers-reduced-motion` respeitado em todo efeito GSAP/cursor/marquee; cursor customizado só com `(pointer: fine)`.
- Mobile 390 px sem scroll horizontal; JS inicial ≤ ~250 kB gzip; vídeos sem áudio, com poster.
- `localStorage`/`sessionStorage` sempre em try/catch. Chave do carrinho: `beatrice:sacola` (formato `Linha[]` de `lib/types.ts`).
- Mídia só do que está limpo (sem preço/nome escrito na foto). Mídia nova entra em `public/media/` otimizada (fotos ≤1200 px JPEG q80; vídeos 720p, `-an`, ≤12 s cada).
- Sem menção a Claude/Anthropic em commits ou arquivos.

## Review Focus

- Vazamento de marca da Triccy em qualquer arquivo de `src/`, `app/`, `components/`, `data/`, `public/` (texto): teste automatizado (Task 14).
- `looks`/`allProducts`/mídia referenciando id ou arquivo inexistente: teste de integridade lê `data/catalog.ts` e o disco (Task 14).
- Mesma peça com tamanhos diferentes = linhas separadas; mesmo tamanho soma (Task 16, via `lib/cart.ts`).
- Peça com tamanhos exige escolha antes de ir à sacola; peça sem tamanho (cartão presente) entra direto (Task 16 e 18).
- Hero com menos de 4 mídias ou vídeo que falha: cai em foto, sem coluna vazia (Task 17).
- Filtro de Peças muda a altura e os ScrollTriggers abaixo ficam errados: `ScrollTrigger.refresh()` após filtrar (Task 18).
- Menu mobile (DockNav) e cursor: sem cursor customizado em toque; menu fecha com Esc e ao navegar (Task 15).

---

### Task 13: Curadoria e processamento de mídia

**Files:**
- Create: `scripts/midia.py` (processa, não vai para produção), `public/media/**`
- Modify: `.gitignore` (ignorar `midia/` bruta, se existir)

**Interfaces:**
- Produces (`public/media`): `reels/r1.mp4..r4.mp4` + `r1.jpg..r4.jpg` (hero, verticais da loja); `provadores/v01.mp4..v08.mp4` + `.jpg` (vídeos curtos da loja/provador); `posts/001.jpg..012.jpg` (campanha: fotos de estúdio/loja sem texto); `elas-usam/001.jpg..008.jpg`; `pecas/<slug>-N.jpg` (fotos de estúdio por peça, reaproveitando `public/midia/*` já processadas); `brand/b.svg` (logo "B"). Nome do poster de vídeo: mesmo caminho com `.jpg` (`poster(src)` troca `.mp4` por `.jpg`).

- [ ] **Step 1:** Gerar contact sheets numeradas dos 369 arquivos de `Downloads\_lojabeatrice` (fotos e primeiro quadro dos vídeos), como já feito na rodada anterior (`scratchpad/sheets`, 8 folhas de foto + 2 de vídeo); ver as folhas ainda não vistas (fotos 80–293, vídeos 40–74) e escolher: 4 vídeos verticais para o hero, 8 para provadores, 12 fotos de campanha, 8 de "elas usam". Descartar qualquer foto com texto/preço/marca de terceiros (ex.: sacolas "Germaine Joias").
- [ ] **Step 2:** Registrar a escolha (índice → arquivo → destino) em `scripts/midia.py` e rodar: fotos com Pillow (thumbnail 1200, JPEG q80), vídeos com `ffmpeg -an -vf scale=720:-2 -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart -t 12` mais um quadro `.jpg` por vídeo.
- [ ] **Step 3:** Mover as fotos de peças já processadas (`public/midia/conjunto-*`, `vestido-*`, `short-*`, `saia-*`) para `public/media/pecas/` mantendo os nomes; conferir `du -sh public/media` ≤ 30 MB.
- [ ] **Step 4:** Commit `chore: mídia otimizada para o redesign`.

### Task 14: Contrato `data/catalog.ts` com os dados da Beatrice

**Files:**
- Create: `data/catalog.ts`, `data/campanha.json` (lista de índices), `lib/catalog.test.ts`, `lib/marca.test.ts`
- Modify: `lib/types.ts` (se preciso)

**Interfaces:**
- Produces (`data/catalog.ts`, mesmos nomes da Triccy): `WHATSAPP: string`, `INSTAGRAM: string`, `type CategoryId = "vestidos"|"conjuntos"|"saias"|"shorts"|"cartao-presente"`, `categories: {id: CategoryId; label: string}[]` (sem cartão presente), `type Product { id; name; cat: CategoryId; price?: number; sizes?: string; imgs: string[]; video?: string; soon?: boolean }`, `allProducts: Product[]`, `byId(id): Product` (lança se não existe), `sizeOptions(p): string[]`, `categoryLabel(c): string`, `cover(p): string | undefined`, `poster(src): string` (`.mp4` → `.jpg`), `brl(n?): string` (`"Consulte"` se `undefined`), `waLink(msg): string`, `looks: {id; title; cover; pieces: string[]}[]`, `campanha: string[]`, `elasUsam: string[]`, `provadores: string[]`, `heroReels: string[]`.
- Dados: as 12 peças reais de `scripts/gerar-produtos` (nomes, categorias, tamanhos `"P/M/G"` ou `"36/38/40/42"`, preços de exemplo) + 3 Cartões Presente (R$ 100/200/300, `sizes` ausente); 6 looks reais (um por conjunto/vestido de estúdio) com `pieces` de 1 peça.

- [ ] **Step 1: Testes que falham** em `lib/catalog.test.ts`: `sizeOptions` ("P/M/G" → ["P","M","G"]; "M e G" → ["M","G"]; "Tamanho único" → ["Único"]; sem `sizes` → []); `brl(undefined)` = "Consulte" e `brl(289.9)` = "R$ 289,90" (com espaço comum); `waLink("a & b")` começa com `https://wa.me/${WHATSAPP}?text=` e decodifica igual; `poster("/x/a.mp4")` = "/x/a.jpg"; `byId("zzz")` lança; todo `look.pieces` e `look.cover` existem (`byId` / arquivo no disco); todo arquivo de `imgs`, `video`, `campanha`, `elasUsam`, `provadores`, `heroReels` existe em `public/`.
- [ ] **Step 2: Teste que falha** em `lib/marca.test.ts`: percorre `app/`, `components/`, `data/`, `lib/` (arquivos de texto) e falha se achar `/triccy|tricô|trico\b|5517997721592/i`, exceto o próprio teste.
- [ ] **Step 3:** `npx vitest run lib/catalog lib/marca` → FAIL.
- [ ] **Step 4:** Implementar `data/catalog.ts` com o contrato acima (porte de `triccy-site/src/data/catalog.ts` sem as 190 linhas de dados dela); `WHATSAPP = "5589999999999"`.
- [ ] **Step 5:** `npx vitest run` verde (os testes de `lib/*` já existentes continuam passando). Commit `feat: catálogo no contrato da Triccy com dados da Beatrice`.

### Task 15: Fundação visual (tokens, layout, Media, Marquee, Cursor, DockNav, Nav, WhatsAppChat, Footer)

**Files:**
- Create: `components/Media.tsx`, `components/Marquee.tsx`, `components/Cursor.tsx`, `components/DockNav.tsx`, `components/dock.css`, `components/Nav.tsx`, `components/WhatsAppChat.tsx`, `components/Footer.tsx`
- Modify: `app/globals.css` (tokens + estilos portados de `triccy-site/src/app/globals.css`), `app/layout.tsx` (fontes da Triccy, `lang="pt-BR"`, metadata Beatrice)

**Interfaces:**
- Consumes: `data/catalog.ts`, `useCart().count/open` (Task 16 entrega; até lá, `CartProvider` atual).
- Produces: componentes com as mesmas props da Triccy (`DockNav({brand,tabs,cta,extra})`, `Media({src,video,poster,label,className,eager})`, `Marquee({items,dark})`).

- [ ] **Step 1:** Portar `globals.css` aplicando a tabela de cores das Global Constraints e removendo regras de seções ainda não portadas só se conflitarem; carregar as fontes que o `layout.tsx` da Triccy usa.
- [ ] **Step 2:** Portar os 8 componentes trocando marca/links/textos (Nav: abas "Categorias" com as 4 categorias e imagens de `pecas/`, "Coleção" com Looks/Arara/Peças, "A Beatrice" → `#beatrice`; CTA WhatsApp com mensagem "Olá! Vim pelo site da Beatrice e quero ver as peças."; Footer com Instagram da Beatrice e `bioSite`; WhatsAppChat com texto da Beatrice). `Cursor` só com `(pointer: fine)` e sem `reduced-motion`.
- [ ] **Step 3:** `app/page.tsx` mínimo: `Nav`, `Cursor`, um `main` vazio, `Footer`, `WhatsAppChat`.
- [ ] **Step 4:** Verificar no navegador: dock de vidro aparece e abre painéis; botão Menu no mobile (iframe 390); Esc fecha; cursor some em toque.
- [ ] **Step 5:** `tsc`, `vitest` e `build` verdes. Commit `feat: fundação visual no estilo Triccy`.

### Task 16: Carrinho na lógica da Beatrice, UI da Triccy

**Files:**
- Create: `components/Cart.tsx` (provider + painel), `lib/sacola.ts`, `lib/sacola.test.ts`
- Modify: remover `components/CartProvider.tsx`, `components/CartDrawer.tsx`, `components/IconeSacola.tsx` quando `Cart.tsx` os substituir

**Interfaces:**
- Consumes: `lib/cart.ts` (`adicionar`, `alterarQtd`, `remover`, `total`, `reconciliar`), `lib/whatsapp.ts` (`montarMensagem`, `linkWhatsapp`, `moeda`), `lib/storage.ts`, `byId`/`sizeOptions` de `data/catalog.ts`.
- Produces (`lib/sacola.ts`): `linhaDe(id: string, tamanho?: string): Linha` (nome/preço do catálogo; `tamanho` indefinido se a peça não tem tamanhos); `precisaTamanho(id: string): boolean`; `produtosParaReconciliar(): Produto[]` (converte `allProducts` para o `Produto` de `lib/types.ts` para usar `reconciliar`).
- Produces (`Cart.tsx`): `useCart(): { count: number; add(id: string, size?: string): void; addMany(ids: string[]): void; open(): void }` (mesma API que os componentes da Triccy usam) e `<CartProvider>`.

- [ ] **Step 1: Testes que falham** em `lib/sacola.test.ts`: `linhaDe` copia nome/preço do catálogo e deixa `tamanho` indefinido quando a peça não tem tamanhos; `precisaTamanho` é true para peça com `sizes` de mais de uma opção e false para cartão presente; `adicionar` duas vezes a mesma peça com tamanhos diferentes gera 2 linhas e com o mesmo tamanho soma `qtd`.
- [ ] **Step 2:** `npx vitest run lib/sacola` → FAIL; implementar `lib/sacola.ts`; → PASS.
- [ ] **Step 3:** `Cart.tsx`: provider sobre `lib/storage` + `lib/cart` (hidrata em `useEffect`, reconcilia com o catálogo, persiste só após hidratar); `add` abre o painel; `add` de peça que `precisaTamanho` sem tamanho não adiciona e abre o painel/foca o seletor da peça no card (a UI do card exige tamanho antes). Painel no visual da Triccy (porte da UI de `triccy-site/.../Cart.tsx`): linhas com tamanho/quantidade, total, campos opcionais nome/cidade, "Finalizar pelo WhatsApp" via `linkWhatsapp`, desabilitado se vazia; foco preso, Esc fecha, `inert` quando fechado.
- [ ] **Step 4:** Verificar no navegador: adicionar, alterar quantidade, recarregar (persiste), sacola corrompida no storage (`[null]`) não quebra, URL `wa.me` correta com `&` no nome.
- [ ] **Step 5:** `tsc`, `vitest`, `build` verdes. Commit `feat: sacola com a lógica da Beatrice e visual Triccy`.

### Task 17: Hero, Categorias, Manifesto, Looks

**Files:**
- Create: `components/Hero.tsx`, `components/Categorias.tsx`, `components/Manifesto.tsx`, `components/Looks.tsx` (sobrescrevem os da rodada anterior)
- Modify: `app/page.tsx`; remover `components/Loader.tsx`, `LenteVidro.tsx`, `MonteSeuLook.tsx` se ficarem sem uso

**Interfaces:**
- Consumes: `heroReels`, `categories`, `allProducts`, `looks`, `byId`, `brl`, `waLink`, `useCart().add/addMany`.

- [ ] **Step 1:** `Hero` (mosaico de 4 colunas, título "Moda com elegância e exclusividade", CTA "Ver os looks"): cada coluna é `Media` com `video` + `poster`; se `heroReels` tiver menos de 4 itens ou o vídeo falhar (`onError`), a coluna mostra a foto de poster, sem coluna vazia. Marquee abaixo com frases: "Moda com elegância e exclusividade", "Peças selecionadas", "Enviamos para todo o Brasil", "Compre pelo WhatsApp".
- [ ] **Step 2:** `Categorias` (lista gigante + fotos espalhadas, tarja de contraste): usa `categories`/`allProducts`; clicar filtra `Pecas` (estado compartilhado, mesmo mecanismo da Triccy) e rola até `#pecas`.
- [ ] **Step 3:** `Manifesto` (seção escura, reveal por scroll) com a copy provisória da Beatrice; sob `reduced-motion` o texto aparece inteiro.
- [ ] **Step 4:** `Looks` ("Compre o look", painel com peças, total, "Adicionar o look" → `addMany(look.pieces)`): look de 1 peça funciona; peça que exige tamanho pede a escolha no painel antes de adicionar.
- [ ] **Step 5:** Verificar no navegador (1536 px e iframe 390 px): hero com 4 colunas, categorias, manifesto, carrossel de looks e adicionar à sacola. `tsc`, `vitest`, `build` verdes. Commit `feat: hero, categorias, manifesto e looks no estilo Triccy`.

### Task 18: Campanha, Arara, Peças, Provadores, Elas usam, A Beatrice

**Files:**
- Create: `components/Campanha.tsx`, `components/Arara.tsx`, `components/Pecas.tsx`, `components/Provadores.tsx`, `components/ElasUsam.tsx`, `components/ABeatrice.tsx` (porte de `Dona.tsx`)

**Interfaces:**
- Consumes: `campanha`, `allProducts`, `categories`, `provadores`, `elasUsam`, `cover`, `sizeOptions`, `brl`, `poster`, `waLink`, `INSTAGRAM`, `useCart().add`.

- [ ] **Step 1:** Portar os 5 componentes com a marca/textos da Beatrice (Campanha: galeria horizontal com título "Em fotos"; Arara: peças penduradas, seção fixa no scroll via ScrollTrigger `pin`; Peças: grade com filtro por categoria, seletor de tamanho obrigatório nas peças que têm tamanhos, indisponível sem botão; Provadores e Elas usam com a mídia da Task 13).
- [ ] **Step 2:** `ABeatrice` (lugar da "Dona"): texto provisório sobre a loja, vídeo da fachada, endereço e botão de WhatsApp; marcar claramente no código `// provisório: história e foto da dona pendentes`.
- [ ] **Step 3:** Após o filtro de `Pecas` mudar, chamar `ScrollTrigger.refresh()` (efeito dependente do filtro) para não deixar gatilhos abaixo (Arara pinada, Provadores, Elas usam) em posições velhas. Garantir `gsap.matchMedia` com `prefers-reduced-motion` nos efeitos portados que não o tiverem (Arara sem pin e sem translação horizontal, Campanha sem animação).
- [ ] **Step 4:** Verificar no navegador: filtrar Peças e rolar até Elas usam (deve estar visível, não com opacidade 0); arara fixa e libera; adicionar peça com tamanho à sacola.
- [ ] **Step 5:** `tsc`, `vitest`, `build` verdes. Commit `feat: campanha, arara, peças, provadores, elas usam e a beatrice`.

### Task 19: Extras da Beatrice (Cartão Presente, Trocas, Visite a loja) e página final

**Files:**
- Create: `components/CartaoPresente.tsx`, `components/Trocas.tsx`, `components/VisiteALoja.tsx` (no estilo Triccy: títulos serifados gigantes, tokens da paleta, listras)
- Modify: `app/page.tsx` (ordem final), `data/catalog.ts` (`LOJA`: endereço, horário, trocas, mapa)

**Interfaces:**
- Produces: seções antes do Footer, na ordem: …Provadores → Elas usam → A Beatrice → Cartão Presente → Trocas → Visite a loja → Footer.

- [ ] **Step 1:** `CartaoPresente` com os 3 valores (usa `add(id)` sem tamanho); `Trocas` e `VisiteALoja` (endereço, horário, mapa em iframe com `title`, foto da loja) lendo `LOJA` de `catalog.ts` (exemplos marcados como tal).
- [ ] **Step 2:** `app/page.tsx` na ordem: Nav, Cursor, Hero, Marquee, Categorias, Manifesto, Looks, Campanha, Arara, Pecas, Provadores, ElasUsam, ABeatrice, CartaoPresente, Trocas, VisiteALoja, Footer, WhatsAppChat, tudo dentro de `CartProvider`.
- [ ] **Step 3:** Verificar no navegador o fluxo completo: hero → adicionar peça com tamanho e um cartão presente → alterar quantidade → finalizar; URL `wa.me` e mensagem decodificada corretas.
- [ ] **Step 4:** `tsc`, `vitest`, `build` verdes. Commit `feat: extras da Beatrice e ordem final da página`.

### Task 20: Limpeza e verificação final

**Files:**
- Modify: `README.md`; remover componentes e CSS não usados da rodada anterior (`Animar.tsx`, `Colecao.tsx`, `ElasUsam` antigo, `lib/motion.ts` etc., o que ficar órfão)

- [ ] **Step 1:** Procurar órfãos (`grep` por imports) e remover; `lib/looks.ts`/`data/looks.json` só se ficarem sem uso (e seus testes junto, de forma consciente).
- [ ] **Step 2:** `npx vitest run lib/marca` verde (nenhuma marca da Triccy); `tsc`, suíte completa e `npm run build` verdes.
- [ ] **Step 3:** Percorrer a página inteira em 1536 px e iframe 390 px: sem scroll horizontal, sem erro de console (ignorar o aviso de hidratação de extensão `data-vb-original-volume`), loader/cursor/menu corretos, `reduced-motion` desliga os efeitos (verificar o código dos matchMedia). Medir JS gzip dos chunks (≤ ~250 kB).
- [ ] **Step 4:** `README.md` atualizado (estrutura, onde trocar `data/catalog.ts`, mídia, pendências: WhatsApp, preços, dona, autorização, domínio/repo). Commit `docs: README e limpeza do redesign`.
