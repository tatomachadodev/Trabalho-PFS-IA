import { z } from "zod";

export const bootstrapSchema = z
  .object({
    name: z.string().trim().min(2, "Nome é obrigatório."),
    email: z.string().trim().email("E-mail inválido.").transform((value) => value.toLowerCase()),
    password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres."),
    confirmPassword: z.string().min(1, "Confirme a senha."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não conferem.",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().trim().email("E-mail inválido.").transform((value) => value.toLowerCase()),
  password: z.string().min(1, "Senha é obrigatória."),
});

export type BootstrapInput = z.infer<typeof bootstrapSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
