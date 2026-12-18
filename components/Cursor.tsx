"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

// Cursor customizado (só em mouse): um anel que segue o ponteiro e cresce com um rótulo sobre [data-cursor="Ver"].
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return
    const el = ring.current!
    document.documentElement.classList.add("has-cursor")
    const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" })
    const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" })
    const move = (e: PointerEvent) => { x(e.clientX); y(e.clientY); el.style.opacity = "1" }
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]")
      const txt = t?.dataset.cursor ?? ""
      label.current!.textContent = txt
      el.classList.toggle("big", !!txt)
      el.classList.toggle("link", !txt && !!(e.target as HTMLElement).closest("a,button,input,textarea"))
    }
    const leave = () => (el.style.opacity = "0")
    addEventListener("pointermove", move)
    addEventListener("pointerover", over)
    document.addEventListener("pointerleave", leave)
    return () => {
      removeEventListener("pointermove", move)
      removeEventListener("pointerover", over)
      document.removeEventListener("pointerleave", leave)
      document.documentElement.classList.remove("has-cursor")
    }
  }, [])

  return <div ref={ring} className="cursor" aria-hidden><span ref={label} /></div>
}
