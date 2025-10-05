/**
 * Shared component style overrides keyed by the current color mode.
 */
import type { Components, Palette, Theme } from "@mui/material/styles";

import type { ThemeMode } from "@/store";

const elevatedBackground = {
  light: "rgba(13, 16, 23, 0.06)",
  dark: "rgba(247, 249, 254, 0.08)",
} as const;

/**
 * Build MUI component overrides using palette-aware tokens.
 *
 * @param mode - Active theme mode.
 * @param palette - Palette derived from the active theme instance.
 * @returns Component override map consumed by `createTheme`.
 */
export function getComponentOverrides(
  mode: ThemeMode,
  palette: Palette,
): Components<Omit<Theme, "components">> {
  return {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: palette.background?.default,
          color: palette.text?.primary,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: palette.background?.paper,
          boxShadow: `inset 0 1px 0 ${elevatedBackground[mode]}`,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 600,
          textTransform: "none",
        },
        containedPrimary: {
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
            backgroundColor: palette.primary?.dark,
          },
          "&:active": {
            boxShadow: "none",
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        colorPrimary: {
          backgroundColor: palette.background?.paper,
          color: palette.text?.primary,
          boxShadow: `0 1px 0 ${elevatedBackground[mode]}`,
        },
      },
    },
  } satisfies Components<Omit<Theme, "components">>;
}
