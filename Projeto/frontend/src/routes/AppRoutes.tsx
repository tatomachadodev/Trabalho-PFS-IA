import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "../components/Layout";
import { Agendamentos } from "../pages/Agendamentos";
import { Clientes } from "../pages/Clientes";
import { Dashboard } from "../pages/Dashboard";
import { Funcionarios } from "../pages/Funcionarios";
import { Produtos } from "../pages/Produtos";
import { Relatorios } from "../pages/Relatorios";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/agendamentos" element={<Agendamentos />} />
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/funcionarios" element={<Funcionarios />} />
          <Route path="/relatorios" element={<Relatorios />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
