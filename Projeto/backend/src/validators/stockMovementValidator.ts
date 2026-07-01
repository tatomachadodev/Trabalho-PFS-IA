import { z } from "zod";

const optionalText = z.preprocess((value) => (value === "" || value === null ? undefined : value), z.string().trim().optional());

export const stockMovementSchema = z.object({
  productId: z.string().uuid("Produto inválido."),
  quantity: z.coerce.number().int("Quantidade deve ser um número inteiro.").positive("Quantidade deve ser maior que zero."),
  reason: optionalText,
});

export const listStockMovementsQuerySchema = z.object({
  productId: z.string().uuid("Produto inválido.").optional(),
  type: z.enum(["INPUT", "OUTPUT"], { errorMap: () => ({ message: "Tipo de movimentação inválido." }) }).optional(),
});

export type StockMovementInput = z.infer<typeof stockMovementSchema>;
export type ListStockMovementsQuery = z.infer<typeof listStockMovementsQuerySchema>;
