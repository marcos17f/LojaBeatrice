import loja from "@/data/loja.json";

export default function Trocas() {
  return (
    <section id="trocas" className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <h2 data-revelar className="mb-4 text-4xl sm:text-5xl">Trocas</h2>
      <p data-revelar>{loja.trocas}</p>
    </section>
  );
}
