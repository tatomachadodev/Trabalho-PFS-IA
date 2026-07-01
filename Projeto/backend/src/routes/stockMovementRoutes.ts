import { Router } from "express";

import * as stockMovementController from "../controllers/stockMovementController";
import { validateRequest } from "../middlewares/validateRequest";
import { asyncHandler } from "../utils/asyncHandler";
import { listStockMovementsQuerySchema, stockMovementSchema } from "../validators/stockMovementValidator";

export const stockMovementRoutes = Router();

stockMovementRoutes.get(
  "/",
  validateRequest({ query: listStockMovementsQuerySchema }),
  asyncHandler(stockMovementController.listStockMovements),
);

stockMovementRoutes.get("/low-stock-products", asyncHandler(stockMovementController.listLowStockProducts));

stockMovementRoutes.post(
  "/input",
  validateRequest({ body: stockMovementSchema }),
  asyncHandler(stockMovementController.registerStockInput),
);

stockMovementRoutes.post(
  "/output",
  validateRequest({ body: stockMovementSchema }),
  asyncHandler(stockMovementController.registerStockOutput),
);
