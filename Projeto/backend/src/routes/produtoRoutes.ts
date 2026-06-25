import { Router } from "express";
import { ProdutoController } from "../controllers/ProdutoController";
import { asyncHandler } from "../utils/asyncHandler";

export const produtoRoutes = Router();
const produtoController = new ProdutoController();

produtoRoutes.get("/", asyncHandler(produtoController.index));
produtoRoutes.get("/:id", asyncHandler(produtoController.show));
produtoRoutes.post("/", asyncHandler(produtoController.create));
produtoRoutes.put("/:id", asyncHandler(produtoController.update));
produtoRoutes.delete("/:id", asyncHandler(produtoController.delete));
