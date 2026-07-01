import { create } from "zustand";

import * as authService from "../features/auth/services/authService";
import type { AuthUser, LoginInput } from "../features/auth/types/auth";

type LoginCredentials = LoginInput & {
  rememberMe: boolean;
};

type AuthState = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  bootstrapRequired: boolean | null;
  initializeAuth: () => Promise<void>;
  refreshBootstrapStatus: () => Promise<boolean>;
  login: (input: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
};

const tokenStorageKey = "barbershop-token";

function getStoredToken(): string | null {
  return localStorage.getItem(tokenStorageKey) ?? sessionStorage.getItem(tokenStorageKey);
}

function clearStoredToken(): void {
  localStorage.removeItem(tokenStorageKey);
  sessionStorage.removeItem(tokenStorageKey);
}

function storeToken(token: string, rememberMe: boolean): void {
  clearStoredToken();
  const storage = rememberMe ? localStorage : sessionStorage;
  storage.setItem(tokenStorageKey, token);
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isInitializing: true,
  bootstrapRequired: null,
  initializeAuth: async () => {
    try {
      const status = await authService.getBootstrapStatus();
      const token = getStoredToken();

      if (!token) {
        set({ user: null, isAuthenticated: false, bootstrapRequired: status.bootstrapRequired, isInitializing: false });
        return;
      }

      const { user } = await authService.me();
      set({ user, isAuthenticated: true, bootstrapRequired: status.bootstrapRequired, isInitializing: false });
    } catch {
      clearStoredToken();
      set({ user: null, isAuthenticated: false, bootstrapRequired: false, isInitializing: false });
    }
  },
  refreshBootstrapStatus: async () => {
    const status = await authService.getBootstrapStatus();
    set({ bootstrapRequired: status.bootstrapRequired });
    return status.bootstrapRequired;
  },
  login: async ({ rememberMe, ...credentials }) => {
    const { token, user } = await authService.login(credentials);
    storeToken(token, rememberMe);
    set({ user, isAuthenticated: true });
  },
  logout: async () => {
    try {
      await authService.logout();
    } finally {
      clearStoredToken();
    }
    set({ user: null, isAuthenticated: false });
  },
}));
