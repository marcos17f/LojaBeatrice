import type { Linha, Produto } from "./types";

export const chaveLinha = (l: Pick<Linha, "id" | "tamanho" | "cor">) =>
  `${l.id}|${l.tamanho ?? ""}|${l.cor ?? ""}`;

export function adicionar(linhas: Linha[], nova: Linha): Linha[] {
  const chave = chaveLinha(nova);
  if (!linhas.some((l) => chaveLinha(l) === chave)) return [...linhas, nova];
  return linhas.map((l) => (chaveLinha(l) === chave ? { ...l, qtd: l.qtd + nova.qtd } : l));
}

export function alterarQtd(linhas: Linha[], chave: string, qtd: number): Linha[] {
  if (!Number.isInteger(qtd) || qtd < 0) return linhas;
  if (qtd === 0) return remover(linhas, chave);
  return linhas.map((l) => (chaveLinha(l) === chave ? { ...l, qtd } : l));
}

export const remover = (linhas: Linha[], chave: string): Linha[] =>
  linhas.filter((l) => chaveLinha(l) !== chave);

export const total = (linhas: Linha[]): number =>
  linhas.reduce((soma, l) => soma + l.preco * l.qtd, 0);

// Alinha linhas salvas ao catálogo atual: preço e nome frescos; some o que saiu, esgotou ou perdeu tamanho/cor.
export function reconciliar(linhas: Linha[], produtos: Produto[]): Linha[] {
  return linhas.flatMap((l) => {
    const p = produtos.find((x) => x.id === l.id);
    if (!p || !p.disponivel) return [];
    if (l.tamanho && !p.tamanhos.includes(l.tamanho)) return [];
    if (l.cor && !p.cores.includes(l.cor)) return [];
    return [{ ...l, nome: p.nome, preco: p.preco }];
  });
}

// Muda o tamanho de uma linha; se a mesma peça já existe nesse tamanho, soma as quantidades.
export function trocarTamanho(linhas: Linha[], chave: string, tamanho: string): Linha[] {
  const origem = linhas.find((l) => chaveLinha(l) === chave);
  if (!origem) return linhas;
  const destino = chaveLinha({ ...origem, tamanho });
  if (destino === chave) return linhas;
  const existente = linhas.find((l) => chaveLinha(l) === destino);
  if (!existente) return linhas.map((l) => (l === origem ? { ...l, tamanho } : l));
  return linhas.flatMap((l) => (l === origem ? [] : l === existente ? [{ ...l, qtd: l.qtd + origem.qtd }] : [l]));
}
