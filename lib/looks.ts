import { adicionar } from "./cart";
import type { Escolha, Linha, Produto } from "./types";

export const resolverProdutos = (ids: string[], produtos: Produto[]): Produto[] =>
  ids.flatMap((id) => produtos.find((p) => p.id === id) ?? []);

const valida = (lista: string[], v?: string) => lista.length === 0 || (v !== undefined && lista.includes(v));

export const escolhaCompleta = (e: Escolha): boolean =>
  e.produto.disponivel && valida(e.produto.tamanhos, e.tamanho) && valida(e.produto.cores, e.cor);

export const totalLook = (escolhas: Escolha[]): number =>
  escolhas.filter((e) => e.produto.disponivel).reduce((s, e) => s + e.produto.preco, 0);

export const adicionarLook = (linhas: Linha[], escolhas: Escolha[]): Linha[] =>
  escolhas.filter(escolhaCompleta).reduce(
    (acc, e) =>
      adicionar(acc, { id: e.produto.id, nome: e.produto.nome, preco: e.produto.preco, tamanho: e.tamanho, cor: e.cor, qtd: 1 }),
    linhas,
  );
