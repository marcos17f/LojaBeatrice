// Gera data/produtos.json com as peças reais das fotos e PREÇOS DE EXEMPLO (trocar pelos reais).
const M = (n) => "/midia/" + n + ".jpg";
const mk = (id, nome, preco, categoria, fotos, extra = {}) => ({
  id: "exemplo-" + id, nome, preco, categoria, fotos: fotos.map(M),
  tamanhos: ["P", "M", "G"], cores: [], disponivel: true, ...extra,
});
const num = { tamanhos: ["36", "38", "40", "42"] };
const p = [
  mk("conjunto-vermelho", "Conjunto Vermelho Pantacourt", 329.9, "conjuntos", ["conjunto-vermelho-1", "conjunto-vermelho-2"], { destaque: true }),
  mk("vestido-branco", "Vestido Midi Branco", 299.9, "vestidos", ["vestido-branco-1", "vestido-branco-2", "vestido-branco-3"], { destaque: true }),
  mk("vestido-creme", "Vestido Creme com Mangas", 279.9, "vestidos", ["vestido-creme-1"]),
  mk("vestido-mini-creme", "Vestido Mini Creme", 249.9, "vestidos", ["vestido-mini-creme-1", "vestido-mini-creme-2"]),
  mk("vestido-preto", "Vestido Preto Babados", 269.9, "vestidos", ["vestido-preto-1", "vestido-preto-2"]),
  mk("conjunto-azul", "Conjunto Azul Bebê", 319.9, "conjuntos", ["conjunto-azul-1", "conjunto-azul-2", "conjunto-azul-3"], { destaque: true }),
  mk("vestido-laranja", "Vestido Laranja Um Ombro Só", 259.9, "vestidos", ["vestido-laranja-1"]),
  mk("conjunto-jeans", "Conjunto Jeans Colete e Calça", 349.9, "conjuntos", ["conjunto-jeans-1", "conjunto-jeans-2"]),
  mk("short-saia", "Short-saia de Alfaiataria", 159.9, "saias", ["short-saia-1"], num),
  mk("saia-jeans", "Saia Jeans", 169.9, "saias", ["saia-jeans-1"], num),
  mk("short-amarelo", "Short de Alfaiataria Amarelo", 149.9, "shorts", ["short-amarelo-1"], num),
  mk("short-jeans", "Short Jeans", 139.9, "shorts", ["short-jeans-1"], num),
  ...[100, 200, 300].map((v) => ({
    id: "exemplo-cartao-" + v, nome: "Cartão Presente R$ " + v, preco: v, categoria: "cartao-presente",
    fotos: ["/placeholder.svg"], tamanhos: [], cores: [], disponivel: true,
  })),
];
require("fs").writeFileSync(__dirname + "/produtos.json", JSON.stringify(p, null, 2) + "\n");
