import { LOJA, waLink } from "@/data/catalog"

// Texto provisório da política de trocas (LOJA.trocas em data/catalog.ts): a loja confirma antes de publicar.
export default function Trocas() {
  return (
    <section id="trocas" className="swap" aria-labelledby="swap-h">
      <h2 id="swap-h">Trocas</h2>
      <div>
        <p>{LOJA.trocas}</p>
        <a className="pill dark" href={waLink("Olá! Quero saber como trocar uma peça.")} target="_blank" rel="noopener noreferrer">Combinar uma troca ↗</a>
      </div>
    </section>
  )
}
