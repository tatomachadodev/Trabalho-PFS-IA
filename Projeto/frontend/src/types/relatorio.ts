import { Agendamento } from "./agendamento";
import { Cliente } from "./cliente";
import { Produto } from "./produto";

export type RelatorioResumo = {
  totalClientes: number;
  totalAgendamentos: number;
  totalProdutos: number;
  totalProdutosEstoqueBaixo: number;
  totalFuncionariosAtivos: number;
};

export type RelatorioAgendamentoFiltros = {
  dataInicial?: string;
  dataFinal?: string;
  status?: string;
  funcionarioId?: string;
};

export type RelatorioAgendamento = Agendamento;
export type RelatorioProdutoEstoque = Produto;
export type RelatorioCliente = Cliente;
