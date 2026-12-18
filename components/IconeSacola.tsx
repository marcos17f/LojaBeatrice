"use client";

import { useCart } from "./CartProvider";

export default function IconeSacola() {
  const { qtdItens, setAberto } = useCart();
  return (
    <button
      onClick={() => setAberto(true)}
      aria-label={`Abrir sacola, ${qtdItens} ${qtdItens === 1 ? "item" : "itens"}`}
      className="fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2 bg-cafe px-5 text-creme shadow-lg"
    >
      Sacola
      <span className="min-w-6 bg-dourado px-2 text-center text-sm">{qtdItens}</span>
    </button>
  );
}
