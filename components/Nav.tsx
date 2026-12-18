"use client"

import DockNav, { type DockTab } from "./DockNav"
import { waLink } from "@/data/catalog"
import { useCart } from "./Cart"

const m = (p: string) => `/media/pecas/${p}.jpg`
const TABS: DockTab[] = [
  {
    label: "Categorias",
    panel: {
      type: "split",
      items: [
        { title: "Vestidos", desc: "Do dia à noite", href: "#categorias", img: m("vestido-branco-1") },
        { title: "Conjuntos", desc: "Peças que combinam", href: "#categorias", img: m("conjunto-azul-1") },
        { title: "Saias", desc: "Caimento e movimento", href: "#categorias", img: m("saia-jeans-1") },
        { title: "Shorts", desc: "Leveza para o dia", href: "#categorias", img: m("short-amarelo-1") },
      ],
    },
  },
  {
    label: "Coleção",
    panel: {
      type: "cards",
      items: [
        { title: "Looks", desc: "Combinações prontas", href: "#looks", img: m("conjunto-vermelho-1") },
        { title: "Arara", desc: "Tudo em um só lugar", href: "#arara", img: m("vestido-preto-1") },
        { title: "Peças", desc: "Escolha a sua", href: "#pecas", img: m("vestido-laranja-1") },
      ],
    },
  },
  { label: "A Beatrice", href: "#beatrice" },
]

export default function Nav() {
  const { count, open } = useCart()
  return (
    <DockNav
      brand={{ label: "Beatrice", href: "#topo" }}
      tabs={TABS}
      extra={<button type="button" className="dk-extra" onClick={open} aria-label={`Abrir sacola, ${count} ${count === 1 ? "item" : "itens"}`}>Sacola<span>{count}</span></button>}
      cta={{ label: "WhatsApp", href: waLink("Olá! Vim pelo site da Beatrice e quero ver as peças."), external: true }}
    />
  )
}
