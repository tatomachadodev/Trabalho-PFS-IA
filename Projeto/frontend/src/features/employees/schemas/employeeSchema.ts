import { z } from "zod";

import type { EmployeeRole } from "../types/employee";

const employeeRoles = ["ADMINISTRATOR", "BARBER", "ASSISTANT"] as const satisfies readonly EmployeeRole[];

const optionalText = z.preprocess((value) => (value === "" || value === null ? undefined : value), z.string().trim().optional());

const optionalEmail = z.preprocess(
  (value) => (value === "" || value === null ? undefined : value),
  z.string().trim().email("Email inválido.").optional(),
);

export const employeeSchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório."),
  phone: optionalText,
  email: optionalEmail,
  role: z.enum(employeeRoles, { errorMap: () => ({ message: "Cargo é obrigatório." }) }),
  active: z.boolean().optional(),
});

export type EmployeeSchema = z.infer<typeof employeeSchema>;
