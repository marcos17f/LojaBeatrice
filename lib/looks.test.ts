import { describe, expect, test } from "vitest";
import looks from "../data/looks.json";
import produtosJson from "../data/produtos.json";
import { adicionarLook, escolhaCompleta, resolverProdutos, totalLook } from "./looks";
import type { Escolha, Produto } from "./types";

const base: Produto = {
  id: "a", nome: "A", preco: 100, categoria: "vestidos", fotos: [],
  tamanhos: ["P", "M"], cores: [], disponivel: true,
};
const sem: Produto = { ...base, id: "c", nome: "Cartão", preco: 50, tamanhos: [] };
const esgotado: Produto = { ...base, id: "e", disponivel: false };
const catalogo = [base, sem, esgotado];

describe("looks", () => {
  test("resolverProdutos ignora id desconhecido e mantém a ordem", () => {
    expect(resolverProdutos(["c", "zzz", "a"], catalogo).map((p) => p.id)).toEqual(["c", "a"]);
  });

  test("escolhaCompleta exige disponibilidade e opções válidas", () => {
    expect(escolhaCompleta({ produto: esgotado, tamanho: "P" })).toBe(false);
    expect(escolhaCompleta({ produto: base })).toBe(false);
    expect(escolhaCompleta({ produto: base, tamanho: "GG" })).toBe(false);
    expect(escolhaCompleta({ produto: base, tamanho: "P" })).toBe(true);
    expect(escolhaCompleta({ produto: sem })).toBe(true);
  });

  test("totalLook soma só as peças disponíveis", () => {
    expect(totalLook([{ produto: base }, { produto: sem }, { produto: esgotado }])).toBe(150);
  });

  test("adicionarLook cria uma linha por escolha completa e ignora o resto", () => {
    const escolhas: Escolha[] = [{ produto: base, tamanho: "P" }, { produto: base }, { produto: esgotado, tamanho: "P" }, { produto: sem }];
    const r = adicionarLook([], escolhas);
    expect(r.map((l) => [l.id, l.tamanho, l.qtd])).toEqual([["a", "P", 1], ["c", undefined, 1]]);
  });

  test("adicionar o mesmo look duas vezes soma a quantidade", () => {
    const escolhas: Escolha[] = [{ produto: base, tamanho: "M" }];
    const r = adicionarLook(adicionarLook([], escolhas), escolhas);
    expect(r).toHaveLength(1);
    expect(r[0].qtd).toBe(2);
  });
});

describe("data/looks.json", () => {
  test("todo produtoId de looks e pins existe em produtos.json", () => {
    const ids = new Set((produtosJson as Produto[]).map((p) => p.id));
    const usados = [...looks.looks.flatMap((l) => l.itens.map((i) => i.produtoId)), ...looks.cena.pins.map((p) => p.produtoId)];
    expect(usados.length).toBeGreaterThan(0);
    for (const id of usados) expect(ids.has(id)).toBe(true);
  });
});
