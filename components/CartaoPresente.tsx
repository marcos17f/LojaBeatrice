"use client";

import { useState } from "react";
import produtos from "@/data/produtos.json";
import type { Produto } from "@/lib/types";
import { moeda } from "@/lib/whatsapp";
import { useCart } from "./CartProvider";

export default function CartaoPresente() {
  const { adicionar, setAberto } = useCart();
  const cartoes = (produtos as Produto[]).filter((p) => p.categoria === "cartao-presente");
  const [escolhido, setEscolhido] = useState(cartoes[0]?.id ?? "");
  const cartao = cartoes.find((c) => c.id === escolhido);

  const comprar = () => {
    if (!cartao) return;
    adicionar({ id: cartao.id, nome: cartao.nome, preco: cartao.preco, qtd: 1 });
    setAberto(true);
  };

  return (
    <section id="cartao-presente" className="bg-creme-escuro px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="mb-4 text-4xl sm:text-5xl">Cartão Presente</h2>
        <p className="mb-8">Presenteie com elegância: ela escolhe a peça que mais gostar.</p>
        <div role="group" aria-label="Valor do cartão" className="mb-8 flex justify-center gap-3">
          {cartoes.map((c) => (
            <button
              key={c.id}
              aria-pressed={escolhido === c.id}
              onClick={() => setEscolhido(c.id)}
              className={`border px-5 py-2 transition-colors ${escolhido === c.id ? "border-cafe bg-cafe text-creme" : "border-cafe/30"}`}
            >
              {moeda(c.preco)}
            </button>
          ))}
        </div>
        <button onClick={comprar} className="bg-dourado px-8 py-3 text-creme">Adicionar à sacola</button>
      </div>
    </section>
  );
}
