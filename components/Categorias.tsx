"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Media from "./Media"
import { categories, allProducts } from "@/data/catalog"

// Lista gigante que acende a categoria do centro conforme a rolagem; duas fotos da categoria
// entram nas laterais sobre uma faixa café.
export default function Categorias() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".cat-item")
      if (reduce) { gsap.set(items, { opacity: 1 }); return }
      gsap.set(items, { opacity: 0.18 })
      items.forEach((el, i) =>
        ScrollTrigger.create({
          trigger: el, start: "top 58%", end: "bottom 42%",
          onToggle: (s) => { if (s.isActive) setActive(i); gsap.to(el, { opacity: s.isActive ? 1 : 0.18, x: s.isActive ? 24 : 0, duration: 0.35, overwrite: true }) },
        }),
      )
    }, root)
    return () => ctx.revert()
  }, [])

  const cover = (cat: string, n: number) => allProducts.filter((p) => p.cat === cat && p.imgs[0])[n]?.imgs[0]

  return (
    <section id="categorias" ref={root} className="cats">
      <div className="cats-band" aria-hidden />
      <div className="cats-img l">
        {categories.map((c, i) => <Media key={c.id} src={cover(c.id, 0)} label="" className={i === active ? "on" : ""} />)}
      </div>
      <div className="cats-img r">
        {categories.map((c, i) => <Media key={c.id} src={cover(c.id, 1) ?? cover(c.id, 0)} label="" className={i === active ? "on" : ""} />)}
      </div>
      <p className="eyebrow">Tudo para o seu look</p>
      <ul>
        {categories.map((c) => (
          <li key={c.id} className="cat-item"><a href="#pecas" data-cursor="Ver" onClick={() => window.dispatchEvent(new CustomEvent("beatrice:cat", { detail: c.id }))}>{c.label}</a></li>
        ))}
      </ul>
    </section>
  )
}
