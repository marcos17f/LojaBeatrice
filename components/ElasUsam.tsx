import { elasUsam } from "@/data/catalog"

// "Elas usam!": fotos das clientes em duas faixas que correm em sentidos opostos (CSS puro).
export default function ElasUsam() {
  const half = Math.ceil(elasUsam.length / 2)
  const rows = [elasUsam.slice(0, half), elasUsam.slice(half)]
  return (
    <section className="elas" aria-labelledby="elas-h">
      <h2 id="elas-h">Elas usam!</h2>
      {rows.map((r, k) => (
        <div key={k} className={`elas-row ${k ? "rev" : ""}`} aria-hidden={k ? true : undefined}>
          <div className="elas-track">{[...r, ...r].map((s, i) => <img key={i} src={s} alt={i < r.length ? "Cliente usando uma peça da Beatrice" : ""} loading="lazy" draggable={false} />)}</div>
        </div>
      ))}
    </section>
  )
}
