import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { PageHeader } from "../components/PageHeader";
import { funcionariosService } from "../services/funcionariosService";
import { relatoriosService } from "../services/relatoriosService";
import { Funcionario } from "../types/funcionario";
import {
  RelatorioAgendamento,
  RelatorioAgendamentoFiltros,
  RelatorioCliente,
  RelatorioProdutoEstoque,
  RelatorioResumo,
} from "../types/relatorio";
import { formatDate } from "../utils/formatters";

export function Relatorios() {
  const [resumo, setResumo] = useState<RelatorioResumo | null>(null);
  const [agendamentos, setAgendamentos] = useState<RelatorioAgendamento[]>([]);
  const [produtos, setProdutos] = useState<RelatorioProdutoEstoque[]>([]);
  const [clientes, setClientes] = useState<RelatorioCliente[]>([]);
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const { register, handleSubmit } = useForm<RelatorioAgendamentoFiltros>();

  const loadBase = () => {
    relatoriosService.resumo().then(setResumo);
    relatoriosService.produtosEstoqueBaixo().then(setProdutos);
    relatoriosService.clientes().then(setClientes);
    relatoriosService.agendamentos({}).then(setAgendamentos);
    funcionariosService.listActive().then(setFuncionarios);
  };

  useEffect(loadBase, []);

  const filtrarAgendamentos = (filters: RelatorioAgendamentoFiltros) => {
    relatoriosService.agendamentos(filters).then(setAgendamentos);
  };

  return (
    <>
      <PageHeader
        title="Relatorios"
        subtitle="Consultas simples para acompanhamento interno da barbearia."
      />

      <div className="summary-grid">
        <article>
          <span>Clientes</span>
          <strong>{resumo?.totalClientes ?? 0}</strong>
        </article>
        <article>
          <span>Agendamentos</span>
          <strong>{resumo?.totalAgendamentos ?? 0}</strong>
        </article>
        <article>
          <span>Produtos</span>
          <strong>{resumo?.totalProdutos ?? 0}</strong>
        </article>
        <article>
          <span>Estoque baixo</span>
          <strong>{resumo?.totalProdutosEstoqueBaixo ?? 0}</strong>
        </article>
      </div>

      <section className="panel">
        <h2>Relatorio de agendamentos</h2>
        <form className="form-grid" onSubmit={handleSubmit(filtrarAgendamentos)}>
          <label>
            Data inicial
            <input type="date" {...register("dataInicial")} />
          </label>
          <label>
            Data final
            <input type="date" {...register("dataFinal")} />
          </label>
          <label>
            Status
            <select {...register("status")}>
              <option value="">Todos</option>
              <option value="AGENDADO">AGENDADO</option>
              <option value="CONCLUIDO">CONCLUIDO</option>
              <option value="CANCELADO">CANCELADO</option>
            </select>
          </label>
          <label>
            Funcionario
            <select {...register("funcionarioId")}>
              <option value="">Todos</option>
              {funcionarios.map((funcionario) => (
                <option key={funcionario.id} value={funcionario.id}>
                  {funcionario.nome}
                </option>
              ))}
            </select>
          </label>
          <div className="form-actions span-2">
            <button type="submit">Filtrar</button>
          </div>
        </form>

        <div className="table-wrapper spaced">
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Funcionario</th>
                <th>Servico</th>
                <th>Data</th>
                <th>Horario</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {agendamentos.map((agendamento) => (
                <tr key={agendamento.id}>
                  <td>{agendamento.cliente?.nome || "-"}</td>
                  <td>
                    {agendamento.funcionario?.nome || agendamento.barbeiro || "-"}
                  </td>
                  <td>{agendamento.servico}</td>
                  <td>{formatDate(agendamento.data)}</td>
                  <td>{agendamento.horario}</td>
                  <td>
                    <span className={`badge ${agendamento.status.toLowerCase()}`}>
                      {agendamento.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="content-grid">
        <section className="panel">
          <h2>Produtos com estoque baixo</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Categoria</th>
                  <th>Atual</th>
                  <th>Minima</th>
                </tr>
              </thead>
              <tbody>
                {produtos.map((produto) => (
                  <tr key={produto.id} className="low-stock">
                    <td>{produto.nome}</td>
                    <td>{produto.categoria || "-"}</td>
                    <td>{produto.quantidade}</td>
                    <td>{produto.quantidadeMinima}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel">
          <h2>Clientes cadastrados</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Telefone</th>
                  <th>Email</th>
                  <th>Cadastro</th>
                </tr>
              </thead>
              <tbody>
                {clientes.map((cliente) => (
                  <tr key={cliente.id}>
                    <td>{cliente.nome}</td>
                    <td>{cliente.telefone}</td>
                    <td>{cliente.email || "-"}</td>
                    <td>{formatDate(cliente.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
