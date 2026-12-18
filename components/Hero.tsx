"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Media from "./Media"
import { heroReels, poster, waLink } from "@/data/catalog"

// Abertura em vídeo: faixas verticais lado a lado (reels da loja), título que sobe letra por letra
// e as faixas andam em velocidades diferentes quando o scroll começa.
export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    const ctx = gsap.context(() => {
      if (reduce) return
      gsap.from(".hero-char", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.035, delay: 0.2 })
      gsap.from(".hero-fade", { opacity: 0, y: 16, duration: 0.9, delay: 0.9, stagger: 0.12 })
      gsap.from(".hero-col", { clipPath: "inset(100% 0 0 0)", duration: 1.2, ease: "power3.inOut", stagger: 0.12 })
      gsap.utils.toArray<HTMLElement>(".hero-col video, .hero-col .ph").forEach((el, i) =>
        gsap.to(el, { yPercent: 6 + i * 3, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } }),
      )
    }, root)
    return () => ctx.revert()
  }, [])

  const line = (t: string) => (
    <span className="hero-line">
      {[...t].map((c, i) => <span key={i} className="hero-char">{c === " " ? " " : c}</span>)}
    </span>
  )

  return (
    <section id="topo" ref={root} className="hero" data-tone="dark">
      <div className="hero-cols" aria-hidden>
        {heroReels.map((v, i) => (
          <div key={v} className={`hero-col c${i}`}>
            <Media video={v} poster={poster(v)} label="Beatrice" eager />
          </div>
        ))}
      </div>
      <div className="hero-shade" />
      <div className="hero-copy">
        <small className="hero-fade">Moda feminina · Bom Jesus, PI</small>
        <h1 aria-label="Moda com elegância e exclusividade">{line("Moda com")}{line("elegância")}{line("e exclusividade")}</h1>
        <a className="pill hero-fade" data-cursor="Ver" href="#looks">Ver os looks →</a>
      </div>
      <a className="hero-side hero-fade" href={waLink("Olá! Quero ver a nova coleção da Beatrice.")} target="_blank" rel="noopener noreferrer">
        Enviamos para todo o Brasil<br /><b>Pedir pelo WhatsApp ↗</b>
      </a>
    </section>
  )
}
