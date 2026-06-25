export type Produto = {
  id: string;
  nome: string;
  categoria?: string | null;
  quantidade: number;
  quantidadeMinima: number;
  preco?: string | number | null;
  descricao?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ProdutoFormData = {
  nome: string;
  categoria: string;
  quantidade: string;
  quantidadeMinima: string;
  preco: string;
  descricao: string;
};
