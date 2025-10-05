/**
 * Custom hook for LoadingSkeleton component logic.
 */

import { useMemo } from "react";

import type { SkeletonLayout } from "./types";

/**
 * Hook parameters.
 */
interface UseLoadingSkeletonParams {
  layout: SkeletonLayout;
  rows: number;
  columns: number;
}

/**
 * Hook return value.
 */
interface UseLoadingSkeletonReturn {
  /**
   * Whether to render as a grid layout.
   */
  isGridLayout: boolean;

  /**
   * Total number of items to render.
   */
  totalItems: number;
}

/**
 * Encapsulates business logic for the LoadingSkeleton component.
 *
 * Features:
 * - Layout-based rendering logic
 * - Grid detection
 * - Item count calculation
 *
 * @param params - Hook configuration parameters.
 * @returns Computed values for rendering the skeleton.
 */
export function useLoadingSkeleton({
  layout,
  rows,
  columns,
}: UseLoadingSkeletonParams): UseLoadingSkeletonReturn {
  const isGridLayout = useMemo(
    () => layout === "table" || columns > 1,
    [layout, columns],
  );

  const totalItems = useMemo(() => {
    if (layout === "table") {
      return rows * columns;
    }
    return rows;
  }, [layout, rows, columns]);

  return {
    isGridLayout,
    totalItems,
  };
}
