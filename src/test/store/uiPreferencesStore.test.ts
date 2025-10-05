import { beforeEach, describe, expect, it, vi } from "vitest";

import { type ThemeMode, useUiPreferencesStore } from "@/store";

describe("useUiPreferencesStore", () => {
  beforeEach(() => {
    useUiPreferencesStore.setState({ themeMode: "light" });
  });

  it("toggles between light and dark theme modes", () => {
    const { toggleTheme } = useUiPreferencesStore.getState();

    toggleTheme();
    expect(useUiPreferencesStore.getState().themeMode).toBe<ThemeMode>("dark");

    toggleTheme();
    expect(useUiPreferencesStore.getState().themeMode).toBe<ThemeMode>("light");
  });

  it("sets theme mode when value differs and skips update when unchanged", () => {
    const listener = vi.fn<(mode: ThemeMode) => void>();
    const unsubscribe = useUiPreferencesStore.subscribe((state) => {
      listener(state.themeMode);
    });

    const { setTheme } = useUiPreferencesStore.getState();

    setTheme("dark");
    expect(useUiPreferencesStore.getState().themeMode).toBe<ThemeMode>("dark");
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenLastCalledWith("dark");

    setTheme("dark");
    expect(useUiPreferencesStore.getState().themeMode).toBe<ThemeMode>("dark");
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
  });
});
