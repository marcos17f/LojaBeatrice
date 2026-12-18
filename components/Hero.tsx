import loja from "@/data/loja.json";

export default function Hero() {
  return (
    <section className="mx-auto grid min-h-[92svh] max-w-6xl items-center gap-10 px-4 pb-16 pt-24 sm:px-6 md:grid-cols-2">
      <div>
        <p data-revelar className="mb-4 text-sm uppercase tracking-[0.3em] text-dourado">Bom Jesus · Piauí</p>
        <h1 data-revelar className="text-5xl leading-[1.05] sm:text-7xl">{loja.slogan}</h1>
        <p data-revelar className="mt-6 max-w-md text-lg">
          Peças selecionadas para quem gosta de se vestir bem. Enviamos para todo o Brasil.
        </p>
        <div data-revelar className="mt-8 flex flex-wrap gap-3">
          <a href="#colecao" className="bg-cafe px-8 py-3 text-creme">Ver coleção</a>
          <a href={`https://wa.me/${loja.whatsapp}`} target="_blank" rel="noopener" className="border border-cafe px-8 py-3">Falar no WhatsApp</a>
        </div>
      </div>
      <div className="mx-auto w-full max-w-sm overflow-hidden rounded-t-full border border-dourado/40 p-2">
        <video
          className="aspect-[3/4] w-full rounded-t-full object-cover"
          src="/midia/hero.mp4"
          poster="/midia/hero.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-label="Looks da Beatrice na loja"
        />
      </div>
    </section>
  );
}
