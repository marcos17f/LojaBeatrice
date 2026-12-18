import { afterEach, describe, expect, test, vi } from "vitest";
import { carregar, salvar } from "./storage";

const stub = (storage: Partial<Storage> | undefined) => vi.stubGlobal("localStorage", storage);

afterEach(() => vi.unstubAllGlobals());

describe("storage da sacola", () => {
  test("carregar devolve [] sem localStorage", () => {
    stub(undefined);
    expect(carregar()).toEqual([]);
  });

  test("carregar devolve [] quando getItem lança", () => {
    stub({ getItem: () => { throw new Error("bloqueado"); } });
    expect(carregar()).toEqual([]);
  });

  test("carregar devolve [] para JSON corrompido ou que não é array", () => {
    stub({ getItem: () => "{x" });
    expect(carregar()).toEqual([]);
    stub({ getItem: () => '{"a":1}' });
    expect(carregar()).toEqual([]);
  });

  test("carregar devolve as linhas salvas", () => {
    const linhas = [{ id: "a", nome: "A", preco: 1, qtd: 1 }];
    stub({ getItem: () => JSON.stringify(linhas) });
    expect(carregar()).toEqual(linhas);
  });

  test("salvar não lança quando setItem lança", () => {
    stub({ setItem: () => { throw new Error("cheio"); } });
    expect(() => salvar([])).not.toThrow();
  });
});
