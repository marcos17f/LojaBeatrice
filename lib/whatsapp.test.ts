import { describe, expect, test } from "vitest";
import { linkWhatsapp, montarMensagem } from "./whatsapp";
import type { Linha } from "./types";

const linhas: Linha[] = [
  { id: "v1", nome: "Vestido Rosé", preco: 1234.5, tamanho: "M", cor: "rosa", qtd: 2 },
  { id: "c1", nome: "Cartão Presente", preco: 100, qtd: 1 },
];

describe("mensagem do WhatsApp", () => {
  test("lista itens com tamanho, cor, quantidade e preço", () => {
    const m = montarMensagem(linhas);
    expect(m).toContain("2x Vestido Rosé");
    expect(m).toContain("tam. M");
    expect(m).toContain("rosa");
    expect(m).toContain("R$ 1.234,50");
  });

  test("traz o subtotal formatado", () => {
    expect(montarMensagem(linhas)).toContain("R$ 2.569,00");
  });

  test("omite nome e cidade quando ausentes e inclui quando presentes", () => {
    expect(montarMensagem(linhas)).not.toContain("Nome:");
    const m = montarMensagem(linhas, { nome: "Ana", cidade: "Bom Jesus" });
    expect(m).toContain("Nome: Ana");
    expect(m).toContain("Cidade: Bom Jesus");
  });

  test("linkWhatsapp preserva &, # e acentos", () => {
    const texto = "Olá & #1 ção 💛";
    const url = linkWhatsapp("5589999999999", texto);
    expect(url.startsWith("https://wa.me/5589999999999?text=")).toBe(true);
    expect(decodeURIComponent(url.split("?text=")[1])).toBe(texto);
  });
});

test("mensagem mantém linhas em branco entre cabeçalho, itens e subtotal", () => {
  expect(montarMensagem(linhas)).toContain("pedido:\n\n•");
  expect(montarMensagem(linhas)).toContain("\n\nSubtotal:");
});
