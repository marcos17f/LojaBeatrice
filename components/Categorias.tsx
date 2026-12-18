"use client";

import Image from "next/image";
import { useState } from "react";
import produtos from "@/data/produtos.json";
import { categoriasDe, filtroValido, rotulo } from "@/lib/categorias";
import type { Produto } from "@/lib/types";
import { useFiltro } from "./FiltroProvider";

const catalogo = produtos as Produto[];
const categorias = categoriasDe(catalogo);

// duas fotos de peças da categoria para as laterais; "todas" mistura as primeiras do catálogo
const miniaturas = (c: string) =>
  catalogo.filter((p) => p.categoria !== "cartao-presente" && (c === "todas" || p.categoria === c)).slice(0, 2);

export default function Categorias() {
  const { filtro: bruto, setFiltro } = useFiltro();
  const filtro = filtroValido(bruto, categorias);
  const [foco, setFoco] = useState<string | null>(null);
  const ativa = foco ?? filtro;

  const escolher = (c: string) => {
    setFiltro(c);
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("colecao")?.scrollIntoView({ behavior: reduzido ? "auto" : "smooth" });
  };

  return (
    <section aria-label="Categorias" className="overflow-hidden px-4 py-24 text-center sm:px-6" onPointerLeave={() => setFoco(null)}>
      <ul className="mx-auto max-w-5xl">
        {categorias.map((c) => {
          const on = ativa === c;
          return (
            <li key={c} data-revelar className="relative">
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 inset-y-1 origin-center bg-cafe transition-transform duration-500 ease-out ${on ? "scale-x-100" : "scale-x-0"}`}
              />
              {miniaturas(c).map((p, i) => (
                <span
                  key={p.id}
                  aria-hidden="true"
                  className={`absolute top-1/2 hidden h-16 w-12 -translate-y-1/2 overflow-hidden transition-[transform,opacity] duration-500 ease-out sm:block ${i === 0 ? "left-[8%]" : "right-[8%]"} ${on ? "translate-x-0 opacity-100" : i === 0 ? "-translate-x-10 opacity-0" : "translate-x-10 opacity-0"}`}
                >
                  <Image src={p.fotos[0]} alt="" fill sizes="48px" className="object-cover" />
                </span>
              ))}
              <button
                onPointerEnter={() => setFoco(c)}
                onFocus={() => setFoco(c)}
                onBlur={() => setFoco(null)}
                onClick={() => escolher(c)}
                aria-pressed={filtro === c}
                className={`relative w-full py-2 font-serif text-5xl uppercase leading-none tracking-tight transition-colors duration-300 sm:text-7xl lg:text-8xl ${on ? "text-creme" : "text-cafe"}`}
              >
                {rotulo(c)}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
