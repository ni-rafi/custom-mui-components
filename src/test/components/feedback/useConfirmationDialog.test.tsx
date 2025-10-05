/**
 * Tests for useConfirmationDialog hook.
 */

import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useConfirmationDialog } from "@/components/feedback/ConfirmationDialog/useConfirmationDialog";

describe("useConfirmationDialog", () => {
  const defaultParams = {
    onConfirm: vi.fn(),
    onCancel: vi.fn(),
    loading: false,
    closeOnBackdropClick: true,
    severity: "info" as const,
  };

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe("Confirm handler", () => {
    it("calls onConfirm when not loading", () => {
      const onConfirm = vi.fn();
      const { result } = renderHook(() =>
        useConfirmationDialog({ ...defaultParams, onConfirm }),
      );

      act(() => {
        result.current.handleConfirm();
      });

      expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it("does not call onConfirm when loading", () => {
      const onConfirm = vi.fn();
      const { result } = renderHook(() =>
        useConfirmationDialog({ ...defaultParams, onConfirm, loading: true }),
      );

      act(() => {
        result.current.handleConfirm();
      });

      expect(onConfirm).not.toHaveBeenCalled();
    });

    it("maintains same function reference across renders", () => {
      const { result, rerender } = renderHook(() =>
        useConfirmationDialog(defaultParams),
      );

      const firstHandler = result.current.handleConfirm;
      rerender();

      expect(result.current.handleConfirm).toBe(firstHandler);
    });
  });

  describe("Cancel handler", () => {
    it("calls onCancel when not loading", () => {
      const onCancel = vi.fn();
      const { result } = renderHook(() =>
        useConfirmationDialog({ ...defaultParams, onCancel }),
      );

      act(() => {
        result.current.handleCancel();
      });

      expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it("does not call onCancel when loading", () => {
      const onCancel = vi.fn();
      const { result } = renderHook(() =>
        useConfirmationDialog({ ...defaultParams, onCancel, loading: true }),
      );

      act(() => {
        result.current.handleCancel();
      });

      expect(onCancel).not.toHaveBeenCalled();
    });

    it("maintains same function reference across renders", () => {
      const { result, rerender } = renderHook(() =>
        useConfirmationDialog(defaultParams),
      );

      const firstHandler = result.current.handleCancel;
      rerender();

      expect(result.current.handleCancel).toBe(firstHandler);
    });
  });

  describe("Backdrop click handler", () => {
    it("calls onCancel when closeOnBackdropClick is true and not loading", () => {
      const onCancel = vi.fn();
      const { result } = renderHook(() =>
        useConfirmationDialog({
          ...defaultParams,
          onCancel,
          closeOnBackdropClick: true,
        }),
      );

      act(() => {
        result.current.handleBackdropClick();
      });

      expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it("does not call onCancel when closeOnBackdropClick is false", () => {
      const onCancel = vi.fn();
      const { result } = renderHook(() =>
        useConfirmationDialog({
          ...defaultParams,
          onCancel,
          closeOnBackdropClick: false,
        }),
      );

      act(() => {
        result.current.handleBackdropClick();
      });

      expect(onCancel).not.toHaveBeenCalled();
    });

    it("does not call onCancel when loading", () => {
      const onCancel = vi.fn();
      const { result } = renderHook(() =>
        useConfirmationDialog({
          ...defaultParams,
          onCancel,
          closeOnBackdropClick: true,
          loading: true,
        }),
      );

      act(() => {
        result.current.handleBackdropClick();
      });

      expect(onCancel).not.toHaveBeenCalled();
    });
  });

  describe("Confirm button color", () => {
    it("returns primary for info severity", () => {
      const { result } = renderHook(() =>
        useConfirmationDialog({ ...defaultParams, severity: "info" }),
      );

      expect(result.current.confirmButtonColor).toBe("primary");
    });

    it("returns error for error severity", () => {
      const { result } = renderHook(() =>
        useConfirmationDialog({ ...defaultParams, severity: "error" }),
      );

      expect(result.current.confirmButtonColor).toBe("error");
    });

    it("returns warning for warning severity", () => {
      const { result } = renderHook(() =>
        useConfirmationDialog({ ...defaultParams, severity: "warning" }),
      );

      expect(result.current.confirmButtonColor).toBe("warning");
    });

    it("returns success for success severity", () => {
      const { result } = renderHook(() =>
        useConfirmationDialog({ ...defaultParams, severity: "success" }),
      );

      expect(result.current.confirmButtonColor).toBe("success");
    });
  });

  describe("Edge cases", () => {
    it("handles multiple rapid calls to handleConfirm", () => {
      const onConfirm = vi.fn();
      const { result } = renderHook(() =>
        useConfirmationDialog({ ...defaultParams, onConfirm }),
      );

      act(() => {
        result.current.handleConfirm();
        result.current.handleConfirm();
        result.current.handleConfirm();
      });

      expect(onConfirm).toHaveBeenCalledTimes(3);
    });

    it("handles switching between loading states", () => {
      const onConfirm = vi.fn();
      const { result, rerender } = renderHook(
        ({ loading }) =>
          useConfirmationDialog({ ...defaultParams, onConfirm, loading }),
        { initialProps: { loading: false } },
      );

      act(() => {
        result.current.handleConfirm();
      });
      expect(onConfirm).toHaveBeenCalledTimes(1);

      rerender({ loading: true });

      act(() => {
        result.current.handleConfirm();
      });
      expect(onConfirm).toHaveBeenCalledTimes(1); // Still 1, not called again

      rerender({ loading: false });

      act(() => {
        result.current.handleConfirm();
      });
      expect(onConfirm).toHaveBeenCalledTimes(2);
    });
  });
});
