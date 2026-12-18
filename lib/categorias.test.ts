import { describe, expect, test } from "vitest";
import { categoriasDe, filtroValido, rotulo } from "./categorias";
import type { Produto } from "./types";

const p = (id: string, categoria: string): Produto => ({
  id, nome: id, preco: 1, categoria, fotos: [], tamanhos: [], cores: [], disponivel: true,
});
const produtos = [p("a", "vestidos"), p("b", "saias"), p("c", "vestidos"), p("d", "cartao-presente")];

describe("categorias", () => {
  test("categoriasDe começa com todas, sem repetir e sem cartão presente", () => {
    expect(categoriasDe(produtos)).toEqual(["todas", "vestidos", "saias"]);
  });

  test("filtroValido cai em todas quando a categoria não existe", () => {
    const cats = categoriasDe(produtos);
    expect(filtroValido("saias", cats)).toBe("saias");
    expect(filtroValido("sapatos", cats)).toBe("todas");
    expect(filtroValido("cartao-presente", cats)).toBe("todas");
  });

  test("rotulo capitaliza e troca hífen por espaço", () => {
    expect(rotulo("agrotec-show")).toBe("Agrotec show");
    expect(rotulo("todas")).toBe("Todas");
  });
});
