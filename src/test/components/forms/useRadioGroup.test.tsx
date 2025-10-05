/**
 * Tests for useRadioGroup hook.
 */

import { act, renderHook } from "@testing-library/react";
import type React from "react";
import { describe, expect, it, vi } from "vitest";

import { useRadioGroup } from "@/components/forms/RadioGroup/useRadioGroup";

describe("useRadioGroup", () => {
  describe("Controlled Mode", () => {
    it("uses controlled value", () => {
      const { result } = renderHook(() => useRadioGroup({ value: "option1" }));
      expect(result.current.internalValue).toBe("option1");
    });

    it("updates when controlled value changes", () => {
      const { result, rerender } = renderHook(
        ({ value }) => useRadioGroup({ value }),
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
        useRadioGroup({ value: "option1", onChange }),
      );

      const mockEvent = {
        target: { value: "option2" },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(onChange).toHaveBeenCalledWith(mockEvent, "option2");
    });
  });

  describe("Uncontrolled Mode", () => {
    it("uses defaultValue", () => {
      const { result } = renderHook(() =>
        useRadioGroup({ defaultValue: "option2" }),
      );
      expect(result.current.internalValue).toBe("option2");
    });

    it("uses empty string when no defaultValue", () => {
      const { result } = renderHook(() => useRadioGroup({}));
      expect(result.current.internalValue).toBe("");
    });

    it("updates internal value in uncontrolled mode", () => {
      const { result } = renderHook(() => useRadioGroup({}));

      const mockEvent = {
        target: { value: "option1" },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(result.current.internalValue).toBe("option1");
    });

    it("switches selection in uncontrolled mode", () => {
      const { result } = renderHook(() => useRadioGroup({}));

      const event1 = {
        target: { value: "option1" },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(event1);
      });
      expect(result.current.internalValue).toBe("option1");

      const event2 = {
        target: { value: "option2" },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(event2);
      });
      expect(result.current.internalValue).toBe("option2");
    });
  });

  describe("Interactive State", () => {
    it("is interactive by default", () => {
      const { result } = renderHook(() => useRadioGroup({}));
      expect(result.current.isInteractive).toBe(true);
    });

    it("is not interactive when disabled", () => {
      const { result } = renderHook(() => useRadioGroup({ disabled: true }));
      expect(result.current.isInteractive).toBe(false);
    });
  });

  describe("onChange Callback", () => {
    it("calls onChange with selected value", () => {
      const onChange = vi.fn();
      const { result } = renderHook(() => useRadioGroup({ onChange }));

      const mockEvent = {
        target: { value: "option1" },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(onChange).toHaveBeenCalledWith(mockEvent, "option1");
    });
  });

  describe("Callback Stability", () => {
    it("maintains stable handleChange reference", () => {
      const { result, rerender } = renderHook(() => useRadioGroup({}));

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
        useRadioGroup({ disabled: true, onChange }),
      );

      const mockEvent = {
        target: { value: "option1" },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(onChange).not.toHaveBeenCalled();
    });

    it("does not update internal state when disabled", () => {
      const { result } = renderHook(() => useRadioGroup({ disabled: true }));

      const mockEvent = {
        target: { value: "option1" },
      } as React.ChangeEvent<HTMLInputElement>;

      act(() => {
        result.current.handleChange(mockEvent);
      });

      expect(result.current.internalValue).toBe("");
    });
  });
});
