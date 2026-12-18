"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import looksJson from "@/data/looks.json";
import produtos from "@/data/produtos.json";
import { adicionarLook, escolhaCompleta, resolverProdutos, totalLook } from "@/lib/looks";
import type { Escolha, Produto } from "@/lib/types";
import { moeda } from "@/lib/whatsapp";
import { useCart } from "./CartProvider";
import Opcoes from "./Opcoes";

// look sem nenhuma peça válida no catálogo é descartado
const looks = looksJson.looks.flatMap((l) => {
  const pecas = resolverProdutos(l.itens.map((i) => i.produtoId), produtos as Produto[]);
  return pecas.length ? [{ ...l, pecas }] : [];
});

type Look = (typeof looks)[number];
type Opcao = { tamanho?: string; cor?: string };

function PainelLook({ look }: { look: Look }) {
  const { adicionar, setAberto } = useCart();
  const [sel, setSel] = useState<Record<string, Opcao>>({});
  const mudar = (id: string, campo: keyof Opcao, v: string) => setSel((s) => ({ ...s, [id]: { ...s[id], [campo]: v } }));

  const escolhas: Escolha[] = look.pecas.map((produto) => ({ produto, ...sel[produto.id] }));
  const disponiveis = escolhas.filter((e) => e.produto.disponivel);
  const pronto = disponiveis.length > 0 && disponiveis.every(escolhaCompleta);

  const comprar = () => {
    adicionarLook([], escolhas).forEach(adicionar);
    setAberto(true);
  };

  return (
    <div>
      <h3 className="mb-1 text-3xl">{look.nome}</h3>
      <p className="mb-6 text-sm text-cafe/70">Compre o look</p>
      <ul className="mb-6 space-y-6">
        {escolhas.map(({ produto }) => (
          <li key={produto.id} className="space-y-2">
            <p className="flex justify-between gap-4"><span>{produto.nome}</span><span>{moeda(produto.preco)}</span></p>
            {produto.disponivel ? (
              <>
                <Opcoes titulo={`Tamanho de ${produto.nome}`} lista={produto.tamanhos} atual={sel[produto.id]?.tamanho ?? ""} mudar={(v) => mudar(produto.id, "tamanho", v)} />
                <Opcoes titulo={`Cor de ${produto.nome}`} lista={produto.cores} atual={sel[produto.id]?.cor ?? ""} mudar={(v) => mudar(produto.id, "cor", v)} />
              </>
            ) : (
              <p className="text-sm uppercase tracking-widest text-cafe/60">Indisponível</p>
            )}
          </li>
        ))}
      </ul>
      <p className="mb-4 flex justify-between border-t border-cafe/20 pt-4 text-lg"><span>Total</span><span>{moeda(totalLook(escolhas))}</span></p>
      <button
        onClick={comprar}
        disabled={!pronto}
        className="w-full bg-cafe py-3 text-creme transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
      >
        {pronto ? "Adicionar o look" : "Escolha o tamanho para continuar"}
      </button>
    </div>
  );
}

export default function MonteSeuLook() {
  const [i, setI] = useState(0);
  const inicio = useRef<number | null>(null);
  if (looks.length === 0) return null;

  const ir = (n: number) => setI(Math.min(looks.length - 1, Math.max(0, n)));

  const soltar = (clientX: number, alvo: EventTarget | null) => {
    if (inicio.current === null) return;
    const dx = clientX - inicio.current;
    inicio.current = null;
    if (Math.abs(dx) > 40) return ir(i + (dx < 0 ? 1 : -1));
    const idx = Number((alvo as HTMLElement | null)?.closest("[data-look]")?.getAttribute("data-look"));
    if (Number.isInteger(idx) && idx !== i) ir(idx); // toque num card lateral o traz para o centro
  };

  return (
    <section id="monte-seu-look" className="bg-creme-escuro px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 data-revelar className="mb-10 text-4xl sm:text-5xl">Monte seu look</h2>
        <div className="grid items-center gap-10 md:grid-cols-[3fr_2fr]">
          <div
            role="group"
            aria-roledescription="carrossel"
            aria-label="Looks da Beatrice"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") ir(i - 1);
              if (e.key === "ArrowRight") ir(i + 1);
            }}
            className="relative"
          >
            <div
              className="relative mx-auto h-[26rem] w-full select-none overflow-hidden [perspective:1200px] [touch-action:pan-y] sm:h-[30rem]"
              onPointerDown={(e) => { inicio.current = e.clientX; }}
              onPointerUp={(e) => soltar(e.clientX, e.target)}
              onPointerCancel={() => { inicio.current = null; }}
            >
              {looks.map((l, idx) => {
                const d = idx - i;
                const a = Math.abs(d);
                return (
                  <div
                    key={l.id}
                    data-look={idx}
                    aria-hidden={a > 0}
                    className={`absolute left-1/2 top-4 aspect-[4/5] w-56 overflow-hidden bg-creme transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none sm:w-64 ${a > 0 ? "cursor-pointer blur-[2px]" : ""}`}
                    style={{
                      transform: `translateX(calc(-50% + ${d * 62}%)) translateZ(${-a * 140}px) rotateY(${-d * 26}deg) scale(${1 - a * 0.1})`,
                      opacity: a > 2 ? 0 : 1 - a * 0.28,
                      zIndex: 10 - a,
                      pointerEvents: a > 2 ? "none" : "auto",
                    }}
                  >
                    <Image src={l.foto} alt={`Look ${l.nome}`} fill sizes="16rem" draggable={false} className="object-cover" />
                  </div>
                );
              })}
            </div>
            {looks.length > 1 && (
              <div className="mt-2 flex justify-center gap-3">
                <button onClick={() => ir(i - 1)} disabled={i === 0} aria-label="Look anterior" className="h-11 w-11 border border-cafe/40 text-xl disabled:opacity-30">←</button>
                <button onClick={() => ir(i + 1)} disabled={i === looks.length - 1} aria-label="Próximo look" className="h-11 w-11 border border-cafe/40 text-xl disabled:opacity-30">→</button>
              </div>
            )}
          </div>
          <PainelLook key={looks[i].id} look={looks[i]} />
        </div>
      </div>
    </section>
  );
}
