"use client"

import { useEffect, useMemo, useState } from "react"
import Media from "./Media"
import { useCart } from "./Cart"
import { categories, allProducts, brl, poster, sizeOptions, waLink, type CategoryId } from "@/data/catalog"

const PAGE = 12
// o cartão presente tem seção própria
const pecas = allProducts.filter((p) => p.cat !== "cartao-presente")

// Grade com abas por categoria. Passar o mouse mostra a 2ª foto; escolhe o tamanho e adiciona à sacola.
export default function Pecas() {
  const [cat, setCat] = useState<CategoryId | "todas">("todas")
  const [shown, setShown] = useState(PAGE)
  const [sel, setSel] = useState<Record<string, string>>({})
  const { add } = useCart()

  // A lista gigante de categorias avisa qual aba abrir.
  useEffect(() => {
    const h = (e: Event) => { setCat((e as CustomEvent<CategoryId>).detail); setShown(PAGE) }
    addEventListener("beatrice:cat", h)
    return () => removeEventListener("beatrice:cat", h)
  }, [])

  const list = useMemo(() => pecas.filter((p) => cat === "todas" || p.cat === cat), [cat])
  const count = (id: string) => pecas.filter((p) => p.cat === id).length

  return (
    <section id="pecas" className="pecas">
      <h2>Escolha<br />a sua</h2>
      <div className="tabs" role="tablist" aria-label="Categorias">
        {[{ id: "todas", label: "Tudo" }, ...categories].map((c) => (
          <button key={c.id} role="tab" aria-selected={cat === c.id} className={cat === c.id ? "on" : ""} onClick={() => { setCat(c.id as CategoryId | "todas"); setShown(PAGE) }}>
            {c.label}<sup>{c.id === "todas" ? pecas.length : count(c.id)}</sup>
          </button>
        ))}
      </div>
      <ul className="grid">
        {list.slice(0, shown).map((p) => {
          const opts = sizeOptions(p)
          const size = sel[p.id] ?? (opts.length === 1 ? opts[0] : "")
          const need = opts.length > 1 && !size
          return (
            <li key={p.id}>
              <div className="card-media">
                <Media src={p.imgs[0]} video={p.video} poster={p.video ? poster(p.video) : undefined} label={p.name} className="card-img a" />
                {p.imgs[1] && <Media src={p.imgs[1]} label="" className="card-img b" />}
                {p.soon && <em>Em breve</em>}
              </div>
              <h3>{p.name}</h3>
              <p><span>{opts.length === 1 ? opts[0] : ""}</span><b>{brl(p.price)}</b></p>
              {opts.length > 1 && (
                <div className="sizes" role="group" aria-label={`Tamanho de ${p.name}`}>
                  {opts.map((o) => (
                    <button key={o} aria-pressed={size === o} className={size === o ? "on" : ""} onClick={() => setSel((s) => ({ ...s, [p.id]: o }))}>{o}</button>
                  ))}
                </div>
              )}
              {p.soon ? (
                <a className="add ghost" href={waLink(`Olá! Quero ser avisada quando chegar a ${p.name}.`)} target="_blank" rel="noopener noreferrer">Avise-me quando chegar</a>
              ) : (
                <button className="add" disabled={need} onClick={() => add(p.id, size)}>{need ? "Escolha o tamanho" : "Adicionar à sacola"}</button>
              )}
            </li>
          )
        })}
      </ul>
      {shown < list.length && <button className="pill dark more" onClick={() => setShown((s) => s + PAGE)}>Ver mais ({list.length - shown})</button>}
    </section>
  )
}
