/**
 * Custom hook for Badge component logic.
 */

import type React from "react";
import { useMemo } from "react";

interface UseBadgeProps {
  content?: React.ReactNode;
  max?: number;
  showZero?: boolean;
  invisible?: boolean;
}

interface UseBadgeReturn {
  displayContent: React.ReactNode;
  isVisible: boolean;
  isNumeric: boolean;
  isOverMax: boolean;
}

/**
 * Hook to manage badge content display and visibility.
 *
 * @param props - Badge configuration.
 * @returns Computed display properties.
 */
export function useBadge({
  content,
  max = 99,
  showZero = false,
  invisible = false,
}: UseBadgeProps): UseBadgeReturn {
  // Determine if content is numeric
  const isNumeric = useMemo(() => {
    return typeof content === "number";
  }, [content]);

  // Check if numeric value exceeds max
  const isOverMax = useMemo(() => {
    if (!isNumeric) return false;
    return (content as number) > max;
  }, [isNumeric, content, max]);

  // Compute display content
  const displayContent = useMemo(() => {
    if (content === undefined || content === null) return null;

    if (isNumeric) {
      const numValue = content as number;

      // Handle zero display
      if (numValue === 0 && !showZero) return null;

      // Handle max overflow
      if (numValue > max) return `${max}+`;

      return numValue;
    }

    return content;
  }, [content, isNumeric, max, showZero]);

  // Determine visibility
  const isVisible = useMemo(() => {
    if (invisible) return false;
    if (displayContent === null) return false;
    if (displayContent === "") return false;
    return true;
  }, [invisible, displayContent]);

  return {
    displayContent,
    isVisible,
    isNumeric,
    isOverMax,
  };
}
