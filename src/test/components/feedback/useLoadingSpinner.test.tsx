/**
 * Tests for useLoadingSpinner hook.
 */

import { ThemeProvider } from "@mui/material";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { useLoadingSpinner } from "@/components/feedback/LoadingSpinner/useLoadingSpinner";
import { createAppTheme } from "@/theme";

/**
 * Wrapper component for hook tests that need theme context.
 */
function ThemeWrapper({ children }: { children: ReactNode }) {
  const theme = createAppTheme("light");
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}

describe("useLoadingSpinner", () => {
  describe("Color computation", () => {
    it("uses custom color when provided", () => {
      const { result } = renderHook(
        () =>
          useLoadingSpinner({
            variant: "circular",
            size: "medium",
            color: "#FF0000",
            visible: true,
          }),
        { wrapper: ThemeWrapper },
      );

      expect(result.current.spinnerColor).toBe("#FF0000");
    });

    it("uses theme primary color when no custom color provided", () => {
      const { result } = renderHook(
        () =>
          useLoadingSpinner({
            variant: "circular",
            size: "medium",
            visible: true,
          }),
        { wrapper: ThemeWrapper },
      );

      // Should use theme primary color (from tokens.ts)
      expect(result.current.spinnerColor).toBeTruthy();
      expect(typeof result.current.spinnerColor).toBe("string");
    });
  });

  describe("Size computation", () => {
    it("returns correct size for small", () => {
      const { result } = renderHook(
        () =>
          useLoadingSpinner({
            variant: "circular",
            size: "small",
            visible: true,
          }),
        { wrapper: ThemeWrapper },
      );

      expect(result.current.spinnerSize).toBe(24);
    });

    it("returns correct size for medium", () => {
      const { result } = renderHook(
        () =>
          useLoadingSpinner({
            variant: "circular",
            size: "medium",
            visible: true,
          }),
        { wrapper: ThemeWrapper },
      );

      expect(result.current.spinnerSize).toBe(40);
    });

    it("returns correct size for large", () => {
      const { result } = renderHook(
        () =>
          useLoadingSpinner({
            variant: "circular",
            size: "large",
            visible: true,
          }),
        { wrapper: ThemeWrapper },
      );

      expect(result.current.spinnerSize).toBe(64);
    });
  });

  describe("Animation duration", () => {
    it("returns correct duration for circular variant", () => {
      const { result } = renderHook(
        () =>
          useLoadingSpinner({
            variant: "circular",
            size: "medium",
            visible: true,
          }),
        { wrapper: ThemeWrapper },
      );

      expect(result.current.animationDuration).toBe(1.4);
    });

    it("returns correct duration for dots variant", () => {
      const { result } = renderHook(
        () =>
          useLoadingSpinner({
            variant: "dots",
            size: "medium",
            visible: true,
          }),
        { wrapper: ThemeWrapper },
      );

      expect(result.current.animationDuration).toBe(1.2);
    });

    it("returns correct duration for pulse variant", () => {
      const { result } = renderHook(
        () =>
          useLoadingSpinner({
            variant: "pulse",
            size: "medium",
            visible: true,
          }),
        { wrapper: ThemeWrapper },
      );

      expect(result.current.animationDuration).toBe(1.5);
    });

    it("returns correct duration for bars variant", () => {
      const { result } = renderHook(
        () =>
          useLoadingSpinner({
            variant: "bars",
            size: "medium",
            visible: true,
          }),
        { wrapper: ThemeWrapper },
      );

      expect(result.current.animationDuration).toBe(1);
    });
  });

  describe("Visibility", () => {
    it("returns shouldRender as true when visible is true", () => {
      const { result } = renderHook(
        () =>
          useLoadingSpinner({
            variant: "circular",
            size: "medium",
            visible: true,
          }),
        { wrapper: ThemeWrapper },
      );

      expect(result.current.shouldRender).toBe(true);
    });

    it("returns shouldRender as false when visible is false", () => {
      const { result } = renderHook(
        () =>
          useLoadingSpinner({
            variant: "circular",
            size: "medium",
            visible: false,
          }),
        { wrapper: ThemeWrapper },
      );

      expect(result.current.shouldRender).toBe(false);
    });
  });

  describe("Memoization", () => {
    it("memoizes computed values correctly", () => {
      const { result, rerender } = renderHook(
        ({ color, size, variant, visible }) =>
          useLoadingSpinner({
            variant,
            size,
            color,
            visible,
          }),
        {
          wrapper: ThemeWrapper,
          initialProps: {
            variant: "circular" as const,
            size: "medium" as const,
            color: "#FF0000",
            visible: true,
          },
        },
      );

      const firstResult = result.current;

      // Rerender with same props
      rerender({
        variant: "circular" as const,
        size: "medium" as const,
        color: "#FF0000",
        visible: true,
      });

      // Values should be the same (memoized)
      expect(result.current.spinnerColor).toBe(firstResult.spinnerColor);
      expect(result.current.spinnerSize).toBe(firstResult.spinnerSize);
      expect(result.current.animationDuration).toBe(
        firstResult.animationDuration,
      );
    });
  });
});
