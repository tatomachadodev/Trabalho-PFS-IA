import type { Product } from "@prisma/client";

import { AppError } from "../errors/AppError";
import * as productRepository from "../repositories/productRepository";
import type { CreateProductInput, ListProductsQuery, UpdateProductInput } from "../validators/productValidator";

export async function listProducts(query: ListProductsQuery): Promise<Product[]> {
  return productRepository.findProducts(query.search);
}

export async function getProduct(id: string): Promise<Product> {
  const product = await productRepository.findProductById(id);

  if (!product) {
    throw new AppError("Produto não encontrado.", 404);
  }

  return product;
}

export async function createProduct(data: CreateProductInput): Promise<Product> {
  return productRepository.createProduct(data);
}

export async function updateProduct(id: string, data: UpdateProductInput): Promise<Product> {
  await getProduct(id);
  return productRepository.updateProduct(id, data);
}

export async function deactivateProduct(id: string): Promise<Product> {
  const product = await getProduct(id);

  if (!product.active) {
    return product;
  }

  return productRepository.deactivateProduct(id);
}
