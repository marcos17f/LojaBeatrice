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
| Fotos e vídeos | `public/midia/` |

`data/produtos.json` hoje é gerado por `data/gerar-produtos.cjs` (`node data/gerar-produtos.cjs`);
depois de ajustar os preços reais, dá para editar o JSON direto e apagar o script.

O número do WhatsApp deve ter DDI + DDD, só dígitos (ex.: `5589999999999`).
Peça indisponível: `"disponivel": false`.

## Pendências antes de publicar

- **WhatsApp real da loja**: o número em `data/loja.json` é um exemplo.
- **Preços reais**: os de `data/produtos.json` são de exemplo, assim como os ids `exemplo-*`.
- **Horário de funcionamento e texto de trocas**: são exemplos.
- **Autorização** da loja e das pessoas que aparecem nas fotos e vídeos.
- Domínio e repositório remoto.
