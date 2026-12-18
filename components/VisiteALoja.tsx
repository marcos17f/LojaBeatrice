import Media from "./Media"
import { LOJA, fachada, poster } from "@/data/catalog"

export default function VisiteALoja() {
  const mapa = `https://www.google.com/maps?q=${encodeURIComponent(LOJA.endereco)}&output=embed`
  return (
    <section id="loja" className="visit stripes" aria-labelledby="visit-h">
      <div className="visit-txt">
        <h2 id="visit-h">Visite<br />a loja</h2>
        <p className="visit-addr">{LOJA.endereco}</p>
        <p>{LOJA.horario}</p>
        <div className="visit-media">
          <Media video={fachada} poster={poster(fachada)} label="Fachada da loja Beatrice" />
        </div>
      </div>
      <iframe title="Mapa da loja Beatrice em Bom Jesus, Piauí" src={mapa} loading="lazy" />
    </section>
  )
}
