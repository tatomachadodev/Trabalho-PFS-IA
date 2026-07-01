import { zodResolver } from "@hookform/resolvers/zod";
import { animated, useSpring } from "@react-spring/web";
import { isAxiosError } from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FiEye, FiEyeOff, FiLock, FiMoon, FiScissors, FiSun } from "react-icons/fi";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { z } from "zod";

import { LoadingState } from "../components/feedback/LoadingState";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useAuthStore } from "../stores/authStore";
import { useThemeStore } from "../stores/themeStore";

type LocationState = {
  from?: { pathname?: string };
};

const loginSchema = z.object({
  email: z.string().trim().min(1, "E-mail é obrigatório.").email("Informe um e-mail válido."),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres."),
  rememberMe: z.boolean().default(false),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function getErrorMessage(error: unknown): string {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? "Erro ao realizar login.";
  }

  return "Erro ao realizar login.";
}

export function LoginPage(): JSX.Element {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isInitializing = useAuthStore((state) => state.isInitializing);
  const bootstrapRequired = useAuthStore((state) => state.bootstrapRequired);
  const login = useAuthStore((state) => state.login);
  const { mode, toggleTheme } = useThemeStore();
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as LocationState | null;
  const redirectPath = locationState?.from?.pathname ?? "/";

  const panelSpring = useSpring({
    from: { opacity: 0, transform: "translateY(18px) scale(0.98)" },
    to: { opacity: 1, transform: "translateY(0px) scale(1)" },
    config: { tension: 220, friction: 24 },
  });

  const glowSpring = useSpring({
    from: { transform: "translate3d(-12px, 10px, 0) scale(0.98)" },
    to: { transform: "translate3d(12px, -10px, 0) scale(1.04)" },
    loop: { reverse: true },
    config: { duration: 4200 },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", rememberMe: true },
  });

  if (isInitializing || bootstrapRequired === null) {
    return <LoadingState message="Verificando configuração de acesso..." />;
  }

  if (bootstrapRequired) {
    return <Navigate to="/bootstrap" replace />;
  }

  if (isAuthenticated) {
    return <Navigate to={redirectPath} replace />;
  }

  async function handleLogin(values: LoginFormValues): Promise<void> {
    try {
      setIsSubmitting(true);
      await login({ email: values.email, password: values.password, rememberMe: values.rememberMe });
      toast.success("Login realizado com sucesso.");
      navigate(redirectPath, { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <animated.div style={glowSpring} className="pointer-events-none absolute -left-32 top-12 h-96 w-96 rounded-full bg-blue-500/30 blur-3xl dark:bg-blue-500/20" />
      <animated.div style={glowSpring} className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-cyan-400/25 blur-3xl dark:bg-fuchsia-500/15" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.16),transparent_35%),linear-gradient(135deg,rgba(15,23,42,0.04),transparent)] dark:bg-[radial-gradient(circle_at_top_right,rgba(96,165,250,0.2),transparent_36%),linear-gradient(135deg,rgba(15,23,42,0.2),transparent)]" />

      <button
        type="button"
        onClick={toggleTheme}
        className="absolute right-5 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:bg-white dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:bg-slate-900"
      >
        {mode === "dark" ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
        {mode === "dark" ? "Modo claro" : "Modo escuro"}
      </button>

      <div className="relative z-10 grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
        <section className="hidden min-h-screen flex-col justify-between border-r border-white/20 bg-slate-950 px-10 py-10 text-white shadow-2xl dark:border-slate-800 lg:flex">
          <div className="absolute left-12 top-28 h-24 w-24 rounded-3xl border border-white/15 bg-white/10 backdrop-blur" />
          <div className="absolute left-1/2 top-1/3 h-16 w-16 rounded-full border border-blue-200/30 bg-blue-300/20 blur-[1px]" />
          <div className="absolute bottom-24 left-24 h-36 w-36 rounded-full bg-cyan-400/10 blur-2xl" />

          <div className="relative">
            <div className="mb-16 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-xl shadow-blue-950/30">
                <FiScissors className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-200">Barbearia</p>
                <p className="text-xl font-bold">Sistema Interno</p>
              </div>
            </div>

            <animated.div style={panelSpring} className="max-w-xl">
              <p className="mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100 backdrop-blur">Gestão operacional premium</p>
              <h1 className="text-5xl font-bold leading-tight tracking-tight xl:text-6xl">Bem-vindo ao sistema de gerenciamento da barbearia.</h1>
              <p className="mt-6 text-lg leading-8 text-slate-300">Organize clientes, funcionários, agendamentos, estoque e relatórios em uma experiência interna rápida, clara e profissional.</p>
            </animated.div>
          </div>

          <div className="relative grid grid-cols-3 gap-3 text-sm text-slate-300">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur"><strong className="block text-2xl text-white">360°</strong>Operação centralizada</div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur"><strong className="block text-2xl text-white">PDF</strong>Relatórios prontos</div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur"><strong className="block text-2xl text-white">Live</strong>Controle de estoque</div>
          </div>
        </section>

        <section className="flex min-h-screen items-center justify-center px-4 py-24 sm:px-6 lg:px-12">
          <animated.div style={panelSpring} className="w-full max-w-md">
            <div className="mb-8 text-center lg:hidden">
              <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg dark:bg-blue-500">
                <FiScissors className="h-7 w-7" aria-hidden="true" />
              </span>
              <h1 className="text-3xl font-bold tracking-tight">Sistema Interno da Barbearia</h1>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Bem-vindo ao sistema de gerenciamento da barbearia.</p>
            </div>

            <div className="rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-2xl shadow-slate-200/70 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/75 dark:shadow-black/30 sm:p-8">
              <div className="mb-8">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20 dark:bg-blue-500">
                  <FiLock className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Entrar no sistema</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Use suas credenciais internas para acessar o painel de gestão.</p>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit(handleLogin)}>
                <Input label="E-mail" type="email" placeholder="usuario@barbearia.com" autoComplete="email" error={errors.email?.message} {...register("email")} />

                <div>
                  <div className="relative">
                    <Input
                      label="Senha"
                      type={showPassword ? "text" : "password"}
                      placeholder="Digite sua senha"
                      autoComplete="current-password"
                      error={errors.password?.message}
                      className="pr-12"
                      {...register("password")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-3 top-9 rounded-lg p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                      aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                    >
                      {showPassword ? <FiEyeOff className="h-5 w-5" /> : <FiEye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 text-sm">
                  <label className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-950" {...register("rememberMe")} />
                    Lembrar de mim
                  </label>
                  <button type="button" onClick={() => toast.info("Recuperação de senha será adicionada futuramente.")} className="font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                    Esqueci minha senha
                  </button>
                </div>

                <Button type="submit" className="w-full rounded-2xl py-3 text-base shadow-lg shadow-blue-600/20" isLoading={isSubmitting}>
                  Entrar
                </Button>
              </form>

              <p className="mt-8 text-center text-xs font-medium text-slate-500 dark:text-slate-400">Versão 1.0.0</p>
            </div>
          </animated.div>
        </section>
      </div>
    </main>
  );
}
