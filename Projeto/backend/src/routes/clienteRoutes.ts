import { Router } from "express";
import { ClienteController } from "../controllers/ClienteController";
import { asyncHandler } from "../utils/asyncHandler";

export const clienteRoutes = Router();
const clienteController = new ClienteController();

clienteRoutes.get("/", asyncHandler(clienteController.index));
clienteRoutes.get("/:id", asyncHandler(clienteController.show));
clienteRoutes.post("/", asyncHandler(clienteController.create));
clienteRoutes.put("/:id", asyncHandler(clienteController.update));
clienteRoutes.delete("/:id", asyncHandler(clienteController.delete));
