/**
 * Custom hook for Chip component logic.
 */

import type React from "react";
import { useCallback, useMemo } from "react";

interface UseChipProps {
  onClick?: () => void;
  onDelete?: () => void;
  disabled?: boolean;
  selected?: boolean;
}

interface UseChipReturn {
  isClickable: boolean;
  isDeletable: boolean;
  isInteractive: boolean;
  handleClick: () => void;
  handleDelete: (event: React.MouseEvent) => void;
}

/**
 * Hook to manage chip interactions and state.
 *
 * @param props - Chip configuration.
 * @returns Interaction handlers and computed properties.
 */
export function useChip({
  onClick,
  onDelete,
  disabled = false,
}: UseChipProps): UseChipReturn {
  // Determine if chip is clickable
  const isClickable = useMemo(() => {
    return !!onClick && !disabled;
  }, [onClick, disabled]);

  // Determine if chip is deletable
  const isDeletable = useMemo(() => {
    return !!onDelete && !disabled;
  }, [onDelete, disabled]);

  // Determine if chip has any interactive behavior
  const isInteractive = useMemo(() => {
    return isClickable || isDeletable;
  }, [isClickable, isDeletable]);

  // Handle chip click
  const handleClick = useCallback(() => {
    if (isClickable && onClick) {
      onClick();
    }
  }, [isClickable, onClick]);

  // Handle delete click (prevent propagation to chip click)
  const handleDelete = useCallback(
    (event: React.MouseEvent) => {
      event.stopPropagation();
      if (isDeletable && onDelete) {
        onDelete();
      }
    },
    [isDeletable, onDelete],
  );

  return {
    isClickable,
    isDeletable,
    isInteractive,
    handleClick,
    handleDelete,
  };
}
