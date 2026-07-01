import type { Product } from "../../products/types/product";

export type StockMovementType = "INPUT" | "OUTPUT";

export type StockMovement = {
  id: string;
  productId: string;
  type: StockMovementType;
  quantity: number;
  reason: string | null;
  createdAt: string;
  product: Product;
};

export type StockMovementFormValues = {
  productId: string;
  quantity: number;
  reason?: string;
};

export const stockMovementTypeLabels: Record<StockMovementType, string> = {
  INPUT: "Entrada",
  OUTPUT: "Saída",
};
