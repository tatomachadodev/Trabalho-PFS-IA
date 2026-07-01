import { AppointmentStatus } from "@prisma/client";
import { z } from "zod";

const optionalText = z.preprocess((value) => (value === "" || value === null ? undefined : value), z.string().trim().optional());
const dateQuery = z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Data inválida.").optional();
const timeSchema = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Horário inválido.");

export const appointmentIdParamsSchema = z.object({
  id: z.string().uuid("Identificador de agendamento inválido."),
});

export const listAppointmentsQuerySchema = z.object({
  date: dateQuery,
  employeeId: z.string().uuid("Funcionário inválido.").optional(),
  status: z.nativeEnum(AppointmentStatus, { errorMap: () => ({ message: "Status inválido." }) }).optional(),
});

export const createAppointmentSchema = z.object({
  customerId: z.string().uuid("Cliente inválido."),
  employeeId: z.string().uuid("Funcionário inválido."),
  date: z.coerce.date({ invalid_type_error: "Data inválida." }),
  time: timeSchema,
  service: z.string().trim().min(1, "Serviço é obrigatório."),
  status: z.nativeEnum(AppointmentStatus, { errorMap: () => ({ message: "Status inválido." }) }).default(AppointmentStatus.SCHEDULED),
  notes: optionalText,
});

export const updateAppointmentSchema = createAppointmentSchema.partial();

export const updateAppointmentStatusSchema = z.object({
  status: z.nativeEnum(AppointmentStatus, { errorMap: () => ({ message: "Status inválido." }) }),
});

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;
export type UpdateAppointmentInput = z.infer<typeof updateAppointmentSchema>;
export type UpdateAppointmentStatusInput = z.infer<typeof updateAppointmentStatusSchema>;
export type ListAppointmentsQuery = z.infer<typeof listAppointmentsQuerySchema>;
