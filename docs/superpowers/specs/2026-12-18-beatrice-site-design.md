# Site Beatrice — Design

Boutique de moda feminina em Bom Jesus-PI (@_lojabeatrice, ~3 mil seguidores).
Fonte: perfil do Instagram em 18/12/2026.

## Objetivo
Vitrine premium com catálogo e carrinho. A compra termina no WhatsApp da loja:
o site monta o pedido, e pagamento e frete são combinados na conversa.
Sem gateway, sem backend, sem estoque em tempo real.

## Fora de escopo
Pagamento no site, cálculo de frete, login, painel/CMS, estoque em tempo real.

## Stack
Next.js (App Router) + TypeScript + Tailwind + GSAP. Hospedagem na Vercel.
Catálogo em `data/produtos.json`. Testes com Vitest.

## Visual
Boutique editorial. Fundo creme, texto marrom-café, detalhes dourados (a logo é
um "B" dourado sobre marrom). Título em serifada, corpo em sans leve.
Mobile primeiro, porque o tráfego vem do Instagram. Hero com formato próprio,
sem repetir o de outros sites. Respeitar `prefers-reduced-motion`.

## Seções (ordem da página)
1. Hero: slogan "Moda com elegância e exclusividade" + CTA WhatsApp
2. Elas usam✨: fotos de clientes com as peças
3. Coleção: cards filtráveis por categoria, com tamanho/cor e "Adicionar à sacola"
4. Agrotec Show: linha de moda do evento agro
5. Cartão Presente: item especial no carrinho (R$ 100, 200, 300)
6. Trocas: política da loja
7. Visite a loja: endereço (Rua Tabelião Raimundo José Rocha, s/n, Centro, Bom Jesus-PI), horário e mapa
8. Rodapé: Instagram, WhatsApp, bio.site/lojabeatrice

## Carrinho
- Gaveta lateral: alterar quantidade, remover item, subtotal.
- Estado em um contexto React; persiste em `localStorage` (leitura/escrita em
  try/catch, o site funciona sem ele).
- Cada linha é identificada por `id + tamanho + cor`.
- "Finalizar pelo WhatsApp" abre `https://wa.me/<número>?text=<mensagem>`.
  A mensagem lista itens (nome, tamanho, cor, quantidade, preço), subtotal e
  campos opcionais de nome e cidade.
- Peça esgotada aparece como indisponível e não pode ser adicionada.
- Sacola vazia: botão de finalizar desabilitado.

## Dados (`produtos.json`)
`id, nome, preco, categoria, fotos[], tamanhos[], cores[], disponivel, destaque`.
Configuração da loja (WhatsApp, endereço, horário, trocas) em `data/loja.json`.

## Testes
Vitest para a lógica pura: totais, chave da linha, adicionar/remover/alterar
quantidade e montagem da mensagem do WhatsApp (inclui encoding de acentos e `&`).
Verificação visual em mobile e desktop antes de entregar.

## Pendências (dados que o Instagram não fornece)
- Número do WhatsApp da loja
- Preços, tamanhos e cores reais das peças
- Fotos definitivas e autorização da loja para usá-las
- Horário de funcionamento e texto da política de trocas
- Domínio e repositório

Enquanto faltarem, usar dados de exemplo claramente marcados como tal em
`produtos.json`, para troca posterior.

## Riscos
- Sem estoque em tempo real, a confirmação de disponibilidade é manual no WhatsApp.
- Fotos tiradas do Instagram sem autorização não devem ir para produção.

---

# Adendo: efeitos da referência (VideoPrega) — 18/12/2026

Referência: `Desktop\VideoPrega.mp4`, gravação de uma landing de streetwear.
Decisão do Marcos: **mesmos efeitos e estrutura, com a identidade da Beatrice**
(creme/marrom/dourado, serifada, logo "B", fotos e vídeos da loja). Não copiar
textos, marca nem imagens da referência. A barra lateral do vídeo (aviso de plano
Pro) é interface de ferramenta e fica de fora.

## Nova ordem da página
Loader → Hero (vídeo + lente) → Categorias gigantes → Fora do provador →
A rua é sua (looks) → Coleção (grade, já existente) → Direto da arara →
Manifesto → Elas usam → Agrotec Show → Cartão Presente → Trocas → Visite a loja → Rodapé.

## Efeitos
1. **Loader**: o "B" dourado se desenha (SVG stroke) e a tela sobe. Uma vez por
   sessão (`sessionStorage` em try/catch). Sem animação sob `prefers-reduced-motion`.
2. **Hero**: vídeo da loja em tela cheia, título grande embaixo. Uma **lente de
   vidro** circular (CSS `backdrop-filter` + gradientes, sem Three.js) segue o
   mouse com `gsap.quickTo`; em toque, flutua sozinha. Substitui o hero em arco.
3. **Categorias gigantes**: lista em caixa alta (Todas/Vestidos/Conjuntos/Saias/
   Shorts, derivada do catálogo). A linha ativa ganha tarja marrom e miniaturas
   de peças deslizam pelas laterais. Clicar aplica o filtro da Coleção e rola até ela.
4. **Fora do provador**: foto grande da loja com pins; cada pin abre um cartão
   com a peça (nome, preço, tamanho) e "Adicionar à sacola". Pins em `data/looks.json`.
5. **A rua é sua**: carrossel 3D de looks (centro em foco, laterais desfocadas e
   menores), arrastável e com setas/teclado. Painel "Compre o look": peças do look,
   seletor de tamanho/cor por peça, total e "Adicionar o look" (soma as linhas ao
   carrinho existente, uma por peça).
6. **Direto da arara**: cartões de peças pendurados numa barra de latão por
   cabides; balançam ao passar o mouse (e ao entrar na tela, no toque).
7. **Manifesto**: seção escura com texto sobre a Beatrice que revela letra a
   letra com o scroll (GSAP SplitText + ScrollTrigger). Texto é copy provisória,
   a loja revisa.
8. **Rodapé**: "B" gigante dourado cortado na base.

## Dados novos
`data/looks.json`: `{ id, nome, foto, itens: [{ produtoId }] }` e, para o "Fora do
provador", `{ foto, pins: [{ x, y, produtoId }] }` (x/y em %). Um look pode ter 1
item; looks com 2+ peças dependem de fotos das peças soltas fornecidas pela loja.

## Lógica testável (Vitest)
- `adicionarLook(linhas, itens)`: soma uma linha por peça; ignora peça indisponível.
- `totalLook(itens)`: soma dos preços.
- Resolução de `produtoId` desconhecido em looks/pins: item ignorado, sem quebrar.

## Requisitos transversais
- `prefers-reduced-motion`: loader pulado, lente estática, sem split de letras
  (texto visível), carrossel sem transição longa.
- Mobile: tudo que depende de hover tem equivalente em toque; carrossel por swipe.
- Teclado: pins e carrossel focáveis, com `aria-label`; Esc fecha o cartão do pin.
- Performance: animar só `transform`/`opacity`; vídeo do hero sem áudio e com poster.
- Sem novo backend nem dependência de pago; SplitText vem no pacote `gsap`.

## Riscos
- A lente CSS é aproximação do orbe da referência, não refração real.
- Fotos de estúdio são de peça única; looks de várias peças exigem mais fotos.
- Mais efeitos aumentam o peso do JS; medir e adiar o que estiver abaixo da dobra.
