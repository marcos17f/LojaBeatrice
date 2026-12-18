import Image from "next/image";
import loja from "@/data/loja.json";

export default function VisiteALoja() {
  const mapa = `https://www.google.com/maps?q=${encodeURIComponent(loja.endereco)}&output=embed`;
  return (
    <section id="loja" className="bg-creme-escuro px-4 py-20 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <h2 data-revelar className="mb-6 text-4xl sm:text-5xl">Visite a loja</h2>
          <p data-revelar className="mb-2">{loja.endereco}</p>
          <p data-revelar className="mb-6">{loja.horario}</p>
          <div data-revelar className="relative aspect-[16/10] overflow-hidden">
            <Image src="/midia/loja-1.jpg" alt="Interior da loja Beatrice" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
        <iframe
          title="Mapa da loja Beatrice em Bom Jesus, Piauí"
          src={mapa}
          loading="lazy"
          className="h-80 w-full border-0 md:h-full md:min-h-[420px]"
        />
      </div>
    </section>
  );
}
