import { Router } from "express";
import { RelatorioController } from "../controllers/RelatorioController";
import { asyncHandler } from "../utils/asyncHandler";

export const relatorioRoutes = Router();
const relatorioController = new RelatorioController();

relatorioRoutes.get("/resumo", asyncHandler(relatorioController.resumo));
relatorioRoutes.get(
  "/agendamentos",
  asyncHandler(relatorioController.agendamentos)
);
relatorioRoutes.get(
  "/produtos-estoque-baixo",
  asyncHandler(relatorioController.produtosEstoqueBaixo)
);
relatorioRoutes.get("/clientes", asyncHandler(relatorioController.clientes));
