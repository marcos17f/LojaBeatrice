import { describe, expect, test } from "vitest";
import { adicionar, alterarQtd, chaveLinha, remover, total } from "./cart";
import type { Linha } from "./types";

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
