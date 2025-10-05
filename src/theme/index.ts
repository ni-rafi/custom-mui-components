import {
  createTheme,
  responsiveFontSizes,
  type Theme,
} from "@mui/material/styles";

import type { ThemeMode } from "@/store";

import { getComponentOverrides } from "./components";
import { getDesignTokens } from "./tokens";

export { getComponentOverrides } from "./components";
export * from "./hooks";
export { getDesignTokens } from "./tokens";

/**
 * Create the application theme for the specified color mode.
 *
 * @param mode - Requested palette mode (light or dark).
 * @returns Fully constructed MUI theme instance.
 */
export function createAppTheme(mode: ThemeMode): Theme {
  let theme = createTheme(getDesignTokens(mode));

  theme = createTheme(theme, {
    components: getComponentOverrides(mode, theme.palette),
  });

  return responsiveFontSizes(theme);
}
