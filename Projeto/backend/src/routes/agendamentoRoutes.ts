import { Router } from "express";
import { AgendamentoController } from "../controllers/AgendamentoController";
import { asyncHandler } from "../utils/asyncHandler";

export const agendamentoRoutes = Router();
const agendamentoController = new AgendamentoController();

agendamentoRoutes.get("/", asyncHandler(agendamentoController.index));
agendamentoRoutes.get("/:id", asyncHandler(agendamentoController.show));
agendamentoRoutes.post("/", asyncHandler(agendamentoController.create));
agendamentoRoutes.put("/:id", asyncHandler(agendamentoController.update));
agendamentoRoutes.delete("/:id", asyncHandler(agendamentoController.delete));
