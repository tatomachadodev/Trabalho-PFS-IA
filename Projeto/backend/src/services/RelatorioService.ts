import {
  AgendamentoRepository,
  StatusAgendamento,
} from "../repositories/AgendamentoRepository";
import { ClienteRepository } from "../repositories/ClienteRepository";
import { FuncionarioRepository } from "../repositories/FuncionarioRepository";
import { ProdutoRepository } from "../repositories/ProdutoRepository";

type AgendamentoReportFilters = {
  dataInicial?: string;
  dataFinal?: string;
  status?: StatusAgendamento;
  funcionarioId?: string;
};

export class RelatorioService {
  private agendamentoRepository = new AgendamentoRepository();
  private clienteRepository = new ClienteRepository();
  private produtoRepository = new ProdutoRepository();
  private funcionarioRepository = new FuncionarioRepository();

  async resumo() {
    const [
      totalClientes,
      totalAgendamentos,
      totalProdutos,
      produtosEstoqueBaixo,
      totalFuncionariosAtivos,
    ] = await Promise.all([
      this.clienteRepository.count(),
      this.agendamentoRepository.count(),
      this.produtoRepository.count(),
      this.produtoRepository.findLowStock(),
      this.funcionarioRepository.countActive(),
    ]);

    return {
      totalClientes,
      totalAgendamentos,
      totalProdutos,
      totalProdutosEstoqueBaixo: produtosEstoqueBaixo.length,
      totalFuncionariosAtivos,
    };
  }

  agendamentos(filters: AgendamentoReportFilters) {
    return this.agendamentoRepository.findReport({
      dataInicial: filters.dataInicial
        ? this.parseDate(filters.dataInicial)
        : undefined,
      dataFinal: filters.dataFinal ? this.parseDate(filters.dataFinal) : undefined,
      status: filters.status,
      funcionarioId: filters.funcionarioId,
    });
  }

  produtosEstoqueBaixo() {
    return this.produtoRepository.findLowStock();
  }

  clientes() {
    return this.clienteRepository.findAll();
  }

  private parseDate(value: string) {
    return new Date(`${value}T00:00:00`);
  }
}
