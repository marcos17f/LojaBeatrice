import { total } from "./cart";
import type { Linha } from "./types";

// Intl devolve espaço não separável entre "R$" e o valor; troca por espaço comum.
export const moeda = (valor: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })
    .format(valor)
    .replace(/ /g, " ");

export function montarMensagem(
  linhas: Linha[],
  cliente: { nome?: string; cidade?: string } = {},
): string {
  const itens = linhas.map((l) => {
    const detalhe = [l.tamanho && `tam. ${l.tamanho}`, l.cor].filter(Boolean).join(", ");
    return `• ${l.qtd}x ${l.nome}${detalhe ? ` (${detalhe})` : ""} — ${moeda(l.preco)}`;
  });
  return [
    "Olá! Gostaria de fazer este pedido:",
    "",
    ...itens,
    "",
    `Subtotal: ${moeda(total(linhas))}`,
    ...(cliente.nome ? [`Nome: ${cliente.nome}`] : []),
    ...(cliente.cidade ? [`Cidade: ${cliente.cidade}`] : []),
  ].join("\n");
}

export const linkWhatsapp = (numero: string, mensagem: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
