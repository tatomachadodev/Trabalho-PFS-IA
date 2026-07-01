import { api } from "../../../services/api";
import type { Product } from "../../products/types/product";
import type { StockMovement, StockMovementFormValues, StockMovementType } from "../types/stockMovement";

type ListStockMovementsParams = {
  productId?: string;
  type?: StockMovementType;
};

export async function listStockMovements(params: ListStockMovementsParams = {}): Promise<StockMovement[]> {
  const response = await api.get<StockMovement[]>("/stock-movements", { params });
  return response.data;
}

export async function registerStockInput(data: StockMovementFormValues): Promise<StockMovement> {
  const response = await api.post<StockMovement>("/stock-movements/input", data);
  return response.data;
}

export async function registerStockOutput(data: StockMovementFormValues): Promise<StockMovement> {
  const response = await api.post<StockMovement>("/stock-movements/output", data);
  return response.data;
}

export async function listLowStockProducts(): Promise<Product[]> {
  const response = await api.get<Product[]>("/stock-movements/low-stock-products");
  return response.data;
}
