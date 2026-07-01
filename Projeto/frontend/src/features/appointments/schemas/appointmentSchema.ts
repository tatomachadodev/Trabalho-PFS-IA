import { z } from "zod";

const optionalText = z.preprocess((value) => (value === "" || value === null ? undefined : value), z.string().trim().optional());

export const appointmentSchema = z.object({
  customerId: z.string().min(1, "Cliente é obrigatório.").uuid("Cliente inválido."),
  employeeId: z.string().min(1, "Funcionário é obrigatório.").uuid("Funcionário inválido."),
  date: z.string().min(1, "Data é obrigatória."),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Horário é obrigatório."),
  service: z.string().trim().min(1, "Serviço é obrigatório."),
  status: z.enum(["SCHEDULED", "COMPLETED", "CANCELED"], { errorMap: () => ({ message: "Status inválido." }) }).optional(),
  notes: optionalText,
});

export type AppointmentSchema = z.infer<typeof appointmentSchema>;
