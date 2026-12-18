import { describe, expect, test } from "vitest";
import { reconciliar } from "./cart";
import { catalogoParaReconciliar, faltaTamanho, linhaDe } from "./sacola";

describe("sacola sobre o catálogo", () => {
  test("linhaDe copia nome e preço do catálogo", () => {
    expect(linhaDe("vestido-branco", "M")).toEqual({
      id: "vestido-branco", nome: "Vestido Midi Branco", preco: 299.9, tamanho: "M", qtd: 1,
    });
  });

  test("linhaDe sem tamanho deixa o tamanho indefinido (escolhe-se na sacola)", () => {
    expect(linhaDe("vestido-branco").tamanho).toBeUndefined();
    expect(linhaDe("cartao-100")).toMatchObject({ preco: 100, tamanho: undefined, qtd: 1 });
  });

  test("linhaDe com id desconhecido lança", () => {
    expect(() => linhaDe("zzz")).toThrow();
  });

  test("faltaTamanho devolve só quem tem opções e está sem tamanho", () => {
    const sem = linhaDe("vestido-branco");
    const com = linhaDe("vestido-preto", "P");
    const cartao = linhaDe("cartao-200");
    expect(faltaTamanho([sem, com, cartao]).map((l) => l.id)).toEqual(["vestido-branco"]);
  });

  test("catalogoParaReconciliar permite reconciliar linhas salvas", () => {
    const ok = linhaDe("vestido-branco", "M");
    const velha = { ...ok, nome: "Nome antigo", preco: 1 };
    expect(reconciliar([velha], catalogoParaReconciliar())).toEqual([ok]);
    expect(reconciliar([{ ...ok, tamanho: "XG" }], catalogoParaReconciliar())).toEqual([]);
    expect(reconciliar([{ ...ok, id: "saiu-do-catalogo" }], catalogoParaReconciliar())).toEqual([]);
  });
});
