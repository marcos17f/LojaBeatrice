import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Revela cada [data-revelar] ao entrar na tela; sem movimento sob prefers-reduced-motion.
export function revelar(container: HTMLElement): gsap.Context {
  return gsap.context(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set("[data-revelar]", { opacity: 0, y: 28 });
      ScrollTrigger.batch("[data-revelar]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.1, overwrite: true }),
      });
    });
  }, container);
}
