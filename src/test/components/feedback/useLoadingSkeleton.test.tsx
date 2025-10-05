/**
 * Tests for useLoadingSkeleton hook.
 */

import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useLoadingSkeleton } from "@/components/feedback/LoadingSkeleton/useLoadingSkeleton";

describe("useLoadingSkeleton", () => {
  describe("Grid layout detection", () => {
    it("detects table layout as grid", () => {
      const { result } = renderHook(() =>
        useLoadingSkeleton({
          layout: "table",
          rows: 3,
          columns: 4,
        }),
      );

      expect(result.current.isGridLayout).toBe(true);
    });

    it("detects multiple columns as grid", () => {
      const { result } = renderHook(() =>
        useLoadingSkeleton({
          layout: "text",
          rows: 2,
          columns: 3,
        }),
      );

      expect(result.current.isGridLayout).toBe(true);
    });

    it("does not detect single column as grid", () => {
      const { result } = renderHook(() =>
        useLoadingSkeleton({
          layout: "text",
          rows: 3,
          columns: 1,
        }),
      );

      expect(result.current.isGridLayout).toBe(false);
    });

    it("does not detect card layout as grid", () => {
      const { result } = renderHook(() =>
        useLoadingSkeleton({
          layout: "card",
          rows: 3,
          columns: 1,
        }),
      );

      expect(result.current.isGridLayout).toBe(false);
    });
  });

  describe("Total items calculation", () => {
    it("calculates total items for table layout", () => {
      const { result } = renderHook(() =>
        useLoadingSkeleton({
          layout: "table",
          rows: 3,
          columns: 4,
        }),
      );

      expect(result.current.totalItems).toBe(12);
    });

    it("returns rows for non-table layouts", () => {
      const { result } = renderHook(() =>
        useLoadingSkeleton({
          layout: "card",
          rows: 5,
          columns: 1,
        }),
      );

      expect(result.current.totalItems).toBe(5);
    });

    it("handles single row", () => {
      const { result } = renderHook(() =>
        useLoadingSkeleton({
          layout: "text",
          rows: 1,
          columns: 1,
        }),
      );

      expect(result.current.totalItems).toBe(1);
    });

    it("handles zero rows", () => {
      const { result } = renderHook(() =>
        useLoadingSkeleton({
          layout: "text",
          rows: 0,
          columns: 1,
        }),
      );

      expect(result.current.totalItems).toBe(0);
    });
  });

  describe("Memoization", () => {
    it("memoizes values correctly", () => {
      const { result, rerender } = renderHook(
        ({ layout, rows, columns }) =>
          useLoadingSkeleton({
            layout,
            rows,
            columns,
          }),
        {
          initialProps: {
            layout: "table" as const,
            rows: 3,
            columns: 4,
          },
        },
      );

      const firstResult = result.current;

      rerender({
        layout: "table" as const,
        rows: 3,
        columns: 4,
      });

      expect(result.current.isGridLayout).toBe(firstResult.isGridLayout);
      expect(result.current.totalItems).toBe(firstResult.totalItems);
    });

    it("updates when layout changes", () => {
      const { result, rerender } = renderHook(
        ({
          layout,
          rows,
          columns,
        }: {
          layout: "text" | "table";
          rows: number;
          columns: number;
        }) =>
          useLoadingSkeleton({
            layout,
            rows,
            columns,
          }),
        {
          initialProps: {
            layout: "text" as const,
            rows: 3,
            columns: 1,
          },
        },
      );

      expect(result.current.isGridLayout).toBe(false);

      rerender({
        layout: "table" as const,
        rows: 3,
        columns: 1,
      });

      expect(result.current.isGridLayout).toBe(true);
    });
  });
});
