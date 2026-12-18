import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

// O redesign é inspirado em outro site; nada da marca dele pode vazar para a Beatrice.
const PROIBIDO = /triccy|tricô|trico\b|5517997721592|99772-?1592|daniela|perfil\.webp/i;
const PASTAS = ["app", "components", "data", "lib"];
const TEXTO = /\.(tsx?|css|json|cjs|mjs|md)$/;

const arquivos = (dir: string): string[] =>
  readdirSync(dir).flatMap((nome) => {
    const caminho = join(dir, nome);
    return statSync(caminho).isDirectory() ? arquivos(caminho) : TEXTO.test(nome) ? [caminho] : [];
  });

test("nenhum arquivo cita a marca ou o contato da referência", () => {
  const achados = PASTAS.flatMap(arquivos)
    .filter((f) => !f.endsWith("marca.test.ts"))
    .filter((f) => PROIBIDO.test(readFileSync(f, "utf8")));
  expect(achados).toEqual([]);
});
