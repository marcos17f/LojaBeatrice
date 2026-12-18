import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import {
  WHATSAPP, allProducts, brl, byId, campanha, categories, cover, elasUsam, heroReels,
  fachada, looks, poster, provadores, sizeOptions, waLink,
} from "../data/catalog";

const noDisco = (caminho: string) => existsSync(join(process.cwd(), "public", caminho));

describe("helpers do catálogo", () => {
  test("sizeOptions lê os formatos de tamanho", () => {
    const p = (sizes?: string) => ({ ...allProducts[0], sizes });
    expect(sizeOptions(p("P/M/G"))).toEqual(["P", "M", "G"]);
    expect(sizeOptions(p("M e G"))).toEqual(["M", "G"]);
    expect(sizeOptions(p("Tamanho único"))).toEqual(["Único"]);
    expect(sizeOptions(p(undefined))).toEqual([]);
  });

  test("brl formata em reais e Consulte quando não há preço", () => {
    expect(brl(289.9).replace(/ /g, " ")).toBe("R$ 289,90");
    expect(brl(undefined)).toBe("Consulte");
  });

  test("waLink preserva & e acentos", () => {
    const url = waLink("Olá & ção #1");
    expect(url.startsWith(`https://wa.me/${WHATSAPP}?text=`)).toBe(true);
    expect(decodeURIComponent(url.split("?text=")[1])).toBe("Olá & ção #1");
  });

  test("poster troca .mp4 por .jpg", () => {
    expect(poster("/media/reels/r1.mp4")).toBe("/media/reels/r1.jpg");
  });

  test("byId lança para id desconhecido", () => {
    expect(() => byId("zzz")).toThrow();
  });
});

describe("integridade dos dados", () => {
  test("categorias não incluem cartão presente e toda peça tem categoria válida", () => {
    const ids = [...categories.map((c) => c.id), "cartao-presente"];
    expect(categories.some((c) => (c.id as string) === "cartao-presente")).toBe(false);
    for (const p of allProducts) expect(ids).toContain(p.cat);
  });

  test("ids de produtos são únicos", () => {
    expect(new Set(allProducts.map((p) => p.id)).size).toBe(allProducts.length);
  });

  test("todo look aponta para peças e capa existentes", () => {
    expect(looks.length).toBeGreaterThan(0);
    for (const l of looks) {
      expect(noDisco(l.cover), l.cover).toBe(true);
      expect(l.pieces.length).toBeGreaterThan(0);
      for (const id of l.pieces) expect(() => byId(id)).not.toThrow();
    }
  });

  test("todo arquivo de mídia referenciado existe em public/", () => {
    const arquivos = [
      ...allProducts.flatMap((p) => [...p.imgs, ...(p.video ? [p.video] : [])]),
      ...campanha, ...elasUsam, ...provadores, ...heroReels, fachada,
      ...[...provadores, ...heroReels, fachada].map(poster),
    ];
    for (const a of arquivos) expect(noDisco(a), a).toBe(true);
    for (const p of allProducts) expect(cover(p), p.id).toBeTruthy();
  });

  test("hero tem 4 vídeos", () => {
    expect(heroReels).toHaveLength(4);
  });
});
