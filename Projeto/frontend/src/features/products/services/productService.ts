import { api } from "../../../services/api";
import type { Product, ProductFormValues } from "../types/product";

type ListProductsParams = {
  search?: string;
};

export async function listProducts(params: ListProductsParams = {}): Promise<Product[]> {
  const response = await api.get<Product[]>("/products", { params });
  return response.data;
}

export async function createProduct(data: ProductFormValues): Promise<Product> {
  const response = await api.post<Product>("/products", data);
  return response.data;
}

export async function updateProduct(id: string, data: ProductFormValues): Promise<Product> {
  const response = await api.put<Product>(`/products/${id}`, data);
  return response.data;
}

export async function deactivateProduct(id: string): Promise<Product> {
  const response = await api.delete<Product>(`/products/${id}`);
  return response.data;
}
