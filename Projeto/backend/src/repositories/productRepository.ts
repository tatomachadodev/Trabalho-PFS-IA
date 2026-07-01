import type { Prisma, Product } from "@prisma/client";

import { prisma } from "../config/prisma";

type ProductData = {
  name: string;
  description?: string;
  stockQuantity: number;
  minimumQuantity: number;
  costPrice?: number;
  salePrice?: number;
  active?: boolean;
};

type UpdateProductData = Partial<ProductData>;

export async function findProducts(search?: string): Promise<Product[]> {
  const where: Prisma.ProductWhereInput | undefined = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
        ],
      }
    : undefined;

  return prisma.product.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
}

export async function findProductById(id: string): Promise<Product | null> {
  return prisma.product.findUnique({
    where: { id },
  });
}

export async function createProduct(data: ProductData): Promise<Product> {
  return prisma.product.create({
    data,
  });
}

export async function updateProduct(id: string, data: UpdateProductData): Promise<Product> {
  return prisma.product.update({
    where: { id },
    data: {
      ...data,
      deletedAt: data.active === true ? null : undefined,
    },
  });
}

export async function deactivateProduct(id: string): Promise<Product> {
  return prisma.product.update({
    where: { id },
    data: {
      active: false,
      deletedAt: new Date(),
    },
  });
}
