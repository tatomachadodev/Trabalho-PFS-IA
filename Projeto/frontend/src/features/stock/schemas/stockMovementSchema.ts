import { z } from "zod";

const optionalText = z.preprocess((value) => (value === "" || value === null ? undefined : value), z.string().trim().optional());

export const stockMovementSchema = z.object({
  productId: z.string().min(1, "Produto é obrigatório.").uuid("Produto inválido."),
  quantity: z.coerce.number().int("Quantidade deve ser um número inteiro.").positive("Quantidade deve ser maior que zero."),
  reason: optionalText,
});

export type StockMovementSchema = z.infer<typeof stockMovementSchema>;
