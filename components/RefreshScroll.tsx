"use client"

import { useEffect } from "react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Filtro, "ver mais" e imagens mudam a altura da página: os gatilhos de scroll abaixo precisam recalcular.
export default function RefreshScroll() {
  useEffect(() => {
    let quadro = 0
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(() => ScrollTrigger.refresh())
    })
    ro.observe(document.body)
    return () => { ro.disconnect(); cancelAnimationFrame(quadro) }
  }, [])
  return null
}
