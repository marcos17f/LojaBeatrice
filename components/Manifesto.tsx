"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Texto grande cujas palavras acendem conforme a rolagem (copy provisória: a loja revisa).
const TEXT = "Elegância não tem pressa. É escolher a peça certa, no momento certo, e se sentir bonita do primeiro olhar ao último brinde. Moda com exclusividade, de Bom Jesus para todo o Brasil."

export default function Manifesto() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(".mw", { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 55%", scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="manifesto" data-tone="dark">
      <p>{TEXT.split(" ").map((w, i) => <span key={i} className="mw">{w} </span>)}</p>
    </section>
  )
}
