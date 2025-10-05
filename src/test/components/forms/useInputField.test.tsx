/**
 * Tests for useInputField hook.
 */

import { act, renderHook } from "@testing-library/react";
import type React from "react";
import { describe, expect, it, vi } from "vitest";

import { useInputField } from "@/components/forms/InputField/useInputField";

describe("useInputField", () => {
  describe("Controlled Mode", () => {
    it("uses controlled value", () => {
      const { result } = renderHook(() =>
        useInputField({ value: "controlled" }),
      );
      expect(result.current.internalValue).toBe("controlled");
    });

    it("updates when controlled value changes", () => {
      const { result, rerender } = renderHook(
        ({ value }) => useInputField({ value }),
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
      const { result } = renderHook(() =>
        useInputField({ value: "", onChange }),
      );

      const mockEvent = {
        target: { value: "new value" },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(onChange).toHaveBeenCalledWith(mockEvent);
    });

    it("does not update internal state in controlled mode", () => {
      const { result } = renderHook(() =>
        useInputField({ value: "controlled" }),
      );

      const mockEvent = {
        target: { value: "new value" },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(result.current.internalValue).toBe("controlled");
    });
  });

  describe("Uncontrolled Mode", () => {
    it("uses defaultValue", () => {
      const { result } = renderHook(() =>
        useInputField({ defaultValue: "default" }),
      );
      expect(result.current.internalValue).toBe("default");
    });

    it("uses empty string when no defaultValue", () => {
      const { result } = renderHook(() => useInputField({}));
      expect(result.current.internalValue).toBe("");
    });

    it("updates internal value in uncontrolled mode", () => {
      const { result } = renderHook(() => useInputField({}));

      const mockEvent = {
        target: { value: "new value" },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(result.current.internalValue).toBe("new value");
    });

    it("calls onChange in uncontrolled mode", () => {
      const onChange = vi.fn();
      const { result } = renderHook(() => useInputField({ onChange }));

      const mockEvent = {
        target: { value: "new value" },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(onChange).toHaveBeenCalledWith(mockEvent);
    });
  });

  describe("Error State", () => {
    it("has error when error prop is provided", () => {
      const { result } = renderHook(() =>
        useInputField({ error: "Error message" }),
      );
      expect(result.current.hasError).toBe(true);
    });

    it("does not have error when error prop is not provided", () => {
      const { result } = renderHook(() => useInputField({}));
      expect(result.current.hasError).toBe(false);
    });

    it("does not have error when error is empty string", () => {
      const { result } = renderHook(() => useInputField({ error: "" }));
      expect(result.current.hasError).toBe(false);
    });

    it("updates error state when error prop changes", () => {
      const { result, rerender } = renderHook(
        ({ error }) => useInputField({ error }),
        {
          initialProps: { error: undefined as string | undefined },
        },
      );

      expect(result.current.hasError).toBe(false);

      rerender({ error: "Error" });
      expect(result.current.hasError).toBe(true);

      rerender({ error: undefined });
      expect(result.current.hasError).toBe(false);
    });
  });

  describe("Success State", () => {
    it("has success when success prop is true and no error", () => {
      const { result } = renderHook(() => useInputField({ success: true }));
      expect(result.current.hasSuccess).toBe(true);
    });

    it("does not have success when success prop is false", () => {
      const { result } = renderHook(() => useInputField({ success: false }));
      expect(result.current.hasSuccess).toBe(false);
    });

    it("does not have success when error is present", () => {
      const { result } = renderHook(() =>
        useInputField({ success: true, error: "Error" }),
      );
      expect(result.current.hasSuccess).toBe(false);
    });

    it("prioritizes error over success", () => {
      const { result } = renderHook(() =>
        useInputField({ success: true, error: "Error" }),
      );
      expect(result.current.hasError).toBe(true);
      expect(result.current.hasSuccess).toBe(false);
    });
  });

  describe("Interactive State", () => {
    it("is interactive by default", () => {
      const { result } = renderHook(() => useInputField({}));
      expect(result.current.isInteractive).toBe(true);
    });

    it("is not interactive when disabled", () => {
      const { result } = renderHook(() => useInputField({ disabled: true }));
      expect(result.current.isInteractive).toBe(false);
    });

    it("is not interactive when read-only", () => {
      const { result } = renderHook(() => useInputField({ readOnly: true }));
      expect(result.current.isInteractive).toBe(false);
    });

    it("is not interactive when both disabled and read-only", () => {
      const { result } = renderHook(() =>
        useInputField({ disabled: true, readOnly: true }),
      );
      expect(result.current.isInteractive).toBe(false);
    });

    it("does not call onChange when not interactive", () => {
      const onChange = vi.fn();
      const { result } = renderHook(() =>
        useInputField({ disabled: true, onChange }),
      );

      const mockEvent = {
        target: { value: "new value" },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("Focus State", () => {
    it("is not focused by default", () => {
      const { result } = renderHook(() => useInputField({}));
      expect(result.current.isFocused).toBe(false);
    });

    it("sets focused when handleFocus is called", () => {
      const { result } = renderHook(() => useInputField({}));

      act(() => {
        result.current.handleFocus();
      });

      expect(result.current.isFocused).toBe(true);
    });

    it("clears focused when handleBlur is called", () => {
      const { result } = renderHook(() => useInputField({}));

      act(() => {
        result.current.handleFocus();
      });
      expect(result.current.isFocused).toBe(true);

      act(() => {
        result.current.handleBlur();
      });
      expect(result.current.isFocused).toBe(false);
    });

    it("toggles focus state", () => {
      const { result } = renderHook(() => useInputField({}));

      act(() => {
        result.current.handleFocus();
      });
      expect(result.current.isFocused).toBe(true);

      act(() => {
        result.current.handleBlur();
      });
      expect(result.current.isFocused).toBe(false);

      act(() => {
        result.current.handleFocus();
      });
      expect(result.current.isFocused).toBe(true);
    });
  });

  describe("Callback Stability", () => {
    it("maintains stable handleChange reference", () => {
      const { result, rerender } = renderHook(() => useInputField({}));

      const firstHandle = result.current.handleChange;
      rerender();
      const secondHandle = result.current.handleChange;

      expect(firstHandle).toBe(secondHandle);
    });

    it("maintains stable handleFocus reference", () => {
      const { result, rerender } = renderHook(() => useInputField({}));

      const firstHandle = result.current.handleFocus;
      rerender();
      const secondHandle = result.current.handleFocus;

      expect(firstHandle).toBe(secondHandle);
    });

    it("maintains stable handleBlur reference", () => {
      const { result, rerender } = renderHook(() => useInputField({}));

      const firstHandle = result.current.handleBlur;
      rerender();
      const secondHandle = result.current.handleBlur;

      expect(firstHandle).toBe(secondHandle);
    });
  });

  describe("Edge Cases", () => {
    it("handles undefined value as empty string", () => {
      const { result } = renderHook(() => useInputField({ value: undefined }));
      expect(result.current.internalValue).toBe("");
    });

    it("handles null error as no error", () => {
      const { result } = renderHook(() =>
        useInputField({ error: null as unknown as string }),
      );
      expect(result.current.hasError).toBe(false);
    });

    it("handles multiple rapid changes", () => {
      const { result } = renderHook(() => useInputField({}));

      act(() => {
        result.current.handleChange({
          target: { value: "a" },
        } as React.ChangeEvent<HTMLInputElement>);
        result.current.handleChange({
          target: { value: "ab" },
        } as React.ChangeEvent<HTMLInputElement>);
        result.current.handleChange({
          target: { value: "abc" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      expect(result.current.internalValue).toBe("abc");
    });
  });
});
