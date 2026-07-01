import type { Request, Response } from "express";

import * as productService from "../services/productService";
import type { ListProductsQuery } from "../validators/productValidator";

export async function listProducts(request: Request, response: Response): Promise<Response> {
  const products = await productService.listProducts(request.query as ListProductsQuery);
  return response.status(200).json(products);
}

export async function getProduct(request: Request, response: Response): Promise<Response> {
  const { id } = request.params as { id: string };
  const product = await productService.getProduct(id);
  return response.status(200).json(product);
}

export async function createProduct(request: Request, response: Response): Promise<Response> {
  const product = await productService.createProduct(request.body);
  return response.status(201).json(product);
}

export async function updateProduct(request: Request, response: Response): Promise<Response> {
  const { id } = request.params as { id: string };
  const product = await productService.updateProduct(id, request.body);
  return response.status(200).json(product);
}

export async function deactivateProduct(request: Request, response: Response): Promise<Response> {
  const { id } = request.params as { id: string };
  const product = await productService.deactivateProduct(id);
  return response.status(200).json(product);
}
