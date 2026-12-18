"use client"

import Media from "./Media"
import { provadores, poster, waLink } from "@/data/catalog"

// Faixa de vídeos verticais dos provadores (destaque "Provadores" do Instagram da loja). Cada vídeo só toca quando aparece na tela.
export default function Provadores() {
  return (
    <section className="prov" aria-labelledby="prov-h" data-tone="dark">
      <div className="prov-head">
        <h2 id="prov-h">Provadores</h2>
        <a className="pill ghost" href={waLink("Olá! Vi os provadores no site e quero ajuda para escolher.")} target="_blank" rel="noopener noreferrer">Quero ajuda para escolher ↗</a>
      </div>
      <div className="prov-track">
        {provadores.map((v, i) => (
          <a key={v} href={waLink("Olá! Vi um vídeo dos provadores e quero saber mais.")} target="_blank" rel="noopener noreferrer" data-cursor="Ver" aria-label={`Provador ${i + 1}`}>
            <Media video={v} poster={poster(v)} label={`Provador ${i + 1}`} />
          </a>
        ))}
      </div>
    </section>
  )
}
