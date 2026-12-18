"use client"

import { useEffect, useState } from "react"
import { BIO_SITE, INSTAGRAM, LOJA, waLink } from "@/data/catalog"

export default function Footer() {
  const [nome, setNome] = useState("")
  // o ano vem do cliente: valor instável (new Date) não pode entrar na renderização estática
  const [ano, setAno] = useState(2026)
  useEffect(() => setAno(new Date().getFullYear()), [])
  const enviar = (e: React.FormEvent) => {
    e.preventDefault()
    const n = nome.trim()
    window.open(waLink(`Olá! ${n ? `Sou ${n}. ` : ""}Quero receber os lançamentos da Beatrice.`), "_blank", "noopener,noreferrer")
  }
  return (
    <footer className="foot" data-tone="dark">
      <svg className="foot-curve" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden><path d="M0 120V0c260 0 330 120 720 120S1180 0 1440 0v120Z" /></svg>
      <div className="foot-main">
        <h2>Chegou novidade?<br />Você sabe primeiro.</h2>
        <form onSubmit={enviar}>
          <p>Receba os lançamentos direto no WhatsApp.</p>
          <label className="sr" htmlFor="nome">Seu nome</label>
          <input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" autoComplete="given-name" />
          <button className="pill" type="submit">Quero receber →</button>
        </form>
        <nav aria-label="Rodapé">
          <b>Loja</b>
          <a href="#looks">Looks</a><a href="#arara">Arara</a><a href="#pecas">Peças</a><a href="#beatrice">A Beatrice</a>
          <b>Ajuda</b>
          <a href={waLink("Olá! Tenho uma dúvida sobre tamanhos.")} target="_blank" rel="noopener noreferrer">Tamanhos</a>
          <a href={waLink("Olá! Tenho uma dúvida sobre entrega.")} target="_blank" rel="noopener noreferrer">Entrega</a>
          <a href={waLink("Olá! Quero falar com a Beatrice.")} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
          <b>Siga</b>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={BIO_SITE} target="_blank" rel="noopener noreferrer">Mais links</a>
        </nav>
      </div>
      <div className="foot-word" aria-hidden>Beatrice</div>
      <div className="foot-bar">
        <span>© {ano} Beatrice · Moda com elegância e exclusividade · {LOJA.endereco.split(",").slice(-2).join(",").trim()} · Enviamos para todo o Brasil</span>
        <span>Desenvolvido por <b>MarcosLab</b></span>
        <a href="#topo">Voltar ao topo ↑</a>
      </div>
    </footer>
  )
}
