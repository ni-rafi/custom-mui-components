/**
 * Tests for useErrorState hook.
 */

import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useErrorState } from "@/components/feedback/ErrorState/useErrorState";

describe("useErrorState", () => {
  describe("Details expansion", () => {
    it("starts with details collapsed", () => {
      const { result } = renderHook(() =>
        useErrorState({
          severity: "error",
          showDetails: true,
          onRetry: vi.fn(),
        }),
      );

      expect(result.current.detailsExpanded).toBe(false);
    });

    it("toggles details expansion", () => {
      const { result } = renderHook(() =>
        useErrorState({
          severity: "error",
          showDetails: true,
          onRetry: vi.fn(),
        }),
      );

      act(() => {
        result.current.toggleDetails();
      });

      expect(result.current.detailsExpanded).toBe(true);

      act(() => {
        result.current.toggleDetails();
      });

      expect(result.current.detailsExpanded).toBe(false);
    });
  });

  describe("Retry handler", () => {
    it("calls onRetry when handleRetry is invoked", () => {
      const onRetry = vi.fn();
      const { result } = renderHook(() =>
        useErrorState({
          severity: "error",
          showDetails: false,
          onRetry,
        }),
      );

      act(() => {
        result.current.handleRetry();
      });

      expect(onRetry).toHaveBeenCalledTimes(1);
    });

    it("does not throw when onRetry is undefined", () => {
      const { result } = renderHook(() =>
        useErrorState({
          severity: "error",
          showDetails: false,
        }),
      );

      expect(() => {
        act(() => {
          result.current.handleRetry();
        });
      }).not.toThrow();
    });
  });

  describe("Icon color", () => {
    it("returns error color for error severity", () => {
      const { result } = renderHook(() =>
        useErrorState({
          severity: "error",
          showDetails: false,
        }),
      );

      expect(result.current.iconColor).toBe("error");
    });

    it("returns warning color for warning severity", () => {
      const { result } = renderHook(() =>
        useErrorState({
          severity: "warning",
          showDetails: false,
        }),
      );

      expect(result.current.iconColor).toBe("warning");
    });
  });

  describe("Memoization", () => {
    it("maintains same function references across renders", () => {
      const onRetry = vi.fn();
      const { result, rerender } = renderHook(() =>
        useErrorState({
          severity: "error",
          showDetails: true,
          onRetry,
        }),
      );

      const firstToggle = result.current.toggleDetails;
      const firstRetry = result.current.handleRetry;

      rerender();

      expect(result.current.toggleDetails).toBe(firstToggle);
      expect(result.current.handleRetry).toBe(firstRetry);
    });
  });
});
