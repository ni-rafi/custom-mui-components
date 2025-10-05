import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/**
 * Supported theme modes within the application UI.
 */
export type ThemeMode = "light" | "dark";

export interface UiPreferencesState {
  readonly themeMode: ThemeMode;
  readonly toggleTheme: () => void;
  readonly setTheme: (mode: ThemeMode) => void;
}

/**
 * UI preferences store that manages the active theme mode.
 */
export const useUiPreferencesStore = create<UiPreferencesState>()(
  persist(
    (set, get) => ({
      themeMode: "light",
      toggleTheme: () =>
        set({ themeMode: get().themeMode === "light" ? "dark" : "light" }),
      setTheme: (mode) => {
        if (get().themeMode === mode) {
          return;
        }
        set({ themeMode: mode });
      },
    }),
    {
      name: "ui-preferences",
      storage:
        typeof window === "undefined"
          ? undefined
          : createJSONStorage(() => window.localStorage),
    },
  ),
);
