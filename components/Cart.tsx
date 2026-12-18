"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react"
import { byId, brl, categoryLabel, cover, sizeOptions, waLink } from "@/data/catalog"
import { adicionar, alterarQtd, chaveLinha, reconciliar, remover, total as somar, trocarTamanho } from "@/lib/cart"
import { catalogoParaReconciliar, faltaTamanho, linhaDe } from "@/lib/sacola"
import { carregar, salvar } from "@/lib/storage"
import type { Linha } from "@/lib/types"
import { montarMensagem } from "@/lib/whatsapp"

type Ctx = {
  count: number
  add: (id: string, size?: string) => void
  addMany: (ids: string[]) => void
  open: () => void
}

const CartCtx = createContext<Ctx | null>(null)
export const useCart = () => {
  const c = useContext(CartCtx)
  if (!c) throw new Error("useCart fora do CartProvider")
  return c
}

// Sacola sem pagamento: o pedido (peça, tamanho, quantidade e preço) vira uma mensagem pronta no WhatsApp da loja.
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Linha[]>([])
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [nome, setNome] = useState("")
  const fechar = useRef<HTMLButtonElement>(null)
  const painel = useRef<HTMLElement>(null)

  // lê o storage só no cliente, depois da hidratação; descarta o que saiu do catálogo ou não é uma linha válida
  useEffect(() => {
    setLines(reconciliar(carregar(), catalogoParaReconciliar()))
    setLoaded(true)
  }, [])
  useEffect(() => { if (loaded) salvar(lines) }, [lines, loaded])

  useEffect(() => {
    if (!open) return
    const anterior = document.activeElement as HTMLElement | null
    const focaveis = () => Array.from(painel.current?.querySelectorAll<HTMLElement>("button:not([disabled]), input, select, a[href]") ?? [])
    // Esc fecha; Tab fica preso dentro da sacola
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false)
      if (e.key !== "Tab") return
      const l = focaveis()
      if (!l.length) return
      const atual = document.activeElement
      if (e.shiftKey && atual === l[0]) { e.preventDefault(); l[l.length - 1].focus() }
      else if (!e.shiftKey && atual === l[l.length - 1]) { e.preventDefault(); l[0].focus() }
    }
    addEventListener("keydown", tecla)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    fechar.current?.focus()
    return () => { removeEventListener("keydown", tecla); document.body.style.overflow = prev; anterior?.focus() }
  }, [open])

  const add = useCallback((id: string, size?: string) => { setLines((ls) => adicionar(ls, linhaDe(id, size))); setOpen(true) }, [])
  const addMany = useCallback((ids: string[]) => { setLines((ls) => ids.reduce((a, id) => adicionar(a, linhaDe(id)), ls)); setOpen(true) }, [])

  const count = lines.reduce((s, l) => s + l.qtd, 0)
  const view = useMemo(() => lines.map((l) => ({ l, chave: chaveLinha(l), p: byId(l.id) })), [lines])
  const total = somar(lines)
  const missing = faltaTamanho(lines)

  return (
    <CartCtx.Provider value={{ count, add, addMany, open: () => setOpen(true) }}>
      {children}
      {open && <div className="bag-ov" onClick={() => setOpen(false)} aria-hidden />}
      <aside ref={painel} className={`bag ${open ? "on" : ""}`} role="dialog" aria-modal="true" aria-label="Sacola" aria-hidden={!open} inert={!open}>
        <header>
          <h2>Sua sacola <small>{count} {count === 1 ? "item" : "itens"}</small></h2>
          <button ref={fechar} onClick={() => setOpen(false)} aria-label="Fechar sacola">×</button>
        </header>

        {view.length === 0 ? (
          <p className="bag-empty">Sua sacola está vazia. Escolha uma peça e ela aparece aqui.</p>
        ) : (
          <>
            <ul className="bag-list">
              {view.map(({ l, chave, p }) => {
                const opts = sizeOptions(p)
                const img = cover(p)
                return (
                  <li key={chave}>
                    {img ? <img src={img} alt="" /> : <span className="ph-s" />}
                    <div>
                      <b>{p.name}</b>
                      <small>{categoryLabel(p.cat)}</small>
                      {opts.length > 1 ? (
                        <select value={l.tamanho ?? ""} onChange={(e) => setLines((ls) => trocarTamanho(ls, chave, e.target.value))} aria-label={`Tamanho de ${p.name}`} className={!l.tamanho ? "need" : ""}>
                          <option value="">Escolha o tamanho</option>
                          {opts.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      ) : opts.length === 1 ? <small>Tamanho: {opts[0]}</small> : null}
                      <div className="bag-row">
                        <span className="qty">
                          <button onClick={() => setLines((ls) => alterarQtd(ls, chave, l.qtd - 1))} aria-label="Diminuir quantidade">−</button>
                          <i aria-live="polite">{l.qtd}</i>
                          <button onClick={() => setLines((ls) => alterarQtd(ls, chave, l.qtd + 1))} aria-label="Aumentar quantidade">+</button>
                        </span>
                        <span>{brl(l.preco * l.qtd)}</span>
                      </div>
                    </div>
                    <button className="bag-x" onClick={() => setLines((ls) => remover(ls, chave))} aria-label={`Remover ${p.name}`}>×</button>
                  </li>
                )
              })}
            </ul>
            <footer>
              <label className="sr" htmlFor="bag-nome">Seu nome</label>
              <input id="bag-nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome (opcional)" autoComplete="given-name" />
              <p className="bag-total"><span>Total</span><b>{brl(total)}</b></p>
              {missing.length > 0 && <p className="bag-warn" role="alert">Escolha o tamanho de: {missing.map((l) => l.nome).join(", ")}</p>}
              <a className={`pill dark ${missing.length ? "off" : ""}`} aria-disabled={missing.length > 0} href={missing.length ? undefined : waLink(montarMensagem(lines, { nome: nome.trim() }))} target="_blank" rel="noopener noreferrer" onClick={(e) => { if (missing.length) e.preventDefault() }}>
                Finalizar pelo WhatsApp →
              </a>
              <p className="bag-note">Sem pagamento no site: o pedido vai pronto para a loja, que confirma estoque, frete e forma de pagamento.</p>
              <button className="bag-clear" onClick={() => setLines([])}>Esvaziar sacola</button>
            </footer>
          </>
        )}
      </aside>
    </CartCtx.Provider>
  )
}
