import type { Linha } from "./types";

const CHAVE = "beatrice:sacola";

const textoOuVazio = (v: unknown) => v === undefined || typeof v === "string";

// O storage é editável pelo usuário: só entra linha com a forma exata que o resto do código assume.
const ehLinha = (x: unknown): x is Linha => {
  const l = x as Record<string, unknown> | null;
  return (
    typeof l === "object" && l !== null &&
    typeof l.id === "string" && typeof l.nome === "string" &&
    typeof l.preco === "number" && Number.isFinite(l.preco) &&
    typeof l.qtd === "number" && Number.isInteger(l.qtd) && l.qtd > 0 &&
    textoOuVazio(l.tamanho) && textoOuVazio(l.cor)
  );
};

export function carregar(): Linha[] {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE) ?? "[]");
    return Array.isArray(dados) ? dados.filter(ehLinha) : [];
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
