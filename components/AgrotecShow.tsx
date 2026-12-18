export default function AgrotecShow() {
  return (
    <section id="agrotec" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-2">
      <video
        data-revelar
        className="mx-auto aspect-[9/16] max-h-[560px] w-full max-w-xs object-cover"
        src="/midia/agrotec.mp4"
        poster="/midia/agrotec.jpg"
        controls
        muted
        playsInline
        preload="none"
        aria-label="Look para o Agrotec Show"
      />
      <div>
        <h2 data-revelar className="mb-4 text-4xl sm:text-5xl">Agrotec Show</h2>
        <p data-revelar className="mb-6 max-w-md">
          Jeans, camisas e botas para curtir o evento com estilo. Montamos o look completo para você.
        </p>
        <a data-revelar href="#colecao" className="inline-block border border-cafe px-8 py-3">Ver peças</a>
      </div>
    </section>
  );
}
