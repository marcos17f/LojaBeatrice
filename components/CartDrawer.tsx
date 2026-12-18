"use client";

import { useEffect, useRef, useState } from "react";
import loja from "@/data/loja.json";
import { chaveLinha } from "@/lib/cart";
import { linkWhatsapp, moeda, montarMensagem } from "@/lib/whatsapp";
import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const { linhas, alterarQtd, remover, total, aberto, setAberto } = useCart();
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");
  const painel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!aberto) return;
    const anterior = document.activeElement as HTMLElement | null;
    const focaveis = () =>
      painel.current?.querySelectorAll<HTMLElement>("button:not([disabled]), input, a[href]") ?? [];
    focaveis()[0]?.focus();

    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setAberto(false);
      if (e.key !== "Tab") return;
      const lista = Array.from(focaveis());
      if (!lista.length) return;
      const primeiro = lista[0];
      const ultimo = lista[lista.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primeiro.focus();
      }
    };
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("keydown", aoTeclar);
      anterior?.focus();
    };
  }, [aberto, setAberto]);

  const finalizar = () => {
    const msg = montarMensagem(linhas, { nome: nome.trim(), cidade: cidade.trim() });
    window.open(linkWhatsapp(loja.whatsapp, msg), "_blank", "noopener");
  };

  return (
    <div className={aberto ? "fixed inset-0 z-50" : "pointer-events-none fixed inset-0 z-50"} aria-hidden={!aberto} inert={!aberto}>
      <div
        className={`absolute inset-0 bg-cafe/40 transition-opacity duration-300 ${aberto ? "opacity-100" : "opacity-0"}`}
        onClick={() => setAberto(false)}
      />
      <aside
        ref={painel}
        role="dialog"
        aria-modal="true"
        aria-label="Sacola de compras"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-creme shadow-2xl transition-transform duration-300 ease-out ${aberto ? "translate-x-0" : "translate-x-full"}`}
      >
        <header className="flex items-center justify-between border-b border-cafe/15 px-6 py-5">
          <h2 className="text-2xl">Sua sacola</h2>
          <button onClick={() => setAberto(false)} aria-label="Fechar sacola" className="p-2 text-2xl leading-none">
            ×
          </button>
        </header>

        <ul className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {linhas.length === 0 && <li className="text-cafe/70">Sua sacola está vazia.</li>}
          {linhas.map((l) => {
            const chave = chaveLinha(l);
            return (
              <li key={chave} className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-normal">{l.nome}</p>
                  <p className="text-sm text-cafe/70">{[l.tamanho && `Tam. ${l.tamanho}`, l.cor].filter(Boolean).join(" · ")}</p>
                  <p className="text-sm">{moeda(l.preco)}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center border border-cafe/25">
                    <button className="px-3 py-1" aria-label={`Diminuir ${l.nome}`} onClick={() => alterarQtd(chave, l.qtd - 1)}>−</button>
                    <span className="min-w-6 text-center" aria-live="polite">{l.qtd}</span>
                    <button className="px-3 py-1" aria-label={`Aumentar ${l.nome}`} onClick={() => alterarQtd(chave, l.qtd + 1)}>+</button>
                  </div>
                  <button className="text-sm underline" onClick={() => remover(chave)}>Remover</button>
                </div>
              </li>
            );
          })}
        </ul>

        <footer className="space-y-3 border-t border-cafe/15 px-6 py-5">
          <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome (opcional)" aria-label="Seu nome" className="w-full border border-cafe/25 bg-transparent px-3 py-2" />
          <input value={cidade} onChange={(e) => setCidade(e.target.value)} placeholder="Sua cidade (opcional, para o frete)" aria-label="Sua cidade" className="w-full border border-cafe/25 bg-transparent px-3 py-2" />
          <p className="flex justify-between text-lg"><span>Subtotal</span><span>{moeda(total)}</span></p>
          <button
            onClick={finalizar}
            disabled={linhas.length === 0}
            className="w-full bg-cafe py-3 text-creme transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
          >
            Finalizar pelo WhatsApp
          </button>
          <p className="text-xs text-cafe/60">Pagamento e frete combinados na conversa.</p>
        </footer>
      </aside>
    </div>
  );
}
