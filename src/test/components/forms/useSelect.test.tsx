/**
 * Tests for useSelect hook.
 */

import { act, renderHook } from "@testing-library/react";
import type React from "react";
import { describe, expect, it, vi } from "vitest";

import { useSelect } from "@/components/forms/Select/useSelect";

describe("useSelect", () => {
  describe("Controlled Mode", () => {
    it("uses controlled value", () => {
      const { result } = renderHook(() => useSelect({ value: "option1" }));
      expect(result.current.internalValue).toBe("option1");
    });

    it("updates when controlled value changes", () => {
      const { result, rerender } = renderHook(
        ({ value }) => useSelect({ value }),
        {
          initialProps: { value: "option1" },
        },
      );

      expect(result.current.internalValue).toBe("option1");

      rerender({ value: "option2" });
      expect(result.current.internalValue).toBe("option2");
    });

    it("calls onChange in controlled mode", () => {
      const onChange = vi.fn();
      const { result } = renderHook(() =>
        useSelect({ value: "option1", onChange }),
      );

      const mockEvent = {
        target: { value: "option2" },
      } as React.ChangeEvent<{ value: unknown }>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(onChange).toHaveBeenCalledWith(mockEvent);
    });
  });

  describe("Uncontrolled Mode", () => {
    it("uses defaultValue", () => {
      const { result } = renderHook(() =>
        useSelect({ defaultValue: "option2" }),
      );
      expect(result.current.internalValue).toBe("option2");
    });

    it("uses empty string when no defaultValue", () => {
      const { result } = renderHook(() => useSelect({}));
      expect(result.current.internalValue).toBe("");
    });

    it("updates internal value in uncontrolled mode", () => {
      const { result } = renderHook(() => useSelect({}));

      const mockEvent = {
        target: { value: "option1" },
      } as React.ChangeEvent<{ value: unknown }>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(result.current.internalValue).toBe("option1");
    });
  });

  describe("Error State", () => {
    it("has error when error prop is provided", () => {
      const { result } = renderHook(() =>
        useSelect({ error: "Error message" }),
      );
      expect(result.current.hasError).toBe(true);
    });

    it("does not have error when error prop is not provided", () => {
      const { result } = renderHook(() => useSelect({}));
      expect(result.current.hasError).toBe(false);
    });
  });

  describe("Interactive State", () => {
    it("is interactive by default", () => {
      const { result } = renderHook(() => useSelect({}));
      expect(result.current.isInteractive).toBe(true);
    });

    it("is not interactive when disabled", () => {
      const { result } = renderHook(() => useSelect({ disabled: true }));
      expect(result.current.isInteractive).toBe(false);
    });
  });

  describe("Numeric Values", () => {
    it("handles numeric values", () => {
      const { result } = renderHook(() => useSelect({ value: 1 }));
      expect(result.current.internalValue).toBe(1);
    });

    it("updates with numeric values", () => {
      const { result } = renderHook(() => useSelect({}));

      const mockEvent = {
        target: { value: 42 },
      } as React.ChangeEvent<{ value: unknown }>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(result.current.internalValue).toBe(42);
    });
  });

  describe("Callback Stability", () => {
    it("maintains stable handleChange reference", () => {
      const { result, rerender } = renderHook(() => useSelect({}));

      const firstHandle = result.current.handleChange;
      rerender();
      const secondHandle = result.current.handleChange;

      expect(firstHandle).toBe(secondHandle);
    });
  });

  describe("Edge Cases", () => {
    it("does not call onChange when not interactive", () => {
      const onChange = vi.fn();
      const { result } = renderHook(() =>
        useSelect({ disabled: true, onChange }),
      );

      const mockEvent = {
        target: { value: "option1" },
      } as React.ChangeEvent<{ value: unknown }>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(onChange).not.toHaveBeenCalled();
    });
  });
});
