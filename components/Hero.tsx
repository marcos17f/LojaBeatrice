import loja from "@/data/loja.json";
import LenteVidro from "./LenteVidro";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-cafe text-creme">
      <video
        className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
        src="/midia/hero.mp4"
        poster="/midia/hero.jpg"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cafe/85 via-cafe/20 to-cafe/30" />
      <LenteVidro />
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
        <p data-revelar className="mb-4 text-sm uppercase tracking-[0.3em] text-dourado">Bom Jesus · Piauí</p>
        <h1 data-revelar className="max-w-4xl text-5xl leading-[1.02] sm:text-7xl lg:text-8xl">{loja.slogan}</h1>
        <div data-revelar className="mt-8 flex flex-wrap gap-3">
          <a href="#colecao" className="bg-creme px-8 py-3 text-cafe">Ver coleção</a>
          <a href={`https://wa.me/${loja.whatsapp}`} target="_blank" rel="noopener" className="border border-creme px-8 py-3">Falar no WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
