import { api } from "./api";
import {
  Agendamento,
  AgendamentoFormData,
} from "../types/agendamento";

export const agendamentosService = {
  list: () => api.get<Agendamento[]>("/agendamentos"),
  create: (data: AgendamentoFormData) =>
    api.post<Agendamento>("/agendamentos", data),
  update: (id: string, data: AgendamentoFormData) =>
    api.put<Agendamento>(`/agendamentos/${id}`, data),
  remove: (id: string) => api.delete<void>(`/agendamentos/${id}`),
};
