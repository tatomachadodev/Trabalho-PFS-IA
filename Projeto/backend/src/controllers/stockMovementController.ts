import type { Request, Response } from "express";

import * as stockMovementService from "../services/stockMovementService";
import type { ListStockMovementsQuery } from "../validators/stockMovementValidator";

export async function listStockMovements(request: Request, response: Response): Promise<Response> {
  const movements = await stockMovementService.listStockMovements(request.query as ListStockMovementsQuery);
  return response.status(200).json(movements);
}

export async function registerStockInput(request: Request, response: Response): Promise<Response> {
  const movement = await stockMovementService.registerStockInput(request.body);
  return response.status(201).json(movement);
}

export async function registerStockOutput(request: Request, response: Response): Promise<Response> {
  const movement = await stockMovementService.registerStockOutput(request.body);
  return response.status(201).json(movement);
}

export async function listLowStockProducts(_request: Request, response: Response): Promise<Response> {
  const products = await stockMovementService.listLowStockProducts();
  return response.status(200).json(products);
}
