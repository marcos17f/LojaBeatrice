import type { Linha } from "./types";

const CHAVE = "beatrice:sacola";

export function carregar(): Linha[] {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE) ?? "[]");
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

export function salvar(linhas: Linha[]): void {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(linhas));
  } catch {
    // storage bloqueado ou cheio: a sacola só deixa de persistir
  }
}
