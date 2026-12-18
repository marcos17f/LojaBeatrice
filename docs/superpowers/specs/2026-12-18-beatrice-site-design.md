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
