import { useEffect } from "react";
import { ToastContainer } from "react-toastify";

import { AppRoutes } from "./routes/AppRoutes";
import { useAuthStore } from "./stores/authStore";
import { useThemeStore } from "./stores/themeStore";

export function App(): JSX.Element {
  const { initializeTheme, mode } = useThemeStore();
  const initializeAuth = useAuthStore((state) => state.initializeAuth);

  useEffect(() => {
    initializeTheme();
    initializeAuth();
  }, [initializeAuth, initializeTheme]);

  return (
    <>
      <AppRoutes />
      <ToastContainer position="top-right" autoClose={3000} theme={mode} />
    </>
  );
}
