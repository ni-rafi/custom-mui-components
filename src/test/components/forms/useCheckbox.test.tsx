/**
 * Tests for useCheckbox hook.
 */

import { act, renderHook } from "@testing-library/react";
import type React from "react";
import { describe, expect, it, vi } from "vitest";

import { useCheckbox } from "@/components/forms/Checkbox/useCheckbox";

describe("useCheckbox", () => {
  describe("Controlled Mode", () => {
    it("uses controlled checked state", () => {
      const { result } = renderHook(() => useCheckbox({ checked: true }));
      expect(result.current.internalChecked).toBe(true);
    });

    it("updates when controlled checked changes", () => {
      const { result, rerender } = renderHook(
        ({ checked }) => useCheckbox({ checked }),
        {
          initialProps: { checked: false },
        },
      );

      expect(result.current.internalChecked).toBe(false);

      rerender({ checked: true });
      expect(result.current.internalChecked).toBe(true);
    });

    it("calls onChange in controlled mode", () => {
      const onChange = vi.fn();
      const { result } = renderHook(() =>
        useCheckbox({ checked: false, onChange }),
      );

      const mockEvent = {
        target: { checked: true },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(onChange).toHaveBeenCalledWith(mockEvent, true);
    });
  });

  describe("Uncontrolled Mode", () => {
    it("uses defaultChecked", () => {
      const { result } = renderHook(() =>
        useCheckbox({ defaultChecked: true }),
      );
      expect(result.current.internalChecked).toBe(true);
    });

    it("defaults to false when no defaultChecked", () => {
      const { result } = renderHook(() => useCheckbox({}));
      expect(result.current.internalChecked).toBe(false);
    });

    it("updates internal checked in uncontrolled mode", () => {
      const { result } = renderHook(() => useCheckbox({}));

      const mockEvent = {
        target: { checked: true },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(result.current.internalChecked).toBe(true);
    });

    it("toggles in uncontrolled mode", () => {
      const { result } = renderHook(() => useCheckbox({}));

      const checkEvent = {
        target: { checked: true },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(checkEvent);
      });
      expect(result.current.internalChecked).toBe(true);

      const uncheckEvent = {
        target: { checked: false },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(uncheckEvent);
      });
      expect(result.current.internalChecked).toBe(false);
    });
  });

  describe("Interactive State", () => {
    it("is interactive by default", () => {
      const { result } = renderHook(() => useCheckbox({}));
      expect(result.current.isInteractive).toBe(true);
    });

    it("is not interactive when disabled", () => {
      const { result } = renderHook(() => useCheckbox({ disabled: true }));
      expect(result.current.isInteractive).toBe(false);
    });
  });

  describe("onChange Callback", () => {
    it("calls onChange with checked value", () => {
      const onChange = vi.fn();
      const { result } = renderHook(() => useCheckbox({ onChange }));

      const mockEvent = {
        target: { checked: true },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(onChange).toHaveBeenCalledWith(mockEvent, true);
    });

    it("calls onChange with unchecked value", () => {
      const onChange = vi.fn();
      const { result } = renderHook(() =>
        useCheckbox({ defaultChecked: true, onChange }),
      );

      const mockEvent = {
        target: { checked: false },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(onChange).toHaveBeenCalledWith(mockEvent, false);
    });
  });

  describe("Callback Stability", () => {
    it("maintains stable handleChange reference", () => {
      const { result, rerender } = renderHook(() => useCheckbox({}));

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
        useCheckbox({ disabled: true, onChange }),
      );

      const mockEvent = {
        target: { checked: true },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(onChange).not.toHaveBeenCalled();
    });

    it("does not update internal state when disabled", () => {
      const { result } = renderHook(() => useCheckbox({ disabled: true }));

      const mockEvent = {
        target: { checked: true },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(result.current.internalChecked).toBe(false);
    });
  });
});
