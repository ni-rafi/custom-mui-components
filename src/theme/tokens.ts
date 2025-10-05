/**
 * Theme design token helpers for light and dark color modes.
 */
import { createTheme, type ThemeOptions } from "@mui/material/styles";

import type { ThemeMode } from "@/store";

const lightPalette: ThemeOptions["palette"] = {
  mode: "light",
  primary: {
    main: "#3451B2",
    light: "#5F74C6",
    dark: "#23367D",
    contrastText: "#FFFFFF",
  },
  secondary: {
    main: "#FF6F3C",
    light: "#FF936F",
    dark: "#B34D2A",
    contrastText: "#0D1017",
  },
  background: {
    default: "#F6F8FC",
    paper: "#FFFFFF",
  },
  text: {
    primary: "#0D1017",
    secondary: "#384457",
  },
};

const darkPalette: ThemeOptions["palette"] = {
  mode: "dark",
  primary: {
    main: "#8EA2FF",
    light: "#B3C0FF",
    dark: "#5A72CC",
    contrastText: "#0D1017",
  },
  secondary: {
    main: "#FF9A6B",
    light: "#FFB894",
    dark: "#CC6E44",
    contrastText: "#0D1017",
  },
  background: {
    default: "#0D1017",
    paper: "#161B26",
  },
  text: {
    primary: "#F7F9FE",
    secondary: "#A8B3CF",
  },
};

const baseTypography: ThemeOptions["typography"] = {
  fontFamily: `'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif`,
  h1: { fontWeight: 600, fontSize: "2.5rem", lineHeight: 1.2 },
  h2: { fontWeight: 600, fontSize: "2rem", lineHeight: 1.3 },
  h3: { fontWeight: 600, fontSize: "1.75rem", lineHeight: 1.35 },
  h4: { fontWeight: 600, fontSize: "1.5rem", lineHeight: 1.4 },
  h5: { fontWeight: 600, fontSize: "1.25rem", lineHeight: 1.5 },
  h6: { fontWeight: 600, fontSize: "1.125rem", lineHeight: 1.55 },
  subtitle1: { fontWeight: 500, fontSize: "1rem", lineHeight: 1.55 },
  subtitle2: { fontWeight: 500, fontSize: "0.875rem", lineHeight: 1.55 },
  body1: { fontWeight: 400, fontSize: "1rem", lineHeight: 1.6 },
  body2: { fontWeight: 400, fontSize: "0.875rem", lineHeight: 1.55 },
  button: { fontWeight: 600, fontSize: "0.875rem", textTransform: "none" },
  caption: { fontWeight: 400, fontSize: "0.75rem", lineHeight: 1.4 },
  overline: {
    fontWeight: 500,
    fontSize: "0.75rem",
    textTransform: "uppercase",
  },
};

const shape: ThemeOptions["shape"] = {
  borderRadius: 12,
};

const defaultShadows = createTheme().shadows;

const shadows = [...defaultShadows] as typeof defaultShadows;

shadows[0] = "none";
shadows[1] = "0px 1px 2px rgba(13, 16, 23, 0.08)";
shadows[2] = "0px 2px 4px rgba(13, 16, 23, 0.08)";
shadows[3] = "0px 3px 6px rgba(13, 16, 23, 0.12)";
shadows[4] = "0px 6px 12px rgba(13, 16, 23, 0.12)";
shadows[5] = "0px 8px 20px rgba(13, 16, 23, 0.16)";
shadows[6] = "0px 12px 24px rgba(13, 16, 23, 0.18)";

/**
 * Compute the base design tokens used when constructing the application theme.
 *
 * @param mode - Current color mode selected by the user.
 * @returns Theme options that can be passed to `createTheme`.
 */
export function getDesignTokens(mode: ThemeMode): ThemeOptions {
  return {
    palette: mode === "dark" ? darkPalette : lightPalette,
    typography: baseTypography,
    shape,
    shadows,
  } satisfies ThemeOptions;
}
