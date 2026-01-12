"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type Theme = "light" | "dark";

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "light", // 기본값: Light Mode
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "light" ? "dark" : "light",
        })),
    }),
    {
      name: "suno-theme-storage",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);

// 클라이언트에서만 hydration 실행
if (typeof window !== "undefined") {
  useThemeStore.persist.rehydrate();
}


