import { zodResolver } from "@hookform/resolvers/zod";
import { animated, useSpring } from "@react-spring/web";
import { isAxiosError } from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FiMoon, FiScissors, FiShield, FiSun } from "react-icons/fi";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { z } from "zod";

import { LoadingState } from "../components/feedback/LoadingState";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import * as authService from "../features/auth/services/authService";
import { useAuthStore } from "../stores/authStore";
import { useThemeStore } from "../stores/themeStore";

const bootstrapSchema = z
  .object({
    name: z.string().trim().min(2, "Nome é obrigatório."),
    email: z.string().trim().min(1, "E-mail é obrigatório.").email("Informe um e-mail válido."),
    password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres."),
    confirmPassword: z.string().min(1, "Confirme a senha."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não conferem.",
    path: ["confirmPassword"],
  });

type BootstrapFormValues = z.infer<typeof bootstrapSchema>;

function getErrorMessage(error: unknown): string {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? "Erro ao criar administrador inicial.";
  }

  return "Erro ao criar administrador inicial.";
}

export function BootstrapPage(): JSX.Element {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { mode, toggleTheme } = useThemeStore();
  const bootstrapRequired = useAuthStore((state) => state.bootstrapRequired);
  const isInitializing = useAuthStore((state) => state.isInitializing);
  const refreshBootstrapStatus = useAuthStore((state) => state.refreshBootstrapStatus);
  const navigate = useNavigate();

  const pageSpring = useSpring({
    from: { opacity: 0, transform: "translateY(18px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 240, friction: 26 },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BootstrapFormValues>({
    resolver: zodResolver(bootstrapSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  if (isInitializing || bootstrapRequired === null) {
    return <LoadingState message="Verificando configuração inicial..." />;
  }

  if (!bootstrapRequired) {
    return <Navigate to="/login" replace />;
  }

  async function handleBootstrap(values: BootstrapFormValues): Promise<void> {
    try {
      setIsSubmitting(true);
      await authService.bootstrap(values);
      await refreshBootstrapStatus();
      toast.success("Administrador inicial criado. Faça login para continuar.");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-10 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.18),transparent_34%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(96,165,250,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.14),transparent_32%)]" />
      <div className="absolute left-10 top-20 h-32 w-32 rounded-full bg-blue-500/20 blur-2xl" />
      <div className="absolute bottom-16 right-12 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl dark:bg-fuchsia-500/20" />

      <button
        type="button"
        onClick={toggleTheme}
        className="absolute right-5 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/75 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:bg-white dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-100"
      >
        {mode === "dark" ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
        {mode === "dark" ? "Modo claro" : "Modo escuro"}
      </button>

      <animated.section style={pageSpring} className="relative z-10 w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 shadow-2xl shadow-slate-200/70 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/75 dark:shadow-black/30">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-slate-950 p-8 text-white sm:p-10">
            <div className="mb-14 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-xl">
                <FiScissors className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-200">Barbearia</p>
                <p className="text-xl font-bold">Sistema Interno</p>
              </div>
            </div>
            <FiShield className="mb-6 h-12 w-12 text-blue-200" />
            <h1 className="text-4xl font-bold leading-tight tracking-tight">Configuração inicial do administrador</h1>
            <p className="mt-5 text-base leading-7 text-slate-300">Crie o primeiro usuário administrador para liberar o acesso seguro ao sistema interno.</p>
          </div>

          <div className="p-6 sm:p-10">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Primeiro acesso</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight">Criar administrador</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Após esta etapa, o cadastro público será bloqueado automaticamente.</p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit(handleBootstrap)}>
              <Input label="Nome" placeholder="Nome do administrador" error={errors.name?.message} {...register("name")} />
              <Input label="E-mail" type="email" placeholder="admin@barbearia.com" error={errors.email?.message} {...register("email")} />
              <Input label="Senha" type="password" placeholder="Mínimo de 8 caracteres" error={errors.password?.message} {...register("password")} />
              <Input label="Confirmar senha" type="password" placeholder="Repita a senha" error={errors.confirmPassword?.message} {...register("confirmPassword")} />
              <Button type="submit" className="w-full rounded-2xl py-3 text-base" isLoading={isSubmitting}>Criar administrador</Button>
            </form>
          </div>
        </div>
      </animated.section>
    </main>
  );
}
