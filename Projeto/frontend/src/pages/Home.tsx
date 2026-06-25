import { useEffect, useState } from "react";
import { api } from "../services/api";

type HealthResponse = {
  message: string;
};

export function Home() {
  const [apiMessage, setApiMessage] = useState("Verificando API...");

  useEffect(() => {
    api
      .get<HealthResponse>("/health")
      .then((data) => setApiMessage(data.message))
      .catch(() => {
        setApiMessage("Nao foi possivel conectar ao back-end.");
      });
  }, []);

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <strong>Barbearia</strong>
        <nav>
          <span>Dashboard</span>
          <span>Clientes</span>
          <span>Agendamentos</span>
          <span>Produtos</span>
        </nav>
      </aside>

      <section className="content">
        <header className="topbar">
          <div>
            <span className="eyebrow">Sistema Interno</span>
            <h1>Base inicial do projeto</h1>
          </div>
        </header>

        <div className="summary-grid">
          <article>
            <span>Front-end</span>
            <strong>React + Vite</strong>
          </article>
          <article>
            <span>Back-end</span>
            <strong>Express + Prisma</strong>
          </article>
          <article>
            <span>Banco</span>
            <strong>PostgreSQL</strong>
          </article>
        </div>

        <div className="status-box">
          <strong>Status da API</strong>
          <span>{apiMessage}</span>
        </div>
      </section>
    </main>
  );
}
