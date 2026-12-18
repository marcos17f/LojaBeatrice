"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import produtos from "@/data/produtos.json";
import * as cart from "@/lib/cart";
import { carregar, salvar } from "@/lib/storage";
import type { Linha, Produto } from "@/lib/types";

type CartCtx = {
  linhas: Linha[];
  adicionar: (l: Linha) => void;
  alterarQtd: (chave: string, qtd: number) => void;
  remover: (chave: string) => void;
  total: number;
  qtdItens: number;
  aberto: boolean;
  setAberto: (v: boolean) => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [linhas, setLinhas] = useState<Linha[]>([]);
  const [hidratado, setHidratado] = useState(false);
  const [aberto, setAberto] = useState(false);

  // lê o storage só no cliente, depois da hidratação, para não divergir do HTML do servidor
  useEffect(() => {
    setLinhas(cart.reconciliar(carregar(), produtos as Produto[]));
    setHidratado(true);
  }, []);

  useEffect(() => {
    if (hidratado) salvar(linhas);
  }, [linhas, hidratado]);

  const value: CartCtx = {
    linhas,
    adicionar: (l) => setLinhas((atual) => cart.adicionar(atual, l)),
    alterarQtd: (chave, qtd) => setLinhas((atual) => cart.alterarQtd(atual, chave, qtd)),
    remover: (chave) => setLinhas((atual) => cart.remover(atual, chave)),
    total: cart.total(linhas),
    qtdItens: linhas.reduce((n, l) => n + l.qtd, 0),
    aberto,
    setAberto,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart(): CartCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart precisa estar dentro de CartProvider");
  return ctx;
}
