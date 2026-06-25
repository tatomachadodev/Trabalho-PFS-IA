export type Funcionario = {
  id: string;
  nome: string;
  telefone: string;
  email?: string | null;
  cargo: string;
  ativo: boolean;
  createdAt: string;
  updatedAt: string;
};

export type FuncionarioFormData = {
  nome: string;
  telefone: string;
  email: string;
  cargo: string;
  ativo: boolean;
};
