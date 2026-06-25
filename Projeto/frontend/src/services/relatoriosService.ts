import { api } from "./api";
import {
  RelatorioAgendamento,
  RelatorioAgendamentoFiltros,
  RelatorioCliente,
  RelatorioProdutoEstoque,
  RelatorioResumo,
} from "../types/relatorio";

function buildQuery(filters: RelatorioAgendamentoFiltros) {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value) {
      params.set(key, value);
    }
  });

  return params.toString();
}

export const relatoriosService = {
  resumo: () => api.get<RelatorioResumo>("/relatorios/resumo"),
  agendamentos: (filters: RelatorioAgendamentoFiltros) => {
    const query = buildQuery(filters);
    return api.get<RelatorioAgendamento[]>(
      `/relatorios/agendamentos${query ? `?${query}` : ""}`
    );
  },
  produtosEstoqueBaixo: () =>
    api.get<RelatorioProdutoEstoque[]>("/relatorios/produtos-estoque-baixo"),
  clientes: () => api.get<RelatorioCliente[]>("/relatorios/clientes"),
};
