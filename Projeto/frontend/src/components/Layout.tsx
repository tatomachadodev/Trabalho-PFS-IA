import { NavLink, Outlet } from "react-router-dom";

const menuItems = [
  { label: "Dashboard", path: "/" },
  { label: "Clientes", path: "/clientes" },
  { label: "Agendamentos", path: "/agendamentos" },
  { label: "Produtos", path: "/produtos" },
  { label: "Funcionarios", path: "/funcionarios" },
  { label: "Relatorios", path: "/relatorios" },
];

export function Layout() {
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <strong>Barbearia</strong>
          <span>Sistema interno</span>
        </div>
        <nav>
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              className={({ isActive }) => (isActive ? "active" : "")}
              end={item.path === "/"}
              to={item.path}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <section className="content">
        <Outlet />
      </section>
    </main>
  );
}
