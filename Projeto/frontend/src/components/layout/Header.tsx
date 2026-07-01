import { FiLogOut, FiMoon, FiSun } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import { useAuthStore } from "../../stores/authStore";
import { useThemeStore } from "../../stores/themeStore";
import { Button } from "../ui/Button";

export function Header(): JSX.Element {
  const { mode, toggleTheme } = useThemeStore();
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  const isDarkMode = mode === "dark";

  function handleLogout(): void {
    void logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Sistema interno</p>
          <h1 className="text-xl font-semibold text-slate-950 dark:text-white">Gestão de Barbearia</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {user ? <span className="text-sm text-slate-500 dark:text-slate-400">{user.email}</span> : null}
          <Button type="button" variant="secondary" onClick={toggleTheme} aria-label="Alternar tema">
            {isDarkMode ? <FiSun className="h-4 w-4" aria-hidden="true" /> : <FiMoon className="h-4 w-4" aria-hidden="true" />}
            {isDarkMode ? "Modo claro" : "Modo escuro"}
          </Button>
          <Button type="button" variant="ghost" onClick={handleLogout} aria-label="Sair do sistema">
            <FiLogOut className="h-4 w-4" aria-hidden="true" />
            Sair
          </Button>
        </div>
      </div>
    </header>
  );
}
