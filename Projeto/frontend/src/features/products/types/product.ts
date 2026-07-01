export type Product = {
  id: string;
  name: string;
  description: string | null;
  stockQuantity: number;
  minimumQuantity: number;
  costPrice: string | null;
  salePrice: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type ProductFormValues = {
  name: string;
  description?: string;
  stockQuantity: number;
  minimumQuantity: number;
  costPrice?: number;
  salePrice?: number;
  active?: boolean;
};
