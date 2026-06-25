import { api } from "./api";
import { Produto, ProdutoFormData } from "../types/produto";

export const produtosService = {
  list: () => api.get<Produto[]>("/produtos"),
  create: (data: ProdutoFormData) => api.post<Produto>("/produtos", data),
  update: (id: string, data: ProdutoFormData) =>
    api.put<Produto>(`/produtos/${id}`, data),
  remove: (id: string) => api.delete<void>(`/produtos/${id}`),
};
