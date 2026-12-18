"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef, useState } from "react";

const CHAVE = "beatrice:loader";

const jaViu = () => {
  try {
    return sessionStorage.getItem(CHAVE) === "1";
  } catch {
    return false; // storage bloqueado: mostra o loader, que some sozinho ao fim da animação
  }
};

const marcar = () => {
  try {
    sessionStorage.setItem(CHAVE, "1");
  } catch {
    // sem storage o loader só aparece de novo na próxima visita
  }
};

export default function Loader() {
  const [ativo, setAtivo] = useState(true);
  const raiz = useRef<HTMLDivElement>(null);
  const tracado = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduzido || jaViu()) return setAtivo(false);

      const comprimento = tracado.current!.getTotalLength();
      gsap.set(tracado.current, { strokeDasharray: comprimento, strokeDashoffset: comprimento });
      gsap
        .timeline({ onComplete: () => { marcar(); setAtivo(false); } })
        .to(tracado.current, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" })
        .to(tracado.current, { fillOpacity: 1, duration: 0.3 }, "-=0.2")
        .to(raiz.current, { yPercent: -100, duration: 0.8, ease: "power3.inOut" }, "+=0.2");
    },
    { scope: raiz },
  );

  if (!ativo) return null;
  return (
    <div ref={raiz} aria-hidden="true" className="loader-tela fixed inset-0 z-[100] grid place-items-center bg-creme">
      <svg viewBox="0 0 110 100" className="h-28 w-28">
        <path
          ref={tracado}
          d="M28 10 H58 C78 10 78 46 58 46 H28 M28 46 H62 C84 46 84 90 62 90 H28 V10"
          fill="var(--dourado)"
          fillOpacity="0"
          stroke="var(--dourado)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
