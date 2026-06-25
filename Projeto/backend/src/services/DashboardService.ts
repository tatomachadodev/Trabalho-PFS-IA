import { AgendamentoRepository } from "../repositories/AgendamentoRepository";
import { ClienteRepository } from "../repositories/ClienteRepository";
import { FuncionarioRepository } from "../repositories/FuncionarioRepository";
import { ProdutoRepository } from "../repositories/ProdutoRepository";

export class DashboardService {
  private clienteRepository = new ClienteRepository();
  private agendamentoRepository = new AgendamentoRepository();
  private produtoRepository = new ProdutoRepository();
  private funcionarioRepository = new FuncionarioRepository();

  async getSummary() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [
      totalClientes,
      totalAgendamentos,
      agendamentosDoDia,
      totalProdutos,
      produtosEstoqueBaixo,
      proximosAgendamentos,
      totalFuncionariosAtivos,
    ] = await Promise.all([
      this.clienteRepository.count(),
      this.agendamentoRepository.count(),
      this.agendamentoRepository.countToday(today, tomorrow),
      this.produtoRepository.count(),
      this.produtoRepository.findLowStock(),
      this.agendamentoRepository.findUpcoming(today),
      this.funcionarioRepository.countActive(),
    ]);

    return {
      totalClientes,
      totalAgendamentos,
      agendamentosDoDia,
      totalProdutos,
      produtosEstoqueBaixo,
      proximosAgendamentos,
      totalFuncionariosAtivos,
    };
  }
}
