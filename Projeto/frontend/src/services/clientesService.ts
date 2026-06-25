import { api } from "./api";
import { Cliente, ClienteFormData } from "../types/cliente";

export const clientesService = {
  list: () => api.get<Cliente[]>("/clientes"),
  create: (data: ClienteFormData) => api.post<Cliente>("/clientes", data),
  update: (id: string, data: ClienteFormData) =>
    api.put<Cliente>(`/clientes/${id}`, data),
  remove: (id: string) => api.delete<void>(`/clientes/${id}`),
};
