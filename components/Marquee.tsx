// Faixa de texto infinita (CSS puro). O conteúdo é duplicado para o loop emendar.
export default function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const row = items.map((t, i) => <span key={i}>{t}<i aria-hidden>✦</i></span>)
  return (
    <div className={`marq ${dark ? "dark" : ""}`} data-tone="dark" aria-hidden>
      <div className="marq-track">{row}{row}</div>
    </div>
  )
}
