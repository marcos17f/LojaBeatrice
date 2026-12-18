export type Produto = {
  id: string;
  nome: string;
  preco: number;
  categoria: string;
  fotos: string[];
  tamanhos: string[];
  cores: string[];
  disponivel: boolean;
  destaque?: boolean;
};

export type Linha = {
  id: string;
  nome: string;
  preco: number;
  tamanho?: string;
  cor?: string;
  qtd: number;
};

export type Look = { id: string; nome: string; foto: string; itens: { produtoId: string }[] };

// x e y em % da foto
export type Pin = { x: number; y: number; produtoId: string };

export type Cena = { foto: string; pins: Pin[] };

export type Escolha = { produto: Produto; tamanho?: string; cor?: string };
