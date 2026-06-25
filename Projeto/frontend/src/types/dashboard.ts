import { Agendamento } from "./agendamento";
import { Produto } from "./produto";

export type DashboardData = {
  totalClientes: number;
  totalAgendamentos: number;
  agendamentosDoDia: number;
  totalProdutos: number;
  totalFuncionariosAtivos: number;
  produtosEstoqueBaixo: Produto[];
  proximosAgendamentos: Agendamento[];
};
