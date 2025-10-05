/**
 * Tests for useEmptyState hook.
 */

import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useEmptyState } from "@/components/feedback/EmptyState/useEmptyState";

describe("useEmptyState", () => {
  describe("Icon size", () => {
    it("returns correct size for small", () => {
      const { result } = renderHook(() =>
        useEmptyState({
          size: "small",
          hasIllustration: false,
          hasIcon: false,
          showDefaultIcon: true,
        }),
      );

      expect(result.current.iconSize).toBe(48);
    });

    it("returns correct size for medium", () => {
      const { result } = renderHook(() =>
        useEmptyState({
          size: "medium",
          hasIllustration: false,
          hasIcon: false,
          showDefaultIcon: true,
        }),
      );

      expect(result.current.iconSize).toBe(80);
    });

    it("returns correct size for large", () => {
      const { result } = renderHook(() =>
        useEmptyState({
          size: "large",
          hasIllustration: false,
          hasIcon: false,
          showDefaultIcon: true,
        }),
      );

      expect(result.current.iconSize).toBe(120);
    });
  });

  describe("Visual rendering", () => {
    it("shows visual when illustration is provided", () => {
      const { result } = renderHook(() =>
        useEmptyState({
          size: "medium",
          hasIllustration: true,
          hasIcon: false,
          showDefaultIcon: true,
        }),
      );

      expect(result.current.shouldShowVisual).toBe(true);
    });

    it("shows visual when icon is provided", () => {
      const { result } = renderHook(() =>
        useEmptyState({
          size: "medium",
          hasIllustration: false,
          hasIcon: true,
          showDefaultIcon: true,
        }),
      );

      expect(result.current.shouldShowVisual).toBe(true);
    });

    it("shows visual when showDefaultIcon is true", () => {
      const { result } = renderHook(() =>
        useEmptyState({
          size: "medium",
          hasIllustration: false,
          hasIcon: false,
          showDefaultIcon: true,
        }),
      );

      expect(result.current.shouldShowVisual).toBe(true);
    });

    it("hides visual when all flags are false", () => {
      const { result } = renderHook(() =>
        useEmptyState({
          size: "medium",
          hasIllustration: false,
          hasIcon: false,
          showDefaultIcon: false,
        }),
      );

      expect(result.current.shouldShowVisual).toBe(false);
    });
  });

  describe("Typography variants", () => {
    it("returns correct variants for small size", () => {
      const { result } = renderHook(() =>
        useEmptyState({
          size: "small",
          hasIllustration: false,
          hasIcon: false,
          showDefaultIcon: true,
        }),
      );

      expect(result.current.titleVariant).toBe("h6");
      expect(result.current.descriptionVariant).toBe("body2");
    });

    it("returns correct variants for medium size", () => {
      const { result } = renderHook(() =>
        useEmptyState({
          size: "medium",
          hasIllustration: false,
          hasIcon: false,
          showDefaultIcon: true,
        }),
      );

      expect(result.current.titleVariant).toBe("h5");
      expect(result.current.descriptionVariant).toBe("body1");
    });

    it("returns correct variants for large size", () => {
      const { result } = renderHook(() =>
        useEmptyState({
          size: "large",
          hasIllustration: false,
          hasIcon: false,
          showDefaultIcon: true,
        }),
      );

      expect(result.current.titleVariant).toBe("h4");
      expect(result.current.descriptionVariant).toBe("body1");
    });
  });

  describe("Spacing", () => {
    it("returns correct spacing for small", () => {
      const { result } = renderHook(() =>
        useEmptyState({
          size: "small",
          hasIllustration: false,
          hasIcon: false,
          showDefaultIcon: true,
        }),
      );

      expect(result.current.spacing).toBe(2);
    });

    it("returns correct spacing for medium", () => {
      const { result } = renderHook(() =>
        useEmptyState({
          size: "medium",
          hasIllustration: false,
          hasIcon: false,
          showDefaultIcon: true,
        }),
      );

      expect(result.current.spacing).toBe(3);
    });

    it("returns correct spacing for large", () => {
      const { result } = renderHook(() =>
        useEmptyState({
          size: "large",
          hasIllustration: false,
          hasIcon: false,
          showDefaultIcon: true,
        }),
      );

      expect(result.current.spacing).toBe(4);
    });
  });

  describe("Memoization", () => {
    it("memoizes values correctly", () => {
      const { result, rerender } = renderHook(
        ({ size, hasIllustration, hasIcon, showDefaultIcon }) =>
          useEmptyState({ size, hasIllustration, hasIcon, showDefaultIcon }),
        {
          initialProps: {
            size: "medium" as const,
            hasIllustration: false,
            hasIcon: false,
            showDefaultIcon: true,
          },
        },
      );

      const firstResult = result.current;

      rerender({
        size: "medium" as const,
        hasIllustration: false,
        hasIcon: false,
        showDefaultIcon: true,
      });

      expect(result.current.iconSize).toBe(firstResult.iconSize);
      expect(result.current.spacing).toBe(firstResult.spacing);
    });

    it("updates when size changes", () => {
      const { result, rerender } = renderHook(
        ({ size }: { size: "small" | "medium" | "large" }) =>
          useEmptyState({
            size,
            hasIllustration: false,
            hasIcon: false,
            showDefaultIcon: true,
          }),
        { initialProps: { size: "small" as const } },
      );

      expect(result.current.iconSize).toBe(48);

      rerender({ size: "large" as const });

      expect(result.current.iconSize).toBe(120);
    });
  });
});
