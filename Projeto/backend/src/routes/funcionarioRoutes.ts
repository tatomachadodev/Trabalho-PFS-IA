import { Router } from "express";
import { FuncionarioController } from "../controllers/FuncionarioController";
import { asyncHandler } from "../utils/asyncHandler";

export const funcionarioRoutes = Router();
const funcionarioController = new FuncionarioController();

funcionarioRoutes.get("/", asyncHandler(funcionarioController.index));
funcionarioRoutes.get("/:id", asyncHandler(funcionarioController.show));
funcionarioRoutes.post("/", asyncHandler(funcionarioController.create));
funcionarioRoutes.put("/:id", asyncHandler(funcionarioController.update));
funcionarioRoutes.delete("/:id", asyncHandler(funcionarioController.delete));
