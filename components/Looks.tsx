"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Media from "./Media"
import { looks, byId, brl } from "@/data/catalog"
import { useCart } from "./Cart"

// "Compre o look": o look do centro fica nítido e os vizinhos desfocam; arrastar, setas e teclado trocam de look.
export default function Looks() {
  const track = useRef<HTMLDivElement>(null)
  const { addMany } = useCart()
  const [i, setI] = useState(0)
  const look = looks[i]
  const pieces = look.pieces.map(byId)
  const allPriced = pieces.every((p) => p.price != null)
  const total = pieces.reduce((s, p) => s + (p.price ?? 0), 0)

  const go = useCallback((n: number) => {
    const k = (n + looks.length) % looks.length
    setI(k)
    const el = track.current?.children[k] as HTMLElement | undefined
    if (el && track.current) track.current.scrollTo({ left: el.offsetLeft - (track.current.clientWidth - el.clientWidth) / 2, behavior: "smooth" })
  }, [])

  // Arrastar com o mouse (no toque o scroll nativo já resolve) + descobrir o look central ao rolar.
  useEffect(() => {
    const el = track.current
    if (!el) return
    let down = false, sx = 0, sl = 0
    const pd = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; down = true; sx = e.clientX; sl = el.scrollLeft; el.classList.add("drag") }
    const pm = (e: PointerEvent) => { if (down) el.scrollLeft = sl - (e.clientX - sx) }
    const pu = () => { down = false; el.classList.remove("drag") }
    const sc = () => {
      const mid = el.scrollLeft + el.clientWidth / 2
      let best = 0, d = Infinity
      Array.from(el.children).forEach((c, k) => { const h = c as HTMLElement; const dd = Math.abs(h.offsetLeft + h.clientWidth / 2 - mid); if (dd < d) { d = dd; best = k } })
      setI(best)
    }
    el.addEventListener("pointerdown", pd); addEventListener("pointermove", pm); addEventListener("pointerup", pu); el.addEventListener("scroll", sc, { passive: true })
    return () => { el.removeEventListener("pointerdown", pd); removeEventListener("pointermove", pm); removeEventListener("pointerup", pu); el.removeEventListener("scroll", sc) }
  }, [])



  return (
    <section id="looks" className="looks" onKeyDown={(e) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1) }}>
      <div className="looks-head">
        <h2>Monte<br />seu look</h2>
        <aside aria-live="polite">
          <p className="eyebrow">Compre o look · {look.title}</p>
          <ul>
            {pieces.map((p) => (
              <li key={p.id}><span>{p.name}</span><b>{brl(p.price)}</b></li>
            ))}
          </ul>
          <p className="total"><span>Look completo</span><b>{allPriced ? brl(total) : "Consulte"}</b></p>
          <button className="pill dark" data-cursor="Adicionar" onClick={() => addMany(look.pieces)}>Adicionar o look à sacola →</button>
        </aside>
      </div>
      <div className="looks-track" ref={track} tabIndex={0} aria-label="Looks da Beatrice">
        {looks.map((l, k) => (
          <button key={l.id} className={`look ${k === i ? "on" : ""}`} onClick={() => go(k)} aria-label={`Look ${l.title}`} data-cursor={k === i ? "" : "Ver"}>
            <Media src={l.cover} label={`Look ${l.title}`} className="look-img" />
          </button>
        ))}
      </div>
      <div className="looks-ctrl">
        <button onClick={() => go(i - 1)} aria-label="Look anterior">←</button>
        <div className="prog" aria-hidden><i style={{ width: `${((i + 1) / looks.length) * 100}%` }} /></div>
        <span>{String(i + 1).padStart(2, "0")} / {String(looks.length).padStart(2, "0")}</span>
        <button onClick={() => go(i + 1)} aria-label="Próximo look">→</button>
      </div>
    </section>
  )
}
