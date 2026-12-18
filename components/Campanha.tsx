"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { campanha, waLink } from "@/data/catalog"

// Campanha: faixa horizontal com as fotos do feed. O scroll vertical empurra a faixa de lado (parallax)
// e dá para arrastar com o mouse ou o dedo.
export default function Campanha() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const el = track.current!
    let down = false, sx = 0, sl = 0
    const pd = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; down = true; sx = e.clientX; sl = el.scrollLeft; el.classList.add("drag") }
    const pm = (e: PointerEvent) => { if (down) el.scrollLeft = sl - (e.clientX - sx) }
    const pu = () => { down = false; el.classList.remove("drag") }
    el.addEventListener("pointerdown", pd); addEventListener("pointermove", pm); addEventListener("pointerup", pu)

    let st: ScrollTrigger | undefined
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      st = ScrollTrigger.create({
        trigger: root.current, start: "top bottom", end: "bottom top",
        onUpdate: (s) => { if (!down) el.scrollLeft = s.progress * (el.scrollWidth - el.clientWidth) },
      })
    }
    return () => { st?.kill(); el.removeEventListener("pointerdown", pd); removeEventListener("pointermove", pm); removeEventListener("pointerup", pu) }
  }, [])

  return (
    <section ref={root} className="camp" aria-labelledby="camp-h">
      <div className="camp-head">
        <h2 id="camp-h">Coleção<br />em fotos</h2>
        <a className="pill dark" data-cursor="Ver" href={waLink("Olá! Vi as fotos da coleção no site e quero ver as peças.")} target="_blank" rel="noopener noreferrer">Quero ver as peças →</a>
      </div>
      <div className="camp-track" ref={track}>
        {campanha.map((s, i) => <img key={s} src={s} alt={`Foto da coleção Beatrice ${i + 1}`} loading="lazy" decoding="async" draggable={false} />)}
      </div>
    </section>
  )
}
