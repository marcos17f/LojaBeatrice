"use client";

import produtos from "@/data/produtos.json";
import { categoriasDe, filtroValido, rotulo } from "@/lib/categorias";
import type { Produto } from "@/lib/types";
import { useFiltro } from "./FiltroProvider";
import ProdutoCard from "./ProdutoCard";

const catalogo = produtos as Produto[];
const categorias = categoriasDe(catalogo);

export default function Colecao() {
  const { filtro: bruto, setFiltro } = useFiltro();
  const filtro = filtroValido(bruto, categorias);
  const lista = catalogo.filter((p) => p.categoria !== "cartao-presente");
  const visiveis = filtro === "todas" ? lista : lista.filter((p) => p.categoria === filtro);

  return (
    <section id="colecao" className="mx-auto max-w-6xl scroll-mt-4 px-4 py-20 sm:px-6">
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
