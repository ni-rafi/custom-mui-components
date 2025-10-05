/**
 * Tests for useTooltip hook.
 */

import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useTooltip } from "@/components/common/Tooltip/useTooltip";

describe("useTooltip", () => {
  describe("Uncontrolled Mode", () => {
    it("initializes with closed state", () => {
      const { result } = renderHook(() => useTooltip({}));
      expect(result.current.isOpen).toBe(false);
      expect(result.current.isControlled).toBe(false);
    });

    it("opens tooltip when handleOpen is called", () => {
      const { result } = renderHook(() => useTooltip({}));

      act(() => {
        result.current.handleOpen();
      });

      expect(result.current.isOpen).toBe(true);
    });

    it("closes tooltip when handleClose is called", () => {
      const { result } = renderHook(() => useTooltip({}));

      act(() => {
        result.current.handleOpen();
      });
      expect(result.current.isOpen).toBe(true);

      act(() => {
        result.current.handleClose();
      });
      expect(result.current.isOpen).toBe(false);
    });

    it("toggles state correctly", () => {
      const { result } = renderHook(() => useTooltip({}));

      // Open
      act(() => {
        result.current.handleOpen();
      });
      expect(result.current.isOpen).toBe(true);

      // Close
      act(() => {
        result.current.handleClose();
      });
      expect(result.current.isOpen).toBe(false);

      // Open again
      act(() => {
        result.current.handleOpen();
      });
      expect(result.current.isOpen).toBe(true);
    });
  });

  describe("Controlled Mode", () => {
    it("identifies controlled mode when open prop is provided", () => {
      const { result } = renderHook(() => useTooltip({ open: false }));
      expect(result.current.isControlled).toBe(true);
    });

    it("uses controlled open state", () => {
      const { result } = renderHook(() => useTooltip({ open: true }));
      expect(result.current.isOpen).toBe(true);
      expect(result.current.isControlled).toBe(true);
    });

    it("calls onOpenChange when opening in controlled mode", () => {
      const onOpenChange = vi.fn();
      const { result } = renderHook(() =>
        useTooltip({ open: false, onOpenChange }),
      );

      act(() => {
        result.current.handleOpen();
      });

      expect(onOpenChange).toHaveBeenCalledWith(true);
      expect(onOpenChange).toHaveBeenCalledTimes(1);
    });

    it("calls onOpenChange when closing in controlled mode", () => {
      const onOpenChange = vi.fn();
      const { result } = renderHook(() =>
        useTooltip({ open: true, onOpenChange }),
      );

      act(() => {
        result.current.handleClose();
      });

      expect(onOpenChange).toHaveBeenCalledWith(false);
      expect(onOpenChange).toHaveBeenCalledTimes(1);
    });

    it("updates when controlled open prop changes", () => {
      const { result, rerender } = renderHook(
        ({ open }) => useTooltip({ open }),
        {
          initialProps: { open: false },
        },
      );

      expect(result.current.isOpen).toBe(false);

      rerender({ open: true });
      expect(result.current.isOpen).toBe(true);

      rerender({ open: false });
      expect(result.current.isOpen).toBe(false);
    });

    it("does not update internal state in controlled mode", () => {
      const onOpenChange = vi.fn();
      const { result } = renderHook(() =>
        useTooltip({ open: false, onOpenChange }),
      );

      act(() => {
        result.current.handleOpen();
      });

      // State should still be false (controlled by prop)
      expect(result.current.isOpen).toBe(false);
      // But callback should have been called
      expect(onOpenChange).toHaveBeenCalledWith(true);
    });
  });

  describe("Disabled State", () => {
    it("does not open when disabled in uncontrolled mode", () => {
      const { result } = renderHook(() => useTooltip({ disabled: true }));

      act(() => {
        result.current.handleOpen();
      });

      expect(result.current.isOpen).toBe(false);
    });

    it("does not call onOpenChange when disabled in controlled mode", () => {
      const onOpenChange = vi.fn();
      const { result } = renderHook(() =>
        useTooltip({ open: false, onOpenChange, disabled: true }),
      );

      act(() => {
        result.current.handleOpen();
      });

      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it("allows closing even when disabled", () => {
      const { result } = renderHook(() => useTooltip({ disabled: true }));

      // Manually set to open (simulating external state)
      act(() => {
        result.current.handleClose();
      });

      expect(result.current.isOpen).toBe(false);
    });
  });

  describe("Callback Stability", () => {
    it("maintains stable handleOpen reference", () => {
      const { result, rerender } = renderHook(() => useTooltip({}));

      const firstHandleOpen = result.current.handleOpen;
      rerender();
      const secondHandleOpen = result.current.handleOpen;

      expect(firstHandleOpen).toBe(secondHandleOpen);
    });

    it("maintains stable handleClose reference", () => {
      const { result, rerender } = renderHook(() => useTooltip({}));

      const firstHandleClose = result.current.handleClose;
      rerender();
      const secondHandleClose = result.current.handleClose;

      expect(firstHandleClose).toBe(secondHandleClose);
    });

    it("updates callbacks when dependencies change", () => {
      const { result, rerender } = renderHook(
        ({ disabled }) => useTooltip({ disabled }),
        {
          initialProps: { disabled: false },
        },
      );

      const firstHandleOpen = result.current.handleOpen;

      rerender({ disabled: true });
      const secondHandleOpen = result.current.handleOpen;

      // Callback should be different due to dependency change
      expect(firstHandleOpen).not.toBe(secondHandleOpen);
    });
  });

  describe("Edge Cases", () => {
    it("handles undefined open prop as uncontrolled", () => {
      const { result } = renderHook(() => useTooltip({ open: undefined }));
      expect(result.current.isControlled).toBe(false);
    });

    it("handles open prop of false as controlled", () => {
      const { result } = renderHook(() => useTooltip({ open: false }));
      expect(result.current.isControlled).toBe(true);
      expect(result.current.isOpen).toBe(false);
    });

    it("handles missing onOpenChange in controlled mode", () => {
      const { result } = renderHook(() => useTooltip({ open: false }));

      act(() => {
        result.current.handleOpen();
      });

      // Should not throw error
      expect(result.current.isOpen).toBe(false);
    });

    it("handles rapid open/close calls", () => {
      const { result } = renderHook(() => useTooltip({}));

      act(() => {
        result.current.handleOpen();
        result.current.handleClose();
        result.current.handleOpen();
        result.current.handleClose();
      });

      expect(result.current.isOpen).toBe(false);
    });
  });

  describe("Mode Transitions", () => {
    it("transitions from uncontrolled to controlled", () => {
      const { result, rerender } = renderHook(
        ({ open }) => useTooltip({ open }),
        {
          initialProps: { open: undefined as boolean | undefined },
        },
      );

      expect(result.current.isControlled).toBe(false);

      act(() => {
        result.current.handleOpen();
      });
      expect(result.current.isOpen).toBe(true);

      rerender({ open: false });
      expect(result.current.isControlled).toBe(true);
      expect(result.current.isOpen).toBe(false);
    });

    it("transitions from controlled to uncontrolled", () => {
      const { result, rerender } = renderHook(
        ({ open }) => useTooltip({ open }),
        {
          initialProps: { open: true as boolean | undefined },
        },
      );

      expect(result.current.isControlled).toBe(true);
      expect(result.current.isOpen).toBe(true);

      rerender({ open: undefined });
      expect(result.current.isControlled).toBe(false);
      // Internal state should be false (initial uncontrolled state)
      expect(result.current.isOpen).toBe(false);
    });
  });
});
