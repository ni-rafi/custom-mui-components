/**
 * Toggle control that switches between light and dark theme modes.
 *
 * @returns MUI switch control bound to the UI preference store.
 */
import { FormControlLabel, Switch } from "@mui/material";
import type { JSX } from "react";

import { useThemeMode } from "@/theme";

export function ThemeModeToggle(): JSX.Element {
  const { mode, setTheme } = useThemeMode();

  const isDark = mode === "dark";

  return (
    <FormControlLabel
      control={
        <Switch
          checked={isDark}
          onChange={(_, checked) => setTheme(checked ? "dark" : "light")}
          inputProps={{ "aria-label": "Toggle dark theme" }}
        />
      }
      label={isDark ? "Dark mode" : "Light mode"}
    />
  );
}
