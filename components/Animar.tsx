"use client";

import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";
import { revelar } from "@/lib/motion";

export default function Animar({ children }: { children: ReactNode }) {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const ctx = revelar(raiz.current!);
      return () => ctx.revert();
    },
    { scope: raiz },
  );

  // filtro, imagens e fontes mudam a altura da página: os gatilhos de scroll precisam recalcular
  useEffect(() => {
    let quadro = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    ro.observe(raiz.current!);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(quadro);
    };
  }, []);

  return <main ref={raiz}>{children}</main>;
}
