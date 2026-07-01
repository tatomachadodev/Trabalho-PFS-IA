import { z } from "zod";

const optionalText = z.preprocess((value) => (value === "" || value === null ? undefined : value), z.string().trim().optional());

const optionalMoney = z.preprocess(
  (value) => (value === "" || value === null ? undefined : value),
  z.coerce.number().nonnegative("Preço não pode ser negativo.").optional(),
);

export const productIdParamsSchema = z.object({
  id: z.string().uuid("Identificador de produto inválido."),
});

export const listProductsQuerySchema = z.object({
  search: z.string().trim().optional(),
});

export const createProductSchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório."),
  description: optionalText,
  stockQuantity: z.coerce.number().int("Quantidade deve ser um número inteiro.").nonnegative("Quantidade não pode ser negativa.").default(0),
  minimumQuantity: z.coerce.number().int("Quantidade mínima deve ser um número inteiro.").nonnegative("Quantidade mínima não pode ser negativa.").default(0),
  costPrice: optionalMoney,
  salePrice: optionalMoney,
  active: z.boolean().optional(),
});

export const updateProductSchema = createProductSchema.partial();

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ListProductsQuery = z.infer<typeof listProductsQuerySchema>;
