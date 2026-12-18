"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef } from "react";

// Lente de vidro em CSS (aproximação do orbe da referência): segue o mouse, flutua em toque, fica parada sem movimento.
export default function LenteVidro() {
  const palco = useRef<HTMLDivElement>(null);
  const lente = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const centro = () => {
        const r = palco.current!.getBoundingClientRect();
        return { x: r.width / 2, y: r.height * 0.45 };
      };

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(lente.current, centro());
      });

      mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
        gsap.set(lente.current, centro());
        const x = gsap.quickTo(lente.current, "x", { duration: 0.7, ease: "power3" });
        const y = gsap.quickTo(lente.current, "y", { duration: 0.7, ease: "power3" });
        const mover = (e: PointerEvent) => {
          const r = palco.current!.getBoundingClientRect();
          x(e.clientX - r.left);
          y(e.clientY - r.top);
        };
        window.addEventListener("pointermove", mover);
        return () => window.removeEventListener("pointermove", mover);
      });

      mm.add("(prefers-reduced-motion: no-preference) and (pointer: coarse)", () => {
        const c = centro();
        gsap.set(lente.current, c);
        gsap.to(lente.current, { x: c.x + 70, y: c.y - 50, duration: 4, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });
    },
    { scope: palco },
  );

  return (
    <div ref={palco} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        ref={lente}
        className="absolute left-0 top-0 -ml-24 -mt-24 h-48 w-48 rounded-full border border-dourado/60 shadow-[inset_0_0_40px_rgba(255,255,255,0.35),0_10px_40px_rgba(0,0,0,0.25)] [backdrop-filter:blur(2px)_saturate(1.4)_brightness(1.1)]"
        style={{ background: "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.55), rgba(255,255,255,0.08) 45%, rgba(184,145,63,0.18))" }}
      />
    </div>
  );
}
