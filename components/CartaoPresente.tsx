"use client"

import { useState } from "react"
import { allProducts, brl } from "@/data/catalog"
import { useCart } from "./Cart"

const cartoes = allProducts.filter((p) => p.cat === "cartao-presente")

// Cartão presente: valores fixos; entra na sacola como qualquer peça (sem tamanho).
export default function CartaoPresente() {
  const { add } = useCart()
  const [id, setId] = useState(cartoes[0]?.id ?? "")
  const atual = cartoes.find((c) => c.id === id)
  if (!atual) return null

  return (
    <section id="cartao" className="gift stripes" aria-labelledby="gift-h">
      <div className="gift-card" aria-hidden>
        <img src="/media/brand/b.svg" alt="" width={56} height={52} />
        <b>{brl(atual.price)}</b>
        <small>Cartão presente</small>
      </div>
      <div className="gift-txt">
        <h2 id="gift-h">Cartão<br />presente</h2>
        <p>Presenteie com elegância: ela escolhe a peça que mais gostar.</p>
        <div className="tabs" role="group" aria-label="Valor do cartão">
          {cartoes.map((c) => (
            <button key={c.id} aria-pressed={c.id === id} className={c.id === id ? "on" : ""} onClick={() => setId(c.id)}>{brl(c.price)}</button>
          ))}
        </div>
        <button className="pill dark" data-cursor="Adicionar" onClick={() => add(atual.id)}>Adicionar à sacola →</button>
      </div>
    </section>
  )
}
