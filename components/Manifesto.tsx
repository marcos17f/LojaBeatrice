"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

// copy provisória: a loja revisa antes de publicar
const TEXTO =
  "Elegância não tem pressa. É escolher a peça certa, no momento certo. Na Beatrice, cada look é pensado para você se sentir bonita do primeiro olhar ao último brinde. De Bom Jesus para todo o Brasil.";

export default function Manifesto() {
  const raiz = useRef<HTMLElement>(null);
  const texto = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(texto.current!, { type: "words,chars" });
        gsap.fromTo(
          split.chars,
          { opacity: 0.15 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.05,
            scrollTrigger: { trigger: texto.current, start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
        return () => split.revert();
      });
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} id="manifesto" className="bg-cafe px-4 py-28 text-creme sm:px-6 sm:py-40">
      <p ref={texto} className="mx-auto max-w-4xl font-serif text-3xl leading-[1.2] sm:text-5xl lg:text-6xl">
        {TEXTO}
      </p>
    </section>
  );
}
