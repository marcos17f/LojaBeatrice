"use client";

type Props = { titulo: string; lista: string[]; atual: string; mudar: (v: string) => void };

export default function Opcoes({ titulo, lista, atual, mudar }: Props) {
  if (lista.length === 0) return null;
  return (
    <div role="group" aria-label={titulo} className="flex flex-wrap gap-2">
      {lista.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={atual === o}
          onClick={() => mudar(o)}
          className={`min-w-10 border px-3 py-1 text-sm transition-colors ${atual === o ? "border-cafe bg-cafe text-creme" : "border-cafe/30"}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
