"use client";

import { useGSAP } from "@gsap/react";
import { useRef, type ReactNode } from "react";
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
  return <main ref={raiz}>{children}</main>;
}
