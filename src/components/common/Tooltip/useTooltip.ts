/**
 * Custom hook for Tooltip component logic.
 */

import { useCallback, useState } from "react";

interface UseTooltipProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
}

interface UseTooltipReturn {
  isOpen: boolean;
  handleOpen: () => void;
  handleClose: () => void;
  isControlled: boolean;
}

/**
 * Hook to manage tooltip open/close state.
 *
 * @param props - Tooltip configuration.
 * @returns Tooltip state and handlers.
 */
export function useTooltip({
  open,
  onOpenChange,
  disabled,
}: UseTooltipProps): UseTooltipReturn {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = open !== undefined;

  const handleOpen = useCallback(() => {
    if (disabled) return;

    if (isControlled) {
      onOpenChange?.(true);
    } else {
      setInternalOpen(true);
    }
  }, [disabled, isControlled, onOpenChange]);

  const handleClose = useCallback(() => {
    if (isControlled) {
      onOpenChange?.(false);
    } else {
      setInternalOpen(false);
    }
  }, [isControlled, onOpenChange]);

  const isOpen = isControlled ? (open ?? false) : internalOpen;

  return {
    isOpen,
    handleOpen,
    handleClose,
    isControlled,
  };
}
