import { create } from "zustand";

export type ThemeMode = "light" | "dark";

type ThemeState = {
  mode: ThemeMode;
  initializeTheme: () => void;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
};

const themeStorageKey = "barbershop-theme";

function applyTheme(mode: ThemeMode): void {
  document.documentElement.classList.toggle("dark", mode === "dark");
}

function getStoredTheme(): ThemeMode {
  const storedTheme = localStorage.getItem(themeStorageKey);

  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: "light",
  initializeTheme: () => {
    const mode = getStoredTheme();
    applyTheme(mode);
    set({ mode });
  },
  toggleTheme: () => {
    const mode = get().mode === "dark" ? "light" : "dark";
    localStorage.setItem(themeStorageKey, mode);
    applyTheme(mode);
    set({ mode });
  },
  setTheme: (mode) => {
    localStorage.setItem(themeStorageKey, mode);
    applyTheme(mode);
    set({ mode });
  },
}));
