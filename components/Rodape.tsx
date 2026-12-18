import loja from "@/data/loja.json";

export default function Rodape() {
  return (
    <footer className="bg-cafe px-4 py-12 text-center text-creme sm:px-6">
      <p className="font-serif text-3xl">Beatrice</p>
      <p className="mt-2 text-sm opacity-80">{loja.slogan}</p>
      <nav className="mt-6 flex justify-center gap-6 text-sm" aria-label="Contato">
        <a href={loja.instagram} target="_blank" rel="noopener" className="underline">Instagram</a>
        <a href={`https://wa.me/${loja.whatsapp}`} target="_blank" rel="noopener" className="underline">WhatsApp</a>
        <a href={loja.bioSite} target="_blank" rel="noopener" className="underline">Mais links</a>
      </nav>
    </footer>
  );
}
