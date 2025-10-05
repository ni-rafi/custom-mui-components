/**
 * Tests for useAlertBanner hook.
 */

import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useAlertBanner } from "@/components/feedback/AlertBanner/useAlertBanner";

describe("useAlertBanner", () => {
  describe("Visibility state", () => {
    it("starts as visible", () => {
      const { result } = renderHook(() =>
        useAlertBanner({
          dismissible: true,
          severity: "info",
        }),
      );

      expect(result.current.isVisible).toBe(true);
    });

    it("becomes invisible after dismiss", () => {
      const { result } = renderHook(() =>
        useAlertBanner({
          dismissible: true,
          severity: "info",
        }),
      );

      act(() => {
        result.current.handleDismiss();
      });

      expect(result.current.isVisible).toBe(false);
    });
  });

  describe("Dismiss handler", () => {
    it("calls onDismiss callback after delay", () => {
      vi.useFakeTimers();
      const onDismiss = vi.fn();

      const { result } = renderHook(() =>
        useAlertBanner({
          dismissible: true,
          onDismiss,
          severity: "info",
        }),
      );

      act(() => {
        result.current.handleDismiss();
      });

      expect(onDismiss).not.toHaveBeenCalled();

      act(() => {
        vi.advanceTimersByTime(300);
      });

      expect(onDismiss).toHaveBeenCalled();

      vi.useRealTimers();
    });

    it("does not call onDismiss if not provided", () => {
      const { result } = renderHook(() =>
        useAlertBanner({
          dismissible: true,
          severity: "info",
        }),
      );

      act(() => {
        result.current.handleDismiss();
      });

      expect(result.current.isVisible).toBe(false);
    });

    it("maintains same function reference across renders", () => {
      const { result, rerender } = renderHook(() =>
        useAlertBanner({
          dismissible: true,
          severity: "info",
        }),
      );

      const firstHandler = result.current.handleDismiss;

      rerender();

      expect(result.current.handleDismiss).toBe(firstHandler);
    });
  });

  describe("ARIA role", () => {
    it("returns alert role for error severity", () => {
      const { result } = renderHook(() =>
        useAlertBanner({
          dismissible: false,
          severity: "error",
        }),
      );

      expect(result.current.ariaRole).toBe("alert");
    });

    it("returns alert role for warning severity", () => {
      const { result } = renderHook(() =>
        useAlertBanner({
          dismissible: false,
          severity: "warning",
        }),
      );

      expect(result.current.ariaRole).toBe("alert");
    });

    it("returns status role for info severity", () => {
      const { result } = renderHook(() =>
        useAlertBanner({
          dismissible: false,
          severity: "info",
        }),
      );

      expect(result.current.ariaRole).toBe("status");
    });

    it("returns status role for success severity", () => {
      const { result } = renderHook(() =>
        useAlertBanner({
          dismissible: false,
          severity: "success",
        }),
      );

      expect(result.current.ariaRole).toBe("status");
    });
  });

  describe("Edge cases", () => {
    it("handles multiple dismiss calls", () => {
      const onDismiss = vi.fn();
      const { result } = renderHook(() =>
        useAlertBanner({
          dismissible: true,
          onDismiss,
          severity: "info",
        }),
      );

      act(() => {
        result.current.handleDismiss();
        result.current.handleDismiss();
        result.current.handleDismiss();
      });

      expect(result.current.isVisible).toBe(false);
    });

    it("works with non-dismissible alerts", () => {
      const { result } = renderHook(() =>
        useAlertBanner({
          dismissible: false,
          severity: "info",
        }),
      );

      expect(result.current.isVisible).toBe(true);
      expect(typeof result.current.handleDismiss).toBe("function");
    });
  });
});
