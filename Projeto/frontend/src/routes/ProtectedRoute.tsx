import { Navigate, Outlet, useLocation } from "react-router-dom";

import { LoadingState } from "../components/feedback/LoadingState";
import { useAuthStore } from "../stores/authStore";

export function ProtectedRoute(): JSX.Element {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isInitializing = useAuthStore((state) => state.isInitializing);
  const bootstrapRequired = useAuthStore((state) => state.bootstrapRequired);
  const location = useLocation();

  if (isInitializing || bootstrapRequired === null) {
    return <LoadingState message="Verificando autenticação..." />;
  }

  if (bootstrapRequired) {
    return <Navigate to="/bootstrap" replace />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
