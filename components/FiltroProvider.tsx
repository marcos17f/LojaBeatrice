"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type FiltroCtx = { filtro: string; setFiltro: (v: string) => void };

const Ctx = createContext<FiltroCtx | null>(null);

export function FiltroProvider({ children }: { children: ReactNode }) {
  const [filtro, setFiltro] = useState("todas");
  return <Ctx.Provider value={{ filtro, setFiltro }}>{children}</Ctx.Provider>;
}

export function useFiltro(): FiltroCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useFiltro precisa estar dentro de FiltroProvider");
  return ctx;
}
