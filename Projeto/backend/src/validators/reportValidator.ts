import { StockMovementType } from "@prisma/client";
import { z } from "zod";

const dateQuery = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Data inválida.")
  .optional();

const periodQueryBaseSchema = z.object({
  startDate: dateQuery,
  endDate: dateQuery,
});

function validatePeriodRange(data: { startDate?: string; endDate?: string }, context: z.RefinementCtx): void {
  if (data.startDate && data.endDate && data.startDate > data.endDate) {
    context.addIssue({ code: z.ZodIssueCode.custom, message: "Data inicial não pode ser maior que a data final.", path: ["startDate"] });
  }
}

export const periodQuerySchema = periodQueryBaseSchema.superRefine(validatePeriodRange);

export const stockMovementsReportQuerySchema = periodQueryBaseSchema.extend({
  productId: z.string().uuid("Produto inválido.").optional(),
  type: z.nativeEnum(StockMovementType, { errorMap: () => ({ message: "Tipo de movimentação inválido." }) }).optional(),
}).superRefine(validatePeriodRange);

export type PeriodQuery = z.infer<typeof periodQuerySchema>;
export type StockMovementsReportQuery = z.infer<typeof stockMovementsReportQuerySchema>;
