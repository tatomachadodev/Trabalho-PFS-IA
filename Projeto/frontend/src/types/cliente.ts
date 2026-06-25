export type Cliente = {
  id: string;
  nome: string;
  telefone: string;
  email?: string | null;
  observacoes?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ClienteFormData = {
  nome: string;
  telefone: string;
  email: string;
  observacoes: string;
};
