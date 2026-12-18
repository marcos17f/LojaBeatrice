"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import looks from "@/data/looks.json";
import produtos from "@/data/produtos.json";
import { resolverProdutos } from "@/lib/looks";
import type { Produto } from "@/lib/types";
import ProdutoCard from "./ProdutoCard";

const { cena } = looks;
// pin com produtoId desconhecido é omitido, nunca quebra a página
const pins = cena.pins.flatMap((pin) => {
  const [produto] = resolverProdutos([pin.produtoId], produtos as Produto[]);
  return produto ? [{ ...pin, produto }] : [];
});

export default function VejaNoCorpo() {
  const [aberto, setAberto] = useState<string | null>(null);
  const botoes = useRef<Record<string, HTMLButtonElement | null>>({});
  const painel = useRef<HTMLDivElement>(null);
  const atual = pins.find((p) => p.produto.id === aberto)?.produto;

  const abrir = (id: string) => {
    setAberto(id);
    requestAnimationFrame(() => painel.current?.focus());
  };

  const fechar = () => {
    if (aberto) botoes.current[aberto]?.focus();
    setAberto(null);
  };

  if (pins.length === 0) return null;

  return (
    <section
      id="veja-no-corpo"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6"
      onKeyDown={(e) => e.key === "Escape" && fechar()}
    >
      <h2 data-revelar className="mb-2 text-4xl sm:text-5xl">Veja no corpo</h2>
      <p data-revelar className="mb-10">Toque nos pontos da foto para conhecer a peça.</p>
      <div className="grid items-start gap-8 md:grid-cols-2">
        <div data-revelar className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden bg-creme-escuro">
          <Image src={cena.foto} alt="Cliente na loja Beatrice usando um conjunto jeans" fill sizes="(min-width: 768px) 28rem, 100vw" className="object-cover" />
          {pins.map(({ x, y, produto }) => (
            <button
              key={produto.id}
              ref={(el) => { botoes.current[produto.id] = el; }}
              onClick={() => abrir(produto.id)}
              aria-label={`Ver ${produto.nome}`}
              aria-expanded={aberto === produto.id}
              className="absolute grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <span aria-hidden="true" className="absolute h-full w-full animate-ping rounded-full bg-dourado/50 motion-reduce:animate-none" />
              <span aria-hidden="true" className="relative h-4 w-4 rounded-full border-2 border-creme bg-dourado shadow" />
            </button>
          ))}
        </div>

        <div ref={painel} tabIndex={-1} aria-live="polite" className="outline-none md:sticky md:top-8">
          {atual ? (
            <div className="max-w-xs">
              <ProdutoCard key={atual.id} produto={atual} />
              <button onClick={fechar} className="mt-4 text-sm underline">Fechar</button>
            </div>
          ) : (
            <p className="text-cafe/70">Escolha um ponto na foto para ver o nome, o preço e adicionar à sacola.</p>
          )}
        </div>
      </div>
    </section>
  );
}
