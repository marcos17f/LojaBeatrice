import Image from "next/image";

const fotos = ["elas-3", "elas-4", "elas-1", "elas-2", "elas-5", "elas-6"];

export default function ElasUsam() {
  return (
    <section id="elas-usam" className="bg-creme-escuro px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 data-revelar className="mb-2 text-4xl sm:text-5xl">Elas usam ✨</h2>
        <p data-revelar className="mb-10">Looks reais de quem veste Beatrice.</p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {fotos.map((f, i) => (
            <div key={f} data-revelar className={`relative aspect-[4/5] overflow-hidden ${i % 2 ? "md:translate-y-8" : ""}`}>
              <Image src={`/midia/${f}.jpg`} alt="Cliente da Beatrice usando uma peça da loja" fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
