import type { Prisma, Product, StockMovement, StockMovementType } from "@prisma/client";

import { prisma } from "../config/prisma";
import { AppError } from "../errors/AppError";

export type StockMovementWithProduct = StockMovement & {
  product: Product;
};

type ListStockMovementsFilters = {
  productId?: string;
  type?: StockMovementType;
};

type RegisterStockMovementData = {
  productId: string;
  type: StockMovementType;
  quantity: number;
  reason?: string;
};

export async function listStockMovements(filters: ListStockMovementsFilters): Promise<StockMovementWithProduct[]> {
  const where: Prisma.StockMovementWhereInput = {
    productId: filters.productId,
    type: filters.type,
  };

  return prisma.stockMovement.findMany({
    where,
    include: { product: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function listLowStockProducts(): Promise<Product[]> {
  const activeProducts = await prisma.product.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
  });

  return activeProducts.filter((product) => product.stockQuantity <= product.minimumQuantity);
}

export async function registerStockMovement(data: RegisterStockMovementData): Promise<StockMovementWithProduct> {
  return prisma.$transaction(async (transaction) => {
    const updateResult = await transaction.product.updateMany({
      where: {
        id: data.productId,
        active: true,
        ...(data.type === "OUTPUT" ? { stockQuantity: { gte: data.quantity } } : {}),
      },
      data: {
        stockQuantity: data.type === "INPUT" ? { increment: data.quantity } : { decrement: data.quantity },
      },
    });

    if (updateResult.count === 0) {
      throw new AppError(data.type === "OUTPUT" ? "Estoque insuficiente para esta saída." : "Produto inativo não pode receber movimentações.", 400);
    }

    return transaction.stockMovement.create({
      data: {
        productId: data.productId,
        type: data.type,
        quantity: data.quantity,
        reason: data.reason,
      },
      include: { product: true },
    });
  });
}
