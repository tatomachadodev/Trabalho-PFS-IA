import { api } from "./api";
import { Funcionario, FuncionarioFormData } from "../types/funcionario";

export const funcionariosService = {
  list: () => api.get<Funcionario[]>("/funcionarios"),
  listActive: () => api.get<Funcionario[]>("/funcionarios?ativos=true"),
  create: (data: FuncionarioFormData) =>
    api.post<Funcionario>("/funcionarios", data),
  update: (id: string, data: FuncionarioFormData) =>
    api.put<Funcionario>(`/funcionarios/${id}`, data),
  remove: (id: string) => api.delete<Funcionario>(`/funcionarios/${id}`),
};
