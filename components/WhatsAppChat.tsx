"use client"

import { useEffect, useState } from "react"
import { waLink } from "@/data/catalog"

// Botão fixo que abre uma janelinha de chat; ao enviar, a conversa continua no WhatsApp.
export default function WhatsAppChat() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")

  // Abre sozinho uma vez por visita, alguns segundos após o carregamento.
  useEffect(() => {
    try { if (sessionStorage.getItem("wa-seen")) return } catch {}
    const id = window.setTimeout(() => {
      setOpen(true)
      try { sessionStorage.setItem("wa-seen", "1") } catch {}
    }, 6000)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", esc)
    return () => window.removeEventListener("keydown", esc)
  }, [open])

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    window.open(waLink(text.trim() || "Olá! Vim pelo site da Beatrice e quero ajuda para escolher."), "_blank", "noopener,noreferrer")
    setText("")
    setOpen(false)
  }

  return (
    <div className="wa">
      {open && (
        <form className="wa-box" onSubmit={send} role="dialog" aria-label="Conversar no WhatsApp">
          <header>
            <span className="wa-av"><img src="/media/brand/b.svg" alt="" width={38} height={38} /></span>
            <div><strong>Beatrice</strong><small>Moda feminina · responde pelo WhatsApp</small></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Fechar">×</button>
          </header>
          <div className="wa-body">
            <p className="wa-msg">Olá! 👋<br />Quer ajuda para escolher tamanho, cor ou ver o que chegou? Me escreva aqui e a conversa continua no WhatsApp.</p>
          </div>
          <div className="wa-in">
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={1} placeholder="Escreva sua mensagem..." onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) send(e) }} />
            <button type="submit" aria-label="Enviar no WhatsApp">➤</button>
          </div>
        </form>
      )}
      <button type="button" className="wa-fab" onClick={() => { setOpen(!open); try { sessionStorage.setItem("wa-seen", "1") } catch {} }} aria-label="Abrir conversa no WhatsApp" aria-expanded={open}>
        {open ? "×" : <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.100-1.100l-.3-.2-3 .8.8-2.900-.2-.3A8 8 0 1 1 12 20Z" /></svg>}
      </button>
    </div>
  )
}
