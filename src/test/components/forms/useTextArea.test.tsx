/**
 * Tests for useTextArea hook.
 */

import { act, renderHook } from "@testing-library/react";
import type React from "react";
import { describe, expect, it, vi } from "vitest";

import { useTextArea } from "@/components/forms/TextArea/useTextArea";

describe("useTextArea", () => {
  describe("Controlled Mode", () => {
    it("uses controlled value", () => {
      const { result } = renderHook(() =>
        useTextArea({ value: "controlled text" }),
      );
      expect(result.current.internalValue).toBe("controlled text");
    });

    it("updates when controlled value changes", () => {
      const { result, rerender } = renderHook(
        ({ value }) => useTextArea({ value }),
        {
          initialProps: { value: "initial" },
        },
      );

      expect(result.current.internalValue).toBe("initial");

      rerender({ value: "updated" });
      expect(result.current.internalValue).toBe("updated");
    });

    it("calls onChange in controlled mode", () => {
      const onChange = vi.fn();
      const { result } = renderHook(() => useTextArea({ value: "", onChange }));

      const mockEvent = {
        target: { value: "new value" },
      } as React.ChangeEvent<HTMLTextAreaElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(onChange).toHaveBeenCalledWith(mockEvent);
    });
  });

  describe("Uncontrolled Mode", () => {
    it("uses defaultValue", () => {
      const { result } = renderHook(() =>
        useTextArea({ defaultValue: "default text" }),
      );
      expect(result.current.internalValue).toBe("default text");
    });

    it("uses empty string when no defaultValue", () => {
      const { result } = renderHook(() => useTextArea({}));
      expect(result.current.internalValue).toBe("");
    });

    it("updates internal value in uncontrolled mode", () => {
      const { result } = renderHook(() => useTextArea({}));

      const mockEvent = {
        target: { value: "new text" },
      } as React.ChangeEvent<HTMLTextAreaElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(result.current.internalValue).toBe("new text");
    });
  });

  describe("Error State", () => {
    it("has error when error prop is provided", () => {
      const { result } = renderHook(() =>
        useTextArea({ error: "Error message" }),
      );
      expect(result.current.hasError).toBe(true);
    });

    it("does not have error when error prop is not provided", () => {
      const { result } = renderHook(() => useTextArea({}));
      expect(result.current.hasError).toBe(false);
    });
  });

  describe("Interactive State", () => {
    it("is interactive by default", () => {
      const { result } = renderHook(() => useTextArea({}));
      expect(result.current.isInteractive).toBe(true);
    });

    it("is not interactive when disabled", () => {
      const { result } = renderHook(() => useTextArea({ disabled: true }));
      expect(result.current.isInteractive).toBe(false);
    });

    it("is not interactive when read-only", () => {
      const { result } = renderHook(() => useTextArea({ readOnly: true }));
      expect(result.current.isInteractive).toBe(false);
    });
  });

  describe("Character Count", () => {
    it("calculates character count correctly", () => {
      const { result } = renderHook(() => useTextArea({ value: "hello" }));
      expect(result.current.charCount).toBe(5);
    });

    it("updates character count when value changes", () => {
      const { result, rerender } = renderHook(
        ({ value }) => useTextArea({ value }),
        {
          initialProps: { value: "hello" },
        },
      );

      expect(result.current.charCount).toBe(5);

      rerender({ value: "hello world" });
      expect(result.current.charCount).toBe(11);
    });
  });

  describe("Max Length Enforcement", () => {
    it("enforces maxLength", () => {
      const { result } = renderHook(() => useTextArea({ maxLength: 5 }));

      const mockEvent = {
        target: { value: "123456" },
      } as React.ChangeEvent<HTMLTextAreaElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      // Should not update because it exceeds maxLength
      expect(result.current.internalValue).toBe("");
    });

    it("allows value within maxLength", () => {
      const { result } = renderHook(() => useTextArea({ maxLength: 10 }));

      const mockEvent = {
        target: { value: "12345" },
      } as React.ChangeEvent<HTMLTextAreaElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(result.current.internalValue).toBe("12345");
    });
  });

  describe("Callback Stability", () => {
    it("maintains stable handleChange reference", () => {
      const { result, rerender } = renderHook(() => useTextArea({}));

      const firstHandle = result.current.handleChange;
      rerender();
      const secondHandle = result.current.handleChange;

      expect(firstHandle).toBe(secondHandle);
    });
  });
});
