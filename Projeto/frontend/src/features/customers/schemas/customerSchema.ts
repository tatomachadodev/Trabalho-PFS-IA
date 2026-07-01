import { z } from "zod";

const optionalText = z.preprocess((value) => (value === "" || value === null ? undefined : value), z.string().trim().optional());

const optionalEmail = z.preprocess(
  (value) => (value === "" || value === null ? undefined : value),
  z.string().trim().email("Email inválido.").optional(),
);

export const customerSchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório."),
  phone: z.string().trim().min(1, "Telefone é obrigatório."),
  email: optionalEmail,
  birthDate: optionalText,
  notes: optionalText,
});

export type CustomerSchema = z.infer<typeof customerSchema>;
