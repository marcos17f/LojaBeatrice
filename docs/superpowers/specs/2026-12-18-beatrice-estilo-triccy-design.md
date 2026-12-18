# Site Beatrice — Estilo Triccy (redesign) — 18/12/2026

Substitui a camada visual da rodada "efeitos" (branch `feat/site`, mantido intacto).
O Marcos não gostou do resultado e pediu o site "igual ao da Triccy".

Referência: `Desktop\Minhas Pastas\triccy-site` (Next + GSAP, ~1.500 linhas em `src/`).
Decisão: **mesmo layout, componentes e efeitos da Triccy; identidade da Beatrice**
(creme + marrom-café `#3b2a20` + dourado `#b8913f`, logo "B"). Nada de "Triccy"
(nome, textos, links, fotos) no código ou na tela.

## Escopo
1. **Base**: portar os componentes da Triccy para `beatrice-site` (branch
   `feat/estilo-triccy`), trocando a paleta (verde → café, verde claro → dourado),
   marca, textos, links e dados. Layout, listras do fundo, tipografia gigante e
   efeitos ficam iguais.
2. **Seções (ordem da Triccy)**: Hero em mosaico de 4 colunas (vídeo/foto) com
   título gigante → Marquee de frases → Categorias (lista gigante + fotos) →
   Manifesto (texto escuro com reveal) → Looks ("Compre o look", carrossel com
   laterais desfocadas) → Campanha (galeria horizontal) → Arara (fixa no scroll) →
   Peças (grade filtrável) → Provadores → Elas usam → A Beatrice (no lugar de "Dona")
   → Rodapé.
3. **Extras da Beatrice** (a Triccy não tem), no mesmo estilo: Cartão Presente,
   Trocas e Visite a loja (endereço, horário, mapa), dentro de "A Beatrice"/rodapé
   ou como seções simples antes do rodapé.
4. **Componentes globais da Triccy**: DockNav (menu flutuante de vidro com painéis,
   versão mobile com botão Menu), Cursor customizado, WhatsAppChat (balão flutuante
   que continua a conversa no WhatsApp).
5. **Carrinho**: manter a lógica da Beatrice (`lib/cart.ts`, `lib/whatsapp.ts`,
   `lib/storage.ts`, com testes). A UI da sacola é refeita no visual da Triccy
   (gaveta/painel), com tamanho e quantidade, e o pedido sai pelo WhatsApp.
6. **Catálogo**: peças reais das fotos da Beatrice (as de `data/produtos.json`),
   com preços de exemplo, no formato que os componentes portados esperam.
7. **Mídia**: reaproveitar `public/midia/` e processar da pasta
   `Downloads\_lojabeatrice` o que faltar (mais vídeos verticais para o mosaico,
   fotos para campanha, provadores e elas usam). Fotos limpas, sem texto/preço.

## Fora de escopo
Backend, pagamento, CMS, estoque em tempo real, foto/história real da dona
(seção provisória), o script `ingest` da Triccy.

## Requisitos
- `prefers-reduced-motion` respeitado; mobile primeiro; teclado/foco nos controles.
- Sem scroll horizontal em 390 px; JS inicial ≤ ~250 kB gzip.
- Lógica testável mantida com Vitest (carrinho, mensagem do WhatsApp, storage,
  categorias, filtro).
- Sem menção a Claude/Anthropic em commits ou arquivos.

## Pendências (dados que não temos)
WhatsApp real, preços reais, horário, texto de trocas, história e foto da dona,
autorização de uso das fotos/vídeos, domínio e repositório.

## Riscos
- O mosaico precisa de 4 bons vídeos verticais; sem eles, usar fotos com zoom lento.
- Portar sem copiar a marca da Triccy: revisar o resultado procurando "triccy",
  "tricô", `@triccytrico`, o número de WhatsApp e links dela.
- Código da Triccy usa Next 16.4/React 19.3; o da Beatrice usa Next 16.5: conferir
  diferenças ao portar.
