import { Router } from "express";
import { agendamentoRoutes } from "./agendamentoRoutes";
import { clienteRoutes } from "./clienteRoutes";
import { dashboardRoutes } from "./dashboardRoutes";
import { funcionarioRoutes } from "./funcionarioRoutes";
import { healthRoutes } from "./healthRoutes";
import { produtoRoutes } from "./produtoRoutes";
import { relatorioRoutes } from "./relatorioRoutes";

export const routes = Router();

routes.use("/health", healthRoutes);
routes.use("/clientes", clienteRoutes);
routes.use("/agendamentos", agendamentoRoutes);
routes.use("/produtos", produtoRoutes);
routes.use("/funcionarios", funcionarioRoutes);
routes.use("/dashboard", dashboardRoutes);
routes.use("/relatorios", relatorioRoutes);
