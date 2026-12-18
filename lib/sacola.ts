import { allProducts, byId, sizeOptions, type Product } from "../data/catalog";
import type { Linha, Produto } from "./types";

// Ponte entre o catálogo dos componentes e a lógica testada da sacola (lib/cart.ts).
export function linhaDe(id: string, tamanho?: string): Linha {
  const p = byId(id);
  return { id: p.id, nome: p.name, preco: p.price ?? 0, tamanho: tamanho || undefined, qtd: 1 };
}

// Peças com mais de uma opção de tamanho e linha sem tamanho: o pedido ainda não pode sair.
export const faltaTamanho = (linhas: Linha[]): Linha[] =>
  linhas.filter((l) => !l.tamanho && sizeOptions(byId(l.id)).length > 1);

const comoProduto = (p: Product): Produto => ({
  id: p.id, nome: p.name, preco: p.price ?? 0, categoria: p.cat, fotos: p.imgs,
  tamanhos: sizeOptions(p), cores: [], disponivel: !p.soon,
});

export const catalogoParaReconciliar = (): Produto[] => allProducts.map(comoProduto);
