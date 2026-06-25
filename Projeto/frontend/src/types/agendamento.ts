import { Cliente } from "./cliente";
import { Funcionario } from "./funcionario";

export type StatusAgendamento = "AGENDADO" | "CONCLUIDO" | "CANCELADO";

export type Agendamento = {
  id: string;
  clienteId: string;
  funcionarioId?: string | null;
  data: string;
  horario: string;
  servico: string;
  barbeiro: string;
  status: StatusAgendamento;
  observacoes?: string | null;
  cliente?: Cliente;
  funcionario?: Funcionario | null;
  createdAt: string;
  updatedAt: string;
};

export type AgendamentoFormData = {
  clienteId: string;
  funcionarioId: string;
  data: string;
  horario: string;
  servico: string;
  barbeiro?: string;
  status: StatusAgendamento;
  observacoes: string;
};
