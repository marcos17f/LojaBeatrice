import { describe, expect, test } from "vitest";
import { adicionar, alterarQtd, chaveLinha, reconciliar, remover, total, trocarTamanho } from "./cart";
import type { Linha, Produto } from "./types";

const vestido: Linha = { id: "v1", nome: "Vestido", preco: 100, tamanho: "M", cor: "rosa", qtd: 1 };

describe("carrinho", () => {
  test("chaveLinha combina id, tamanho e cor", () => {
    expect(chaveLinha(vestido)).toBe("v1|M|rosa");
    expect(chaveLinha({ id: "c1" })).toBe("c1||");
  });

  test("adicionar soma a quantidade quando a chave é a mesma", () => {
    const r = adicionar([vestido], { ...vestido, qtd: 2 });
    expect(r).toHaveLength(1);
    expect(r[0].qtd).toBe(3);
  });

  test("adicionar cria linha separada para outro tamanho", () => {
    const r = adicionar([vestido], { ...vestido, tamanho: "G" });
    expect(r).toHaveLength(2);
  });

  test("alterarQtd para 0 remove a linha", () => {
    expect(alterarQtd([vestido], chaveLinha(vestido), 0)).toEqual([]);
  });

  test("alterarQtd ignora valor negativo ou não inteiro", () => {
    expect(alterarQtd([vestido], chaveLinha(vestido), -1)).toEqual([vestido]);
    expect(alterarQtd([vestido], chaveLinha(vestido), 1.5)).toEqual([vestido]);
  });

  test("alterarQtd atualiza a quantidade", () => {
    expect(alterarQtd([vestido], chaveLinha(vestido), 4)[0].qtd).toBe(4);
  });

  test("remover tira só a linha da chave", () => {
    const g = { ...vestido, tamanho: "G" };
    expect(remover([vestido, g], chaveLinha(vestido))).toEqual([g]);
  });

  test("total soma preco * qtd e vazio é 0", () => {
    expect(total([{ ...vestido, qtd: 2 }, { ...vestido, id: "x", preco: 50 }])).toBe(250);
    expect(total([])).toBe(0);
  });
});

describe("reconciliar com o catálogo", () => {
  const produto: Produto = {
    id: "v1", nome: "Vestido Novo", preco: 120, categoria: "vestidos", fotos: [],
    tamanhos: ["M"], cores: ["rosa"], disponivel: true,
  };

  test("atualiza nome e preço a partir do catálogo", () => {
    const r = reconciliar([vestido], [produto]);
    expect(r).toEqual([{ ...vestido, nome: "Vestido Novo", preco: 120 }]);
  });

  test("descarta peça que saiu do catálogo ou ficou indisponível", () => {
    expect(reconciliar([vestido], [])).toEqual([]);
    expect(reconciliar([vestido], [{ ...produto, disponivel: false }])).toEqual([]);
  });

  test("descarta linha com tamanho ou cor que não existem mais", () => {
    expect(reconciliar([{ ...vestido, tamanho: "GG" }], [produto])).toEqual([]);
    expect(reconciliar([{ ...vestido, cor: "azul" }], [produto])).toEqual([]);
  });
});

describe("trocarTamanho", () => {
  const sem: Linha = { id: "v1", nome: "Vestido", preco: 100, qtd: 1 };

  test("define o tamanho de uma linha sem tamanho", () => {
    const r = trocarTamanho([sem], chaveLinha(sem), "M");
    expect(r).toEqual([{ ...sem, tamanho: "M" }]);
  });

  test("junta as quantidades se a mesma peça já existe no tamanho escolhido", () => {
    const m: Linha = { ...sem, tamanho: "M", qtd: 2 };
    const r = trocarTamanho([sem, m], chaveLinha(sem), "M");
    expect(r).toEqual([{ ...m, qtd: 3 }]);
  });

  test("chave desconhecida não muda nada", () => {
    expect(trocarTamanho([sem], "zzz", "M")).toEqual([sem]);
  });
});
