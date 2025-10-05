/**
 * Hooks that expose theming utilities across the application.
 */
import { useTheme } from "@mui/material/styles";
import { useMemo } from "react";

import type { ThemeMode } from "@/store";
import { useUiPreferencesStore } from "@/store";

export type SurfaceColorLevel = "base" | "raised" | "overlay";

export const surfaceColorTokens: Record<
  ThemeMode,
  Record<SurfaceColorLevel, string>
> = {
  light: {
    base: "#FFFFFF",
    raised: "#F2F5FF",
    overlay: "#E5EBFF",
  },
  dark: {
    base: "#161B26",
    raised: "#1E2533",
    overlay: "#252E40",
  },
} as const;

/**
 * Expose the active theme mode along with helpers to update the preference store.
 *
 * @returns Theme mode information and actions.
 */
export function useThemeMode(): {
  mode: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
} {
  const mode = useUiPreferencesStore((state) => state.themeMode);
  const setTheme = useUiPreferencesStore((state) => state.setTheme);
  const toggleTheme = useUiPreferencesStore((state) => state.toggleTheme);

  return useMemo(
    () => ({ mode, setTheme, toggleTheme }),
    [mode, setTheme, toggleTheme],
  );
}

/**
 * Determine the appropriate surface color for a given elevation level.
 *
 * @param level - Desired surface elevation level.
 * @returns Hex color string representing the surface tone.
 */
export function useSurfaceColor(level: SurfaceColorLevel = "base"): string {
  const theme = useTheme();
  const paletteMode = theme.palette.mode;
  const tokens = surfaceColorTokens[paletteMode];

  return tokens?.[level] ?? theme.palette.background.paper;
}
