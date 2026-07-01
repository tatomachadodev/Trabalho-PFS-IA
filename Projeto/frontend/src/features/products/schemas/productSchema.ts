import { z } from "zod";

const optionalText = z.preprocess((value) => (value === "" || value === null ? undefined : value), z.string().trim().optional());

const optionalMoney = z.preprocess(
  (value) => (value === "" || value === null ? undefined : value),
  z.coerce.number().nonnegative("Preço não pode ser negativo.").optional(),
);

export const productSchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório."),
  description: optionalText,
  stockQuantity: z.coerce.number().int("Quantidade deve ser um número inteiro.").nonnegative("Quantidade não pode ser negativa."),
  minimumQuantity: z.coerce.number().int("Quantidade mínima deve ser um número inteiro.").nonnegative("Quantidade mínima não pode ser negativa."),
  costPrice: optionalMoney,
  salePrice: optionalMoney,
  active: z.boolean().optional(),
});

export type ProductSchema = z.infer<typeof productSchema>;
