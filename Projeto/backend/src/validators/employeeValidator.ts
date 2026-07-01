import { EmployeeRole } from "@prisma/client";
import { z } from "zod";

const optionalText = z.preprocess((value) => (value === "" || value === null ? undefined : value), z.string().trim().optional());

const optionalEmail = z.preprocess(
  (value) => (value === "" || value === null ? undefined : value),
  z.string().trim().email("Email inválido.").optional(),
);

export const employeeIdParamsSchema = z.object({
  id: z.string().uuid("Identificador de funcionário inválido."),
});

export const listEmployeesQuerySchema = z.object({
  search: z.string().trim().optional(),
});

export const createEmployeeSchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório."),
  phone: optionalText,
  email: optionalEmail,
  role: z.nativeEnum(EmployeeRole, { errorMap: () => ({ message: "Cargo inválido." }) }).default(EmployeeRole.BARBER),
  active: z.boolean().optional(),
});

export const updateEmployeeSchema = createEmployeeSchema.partial();

export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema>;
export type ListEmployeesQuery = z.infer<typeof listEmployeesQuerySchema>;
