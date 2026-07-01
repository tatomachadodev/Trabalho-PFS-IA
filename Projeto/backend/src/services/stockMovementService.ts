import type { Product, StockMovementType } from "@prisma/client";

import { AppError } from "../errors/AppError";
import * as productRepository from "../repositories/productRepository";
import * as stockMovementRepository from "../repositories/stockMovementRepository";
import type { StockMovementWithProduct } from "../repositories/stockMovementRepository";
import type { ListStockMovementsQuery, StockMovementInput } from "../validators/stockMovementValidator";

function ensureActiveProduct(product: Product): void {
  if (!product.active) {
    throw new AppError("Produto inativo não pode receber movimentações.", 400);
  }
}

async function getActiveProduct(productId: string): Promise<Product> {
  const product = await productRepository.findProductById(productId);

  if (!product) {
    throw new AppError("Produto não encontrado.", 404);
  }

  ensureActiveProduct(product);
  return product;
}

async function registerMovement(data: StockMovementInput, type: StockMovementType): Promise<StockMovementWithProduct> {
  const product = await getActiveProduct(data.productId);

  if (type === "OUTPUT" && product.stockQuantity - data.quantity < 0) {
    throw new AppError("Estoque insuficiente para esta saída.", 400);
  }

  return stockMovementRepository.registerStockMovement({
    productId: product.id,
    type,
    quantity: data.quantity,
    reason: data.reason,
  });
}

export async function listStockMovements(query: ListStockMovementsQuery): Promise<StockMovementWithProduct[]> {
  return stockMovementRepository.listStockMovements(query);
}

export async function registerStockInput(data: StockMovementInput): Promise<StockMovementWithProduct> {
  return registerMovement(data, "INPUT");
}

export async function registerStockOutput(data: StockMovementInput): Promise<StockMovementWithProduct> {
  return registerMovement(data, "OUTPUT");
}

export async function listLowStockProducts(): Promise<Product[]> {
  return stockMovementRepository.listLowStockProducts();
}
