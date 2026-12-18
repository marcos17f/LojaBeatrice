"use client";

import { useState } from "react";
import produtos from "@/data/produtos.json";
import type { Produto } from "@/lib/types";
import ProdutoCard from "./ProdutoCard";

const rotulo = (c: string) => c.replace(/-/g, " ").replace(/^./, (m) => m.toUpperCase());

export default function Colecao() {
  const lista = (produtos as Produto[]).filter((p) => p.categoria !== "cartao-presente");
  const categorias = ["todas", ...new Set(lista.map((p) => p.categoria))];
  const [filtro, setFiltro] = useState("todas");
  const visiveis = filtro === "todas" ? lista : lista.filter((p) => p.categoria === filtro);

  return (
    <section id="colecao" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h2 className="mb-8 text-4xl sm:text-5xl">Coleção</h2>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
        {categorias.map((c) => (
          <button
            key={c}
            aria-pressed={filtro === c}
            onClick={() => setFiltro(c)}
            className={`border px-4 py-1.5 text-sm transition-colors ${filtro === c ? "border-dourado bg-dourado text-creme" : "border-cafe/30"}`}
          >
            {rotulo(c)}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
        {visiveis.map((p) => (
          <ProdutoCard key={p.id} produto={p} />
        ))}
      </div>
    </section>
  );
}
