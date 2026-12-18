"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import produtos from "@/data/produtos.json";
import type { Produto } from "@/lib/types";
import { moeda } from "@/lib/whatsapp";
import { useFiltro } from "./FiltroProvider";

gsap.registerPlugin(ScrollTrigger);

// destaques primeiro; completa com as demais até 5 peças
const vendaveis = (produtos as Produto[]).filter((p) => p.categoria !== "cartao-presente" && p.disponivel);
const pecas = [...vendaveis.filter((p) => p.destaque), ...vendaveis.filter((p) => !p.destaque)].slice(0, 5);

export default function NaArara() {
  const raiz = useRef<HTMLElement>(null);
  const { setFiltro } = useFiltro();

  // as peças balançam uma vez ao entrar na tela (toque não tem hover); sem movimento sob reduced-motion
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-cabide]",
          { rotate: 0 },
          {
            keyframes: { rotate: [5, -4, 2, 0] },
            duration: 1.6,
            ease: "sine.inOut",
            stagger: 0.12,
            scrollTrigger: { trigger: raiz.current, start: "top 75%", once: true },
          },
        );
      });
    },
    { scope: raiz },
  );

  const ver = (categoria: string) => {
    setFiltro(categoria);
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("colecao")?.scrollIntoView({ behavior: reduzido ? "auto" : "smooth" });
  };

  if (pecas.length === 0) return null;

  return (
    <section ref={raiz} id="na-arara" className="overflow-hidden px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 data-revelar className="mb-12 text-4xl sm:text-5xl">Na arara</h2>
        <div className="relative pt-6">
          <div aria-hidden="true" className="absolute left-0 right-0 top-6 h-1 rounded bg-gradient-to-r from-dourado/60 via-dourado to-dourado/60 shadow" />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
            {pecas.map((p) => (
              <li key={p.id} className="group">
                <button
                  data-cabide
                  onClick={() => ver(p.categoria)}
                  aria-label={`Ver ${p.categoria.replace(/-/g, " ")} na coleção: ${p.nome}`}
                  className="mx-auto flex w-full max-w-[11rem] origin-top flex-col items-center motion-safe:group-hover:animate-[balanco_1.4s_ease-in-out] motion-safe:group-focus-within:animate-[balanco_1.4s_ease-in-out]"
                >
                  <svg aria-hidden="true" viewBox="0 0 40 28" className="-mb-1 h-7 w-10 text-dourado">
                    <path d="M20 2 a4 4 0 1 1 4 4 q-4 1 -4 5 L2 24 h36 L20 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                  <span className="relative block aspect-[4/5] w-full overflow-hidden bg-creme-escuro shadow-md">
                    <Image src={p.fotos[0]} alt="" fill sizes="11rem" className="object-cover" />
                  </span>
                  <span className="mt-3 text-center text-sm leading-tight">{p.nome}</span>
                  <span className="text-sm text-cafe/70">{moeda(p.preco)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
