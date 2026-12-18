// Catálogo da Beatrice no contrato que os componentes do redesign esperam.
// DADOS DE EXEMPLO: WHATSAPP, preços, horário e texto de trocas são provisórios (ver README).
export const WHATSAPP = "5589999999999"
export const INSTAGRAM = "https://www.instagram.com/_lojabeatrice/"
export const BIO_SITE = "https://bio.site/lojabeatrice"

export const LOJA = {
  endereco: "Rua Tabelião Raimundo José Rocha, s/n, Centro, Bom Jesus - PI",
  horario: "Segunda a sexta, 8h às 18h · Sábado, 8h às 13h",
  trocas:
    "Trocas em até 7 dias corridos após o recebimento, com a peça sem uso e com etiqueta. Fale com a gente pelo WhatsApp para combinar.",
}

export type CategoryId = "vestidos" | "conjuntos" | "saias" | "shorts" | "cartao-presente"

export const categories: { id: Exclude<CategoryId, "cartao-presente">; label: string }[] = [
  { id: "vestidos", label: "Vestidos" },
  { id: "conjuntos", label: "Conjuntos" },
  { id: "saias", label: "Saias" },
  { id: "shorts", label: "Shorts" },
]

export type Product = {
  id: string
  name: string
  cat: CategoryId
  price?: number
  sizes?: string
  imgs: string[]
  video?: string
  soon?: boolean
}

const pecas = (...nomes: string[]) => nomes.map((n) => `/media/pecas/${n}.jpg`)
const PMG = "P/M/G"
const NUM = "36/38/40/42"

export const allProducts: Product[] = [
  { id: "conjunto-vermelho", name: "Conjunto Vermelho Pantacourt", cat: "conjuntos", price: 329.9, sizes: PMG, imgs: pecas("conjunto-vermelho-1", "conjunto-vermelho-2") },
  { id: "vestido-branco", name: "Vestido Midi Branco", cat: "vestidos", price: 299.9, sizes: PMG, imgs: pecas("vestido-branco-1", "vestido-branco-2", "vestido-branco-3") },
  { id: "vestido-creme", name: "Vestido Creme com Mangas", cat: "vestidos", price: 279.9, sizes: PMG, imgs: pecas("vestido-creme-1") },
  { id: "vestido-mini-creme", name: "Vestido Mini Creme", cat: "vestidos", price: 249.9, sizes: PMG, imgs: pecas("vestido-mini-creme-1", "vestido-mini-creme-2") },
  { id: "vestido-preto", name: "Vestido Preto Babados", cat: "vestidos", price: 269.9, sizes: PMG, imgs: pecas("vestido-preto-1", "vestido-preto-2") },
  { id: "conjunto-azul", name: "Conjunto Azul Bebê", cat: "conjuntos", price: 319.9, sizes: PMG, imgs: pecas("conjunto-azul-1", "conjunto-azul-2", "conjunto-azul-3") },
  { id: "vestido-laranja", name: "Vestido Laranja Um Ombro Só", cat: "vestidos", price: 259.9, sizes: PMG, imgs: pecas("vestido-laranja-1") },
  { id: "conjunto-jeans", name: "Conjunto Jeans Colete e Calça", cat: "conjuntos", price: 349.9, sizes: PMG, imgs: pecas("conjunto-jeans-1", "conjunto-jeans-2") },
  { id: "short-saia", name: "Short-saia de Alfaiataria", cat: "saias", price: 159.9, sizes: NUM, imgs: pecas("short-saia-1") },
  { id: "saia-jeans", name: "Saia Jeans", cat: "saias", price: 169.9, sizes: NUM, imgs: pecas("saia-jeans-1") },
  { id: "short-amarelo", name: "Short de Alfaiataria Amarelo", cat: "shorts", price: 149.9, sizes: NUM, imgs: pecas("short-amarelo-1") },
  { id: "short-jeans", name: "Short Jeans", cat: "shorts", price: 139.9, sizes: NUM, imgs: pecas("short-jeans-1") },
  // cartão presente: sem tamanho, entra direto na sacola
  ...[100, 200, 300].map((v): Product => ({ id: `cartao-${v}`, name: `Cartão Presente R$ ${v}`, cat: "cartao-presente", price: v, imgs: ["/media/brand/b.svg"] })),
]

// "P/M/G" -> ["P","M","G"]; "M e G" -> ["M","G"]; "Tamanho único" -> ["Único"]; sem tamanho -> [].
export const sizeOptions = (p: Product): string[] => {
  if (!p.sizes) return []
  if (/único/i.test(p.sizes)) return ["Único"]
  return p.sizes.split(/\s*(?:\/|\be\b)\s*/).filter(Boolean)
}

export const categoryLabel = (c: CategoryId) => categories.find((x) => x.id === c)?.label ?? "Cartão Presente"

export const byId = (id: string): Product => {
  const p = allProducts.find((x) => x.id === id)
  if (!p) throw new Error(`Produto inexistente: ${id}`)
  return p
}

export const poster = (src: string) => src.replace(/\.mp4$/, ".jpg")
export const cover = (p: Product) => p.imgs[0] ?? (p.video ? poster(p.video) : undefined)
export const brl = (n?: number) =>
  n == null ? "Consulte" : n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
export const waLink = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
const nn = (n: number) => String(n).padStart(3, "0")

// "Compre o look": um look por peça de estúdio. Looks de várias peças dependem de fotos das peças soltas.
export const looks: { id: string; title: string; cover: string; pieces: string[] }[] = [
  { id: "vermelho", title: "Vermelho Paixão", cover: pecas("conjunto-vermelho-1")[0], pieces: ["conjunto-vermelho"] },
  { id: "branco", title: "Branco Atemporal", cover: pecas("vestido-branco-1")[0], pieces: ["vestido-branco"] },
  { id: "azul", title: "Azul Bebê", cover: pecas("conjunto-azul-1")[0], pieces: ["conjunto-azul"] },
  { id: "preto", title: "Preto Babados", cover: pecas("vestido-preto-1")[0], pieces: ["vestido-preto"] },
  { id: "jeans", title: "Jeans Total", cover: pecas("conjunto-jeans-1")[0], pieces: ["conjunto-jeans"] },
  { id: "laranja", title: "Laranja Sol", cover: pecas("vestido-laranja-1")[0], pieces: ["vestido-laranja"] },
]

export const campanha = range(1, 12).map((n) => `/media/posts/${nn(n)}.jpg`)
export const elasUsam = range(1, 8).map((n) => `/media/elas-usam/${nn(n)}.jpg`)
export const provadores = range(1, 8).map((n) => `/media/provadores/v${String(n).padStart(2, "0")}.mp4`)
export const heroReels = range(1, 4).map((n) => `/media/reels/r${n}.mp4`)
export const fachada = "/media/loja/fachada.mp4"
