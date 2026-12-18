import type { Produto } from "./types";

export const categoriasDe = (produtos: Produto[]): string[] => [
  "todas",
  ...new Set(produtos.map((p) => p.categoria).filter((c) => c !== "cartao-presente")),
];

export const filtroValido = (filtro: string, categorias: string[]): string =>
  categorias.includes(filtro) ? filtro : "todas";

export const rotulo = (c: string): string => c.replace(/-/g, " ").replace(/^./, (m) => m.toUpperCase());
