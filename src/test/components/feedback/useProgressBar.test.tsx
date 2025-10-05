/**
 * Tests for useProgressBar hook.
 */

import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useProgressBar } from "@/components/feedback/ProgressBar/useProgressBar";

describe("useProgressBar", () => {
  describe("Value normalization", () => {
    it("normalizes value within 0-100 range", () => {
      const { result } = renderHook(() => useProgressBar({ value: 50 }));
      expect(result.current.normalizedValue).toBe(50);
    });

    it("clamps negative values to 0", () => {
      const { result } = renderHook(() => useProgressBar({ value: -10 }));
      expect(result.current.normalizedValue).toBe(0);
    });

    it("clamps values above 100 to 100", () => {
      const { result } = renderHook(() => useProgressBar({ value: 150 }));
      expect(result.current.normalizedValue).toBe(100);
    });

    it("handles zero value", () => {
      const { result } = renderHook(() => useProgressBar({ value: 0 }));
      expect(result.current.normalizedValue).toBe(0);
    });

    it("handles 100 value", () => {
      const { result } = renderHook(() => useProgressBar({ value: 100 }));
      expect(result.current.normalizedValue).toBe(100);
    });

    it("returns 0 when indeterminate", () => {
      const { result } = renderHook(() =>
        useProgressBar({ value: 50, indeterminate: true }),
      );
      expect(result.current.normalizedValue).toBe(0);
    });
  });

  describe("Buffer normalization", () => {
    it("normalizes buffer within 0-100 range", () => {
      const { result } = renderHook(() => useProgressBar({ buffer: 75 }));
      expect(result.current.normalizedBuffer).toBe(75);
    });

    it("clamps negative buffer to 0", () => {
      const { result } = renderHook(() => useProgressBar({ buffer: -20 }));
      expect(result.current.normalizedBuffer).toBe(0);
    });

    it("clamps buffer above 100 to 100", () => {
      const { result } = renderHook(() => useProgressBar({ buffer: 120 }));
      expect(result.current.normalizedBuffer).toBe(100);
    });

    it("returns 0 when buffer is undefined", () => {
      const { result } = renderHook(() => useProgressBar({}));
      expect(result.current.normalizedBuffer).toBe(0);
    });
  });

  describe("Display label", () => {
    it("returns null when showLabel is false and no label provided", () => {
      const { result } = renderHook(() => useProgressBar({ value: 50 }));
      expect(result.current.displayLabel).toBeNull();
    });

    it("returns percentage when showLabel is true", () => {
      const { result } = renderHook(() =>
        useProgressBar({ value: 50, showLabel: true }),
      );
      expect(result.current.displayLabel).toBe("50%");
    });

    it("returns custom label when provided", () => {
      const { result } = renderHook(() =>
        useProgressBar({ value: 50, label: "Uploading..." }),
      );
      expect(result.current.displayLabel).toBe("Uploading...");
    });

    it("returns Loading... when indeterminate with showLabel", () => {
      const { result } = renderHook(() =>
        useProgressBar({ value: 50, indeterminate: true, showLabel: true }),
      );
      expect(result.current.displayLabel).toBe("Loading...");
    });

    it("prioritizes custom label over showLabel", () => {
      const { result } = renderHook(() =>
        useProgressBar({ value: 50, showLabel: true, label: "Custom" }),
      );
      expect(result.current.displayLabel).toBe("Custom");
    });

    it("rounds decimal percentages", () => {
      const { result } = renderHook(() =>
        useProgressBar({ value: 33.7, showLabel: true }),
      );
      expect(result.current.displayLabel).toBe("34%");
    });
  });

  describe("Indeterminate state", () => {
    it("returns false by default", () => {
      const { result } = renderHook(() => useProgressBar({}));
      expect(result.current.isIndeterminate).toBe(false);
    });

    it("returns true when indeterminate is true", () => {
      const { result } = renderHook(() =>
        useProgressBar({ indeterminate: true }),
      );
      expect(result.current.isIndeterminate).toBe(true);
    });
  });

  describe("Memoization", () => {
    it("memoizes values correctly", () => {
      const { result, rerender } = renderHook(
        ({ value, buffer }) => useProgressBar({ value, buffer }),
        {
          initialProps: { value: 50, buffer: 75 },
        },
      );

      const firstResult = result.current;

      rerender({ value: 50, buffer: 75 });

      expect(result.current.normalizedValue).toBe(firstResult.normalizedValue);
      expect(result.current.normalizedBuffer).toBe(
        firstResult.normalizedBuffer,
      );
    });

    it("updates when value changes", () => {
      const { result, rerender } = renderHook(
        ({ value }: { value: number }) => useProgressBar({ value }),
        {
          initialProps: { value: 50 },
        },
      );

      expect(result.current.normalizedValue).toBe(50);

      rerender({ value: 75 });

      expect(result.current.normalizedValue).toBe(75);
    });

    it("updates when indeterminate changes", () => {
      const { result, rerender } = renderHook(
        ({ indeterminate }: { indeterminate: boolean }) =>
          useProgressBar({ value: 50, indeterminate }),
        {
          initialProps: { indeterminate: false },
        },
      );

      expect(result.current.normalizedValue).toBe(50);

      rerender({ indeterminate: true });

      expect(result.current.normalizedValue).toBe(0);
      expect(result.current.isIndeterminate).toBe(true);
    });
  });
});
