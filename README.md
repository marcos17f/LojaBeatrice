# Site Beatrice

Vitrine da boutique Beatrice (Bom Jesus-PI) com catálogo e sacola de compras.
O pedido é finalizado pelo WhatsApp da loja: o site monta a mensagem e o pagamento
e o frete são combinados na conversa. Não há backend nem pagamento no site.

Next.js (App Router) + TypeScript + GSAP, com layout e efeitos inspirados em um site de referência,
adaptados à identidade da Beatrice (creme, café e dourado).

## Rodar

```bash
npm install
npm run dev      # http://localhost:3500
npm test         # sacola, mensagem do WhatsApp, catálogo e "nenhuma marca de outro site"
npm run build
```

## Estrutura da página

Hero em mosaico de vídeos → faixa de frases → Categorias → Manifesto → Looks ("Monte seu look")
→ Coleção em fotos → Na arara → Peças → Provadores → Elas usam → A Beatrice → Cartão Presente
→ Trocas → Visite a loja → Rodapé. Menu flutuante de vidro, cursor e chat de WhatsApp em todas.
Os efeitos respeitam `prefers-reduced-motion`.

## Onde trocar as informações

| O quê | Onde |
|---|---|
| WhatsApp, Instagram, endereço, horário, política de trocas | `data/catalog.ts` (topo do arquivo) |
| Peças, preços, tamanhos, looks, listas de mídia | `data/catalog.ts` |
| Fotos e vídeos | `public/media/` |
| Cores e fontes | `app/globals.css` (variáveis no topo) e `app/layout.tsx` |
| Texto do manifesto e de "A Beatrice" | `components/Manifesto.tsx` e `components/ABeatrice.tsx` |

O número do WhatsApp deve ter DDI + DDD, só dígitos (ex.: `5589999999999`).
Um look com várias peças é `pieces: ["id-1", "id-2"]` em `looks`, com fotos das peças soltas.

### Mídia

`scripts/midia.py` otimiza as fotos e vídeos escolhidos da pasta baixada do Instagram
(`Downloads\_lojabeatrice`, que não vai para o repositório) para `public/media`. A escolha está em
`scripts/midia.json` (nomes dos arquivos). Precisa de Pillow e ffmpeg.

## Pendências antes de publicar

- **WhatsApp real da loja**: o número em `data/catalog.ts` é um exemplo.
- **Preços reais**: os de `data/catalog.ts` são de exemplo.
- **Horário de funcionamento e texto de trocas**: são exemplos.
- **A Beatrice**: texto provisório; faltam a história e a foto da dona.
- **Manifesto**: texto provisório, a loja revisa.
- **Fotos das peças soltas** (blusa, calça, bolsa) para looks com 2 ou mais peças; hoje cada look tem 1 peça.
- **Autorização** da loja e das pessoas que aparecem nas fotos e vídeos.
- Domínio e repositório remoto.
