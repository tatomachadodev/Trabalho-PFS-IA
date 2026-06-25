import { useEffect, useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { dashboardService } from "../services/dashboardService";
import { DashboardData } from "../types/dashboard";
import { formatDate } from "../utils/formatters";

export function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    dashboardService
      .get()
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Resumo geral dos clientes, agendamentos e estoque."
      />

      {error && <div className="message error">{error}</div>}

      <div className="summary-grid">
        <article>
          <span>Clientes</span>
          <strong>{data?.totalClientes ?? 0}</strong>
        </article>
        <article>
          <span>Agendamentos hoje</span>
          <strong>{data?.agendamentosDoDia ?? 0}</strong>
        </article>
        <article>
          <span>Produtos</span>
          <strong>{data?.totalProdutos ?? 0}</strong>
        </article>
        <article>
          <span>Estoque baixo</span>
          <strong>{data?.produtosEstoqueBaixo.length ?? 0}</strong>
        </article>
        <article>
          <span>Funcionarios ativos</span>
          <strong>{data?.totalFuncionariosAtivos ?? 0}</strong>
        </article>
      </div>

      <div className="content-grid">
        <section className="panel">
          <h2>Produtos com estoque baixo</h2>
          {data?.produtosEstoqueBaixo.length ? (
            <ul className="simple-list">
              {data.produtosEstoqueBaixo.map((produto) => (
                <li key={produto.id}>
                  <strong>{produto.nome}</strong>
                  <span>
                    {produto.quantidade} em estoque, minimo{" "}
                    {produto.quantidadeMinima}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-text">Nenhum produto com estoque baixo.</p>
          )}
        </section>

        <section className="panel">
          <h2>Proximos agendamentos</h2>
          {data?.proximosAgendamentos.length ? (
            <ul className="simple-list">
              {data.proximosAgendamentos.map((agendamento) => (
                <li key={agendamento.id}>
                  <strong>
                    {agendamento.cliente?.nome} - {agendamento.servico}
                  </strong>
                  <span>
                    {formatDate(agendamento.data)} as {agendamento.horario} com{" "}
                    {agendamento.funcionario?.nome || agendamento.barbeiro}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-text">Nenhum agendamento futuro encontrado.</p>
          )}
        </section>
      </div>
    </>
  );
}
