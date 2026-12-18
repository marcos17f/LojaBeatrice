# Site Beatrice

Vitrine da boutique Beatrice (Bom Jesus-PI) com catálogo e sacola de compras.
O pedido é finalizado pelo WhatsApp da loja: o site monta a mensagem e o
pagamento e o frete são combinados na conversa. Não há backend nem pagamento no site.

Next.js (App Router) + TypeScript + Tailwind + GSAP.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3500
npm test         # testes da sacola e da mensagem do WhatsApp
npm run build
```

## Onde trocar as informações

| O quê | Onde |
|---|---|
| WhatsApp, endereço, horário, política de trocas, links | `data/loja.json` |
| Peças, preços, tamanhos, cores, disponibilidade | `data/produtos.json` |
| Looks do carrossel e pins da foto "Veja no corpo" | `data/looks.json` |
| Fotos e vídeos | `public/midia/` |

`data/produtos.json` hoje é gerado por `data/gerar-produtos.cjs` (`node data/gerar-produtos.cjs`);
depois de ajustar os preços reais, dá para editar o JSON direto e apagar o script.

O número do WhatsApp deve ter DDI + DDD, só dígitos (ex.: `5589999999999`).
Peça indisponível: `"disponivel": false`.

## Efeitos da página

Loader com o "B" (1× por sessão), hero em vídeo com lente de vidro, categorias gigantes
que filtram a Coleção, "Veja no corpo" (pins na foto), "Monte seu look" (carrossel 3D),
"Na arara", manifesto com texto que aparece no scroll e rodapé com "B" gigante.
Tudo respeita `prefers-reduced-motion`. Em `data/looks.json`, cada look usa `produtoId`
de `data/produtos.json`; um look com mais de uma peça precisa de foto do conjunto completo.

## Pendências antes de publicar

- **WhatsApp real da loja**: o número em `data/loja.json` é um exemplo.
- **Preços reais**: os de `data/produtos.json` são de exemplo, assim como os ids `exemplo-*`.
- **Horário de funcionamento e texto de trocas**: são exemplos.
- **Fotos das peças soltas** (blusa, calça, bolsa) para looks com 2 ou mais peças; hoje cada look tem 1 peça.
- **Texto do manifesto** é provisório (`components/Manifesto.tsx`).
- **Autorização** da loja e das pessoas que aparecem nas fotos e vídeos.
- Domínio e repositório remoto.
