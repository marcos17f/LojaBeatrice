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
