"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { INSTAGRAM, waLink } from "@/data/catalog"

// Quem está por trás da loja. Texto provisório: a história e a foto da dona ainda não foram enviadas; a loja revisa.
export default function ABeatrice() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      gsap.from(".dona-photo", { clipPath: "inset(0 0 100% 0)", duration: 1.3, ease: "power3.inOut", scrollTrigger: { trigger: root.current, start: "top 65%" } })
      gsap.from(".dona-txt > *", { opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 60%" } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="beatrice" ref={root} className="dona">
      <div className="dona-photo"><img src="/media/loja/1.jpg" alt="Look na loja Beatrice, em Bom Jesus, Piauí" loading="lazy" /></div>
      <div className="dona-txt">
        <p className="eyebrow">A Beatrice</p>
        <h2>Moda com elegância,<br />do nosso jeito</h2>
        <p>A Beatrice é uma boutique de moda feminina em Bom Jesus, no Piauí, aberta em novembro de 2025. Cada peça é escolhida para quem gosta de se vestir bem, sem abrir mão do conforto.</p>
        <p>Venha provar com calma no nosso provador ou peça pelo WhatsApp: enviamos para todo o Brasil.</p>
        <p className="sign">Obrigada pela visita! <span>Equipe Beatrice</span></p>
        <div className="dona-links">
          <a className="pill dark" data-cursor="Falar" href={waLink("Olá! Vim pelo site da Beatrice.")} target="_blank" rel="noopener noreferrer">Falar no WhatsApp →</a>
          <a className="pill ghost" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@_lojabeatrice</a>
        </div>
      </div>
    </section>
  )
}
