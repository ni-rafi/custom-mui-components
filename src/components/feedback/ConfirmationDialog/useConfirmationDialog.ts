/**
 * Custom hook for ConfirmationDialog component logic.
 */

import { useCallback } from "react";

import type { ConfirmationSeverity } from "./types";

/**
 * Hook parameters.
 */
interface UseConfirmationDialogParams {
  onConfirm: () => void;
  onCancel: () => void;
  loading: boolean;
  closeOnBackdropClick: boolean;
  severity: ConfirmationSeverity;
}

/**
 * Hook return value.
 */
interface UseConfirmationDialogReturn {
  /**
   * Handler for confirm button click.
   */
  handleConfirm: () => void;

  /**
   * Handler for cancel button click.
   */
  handleCancel: () => void;

  /**
   * Handler for backdrop click.
   */
  handleBackdropClick: () => void;

  /**
   * Color for the confirm button based on severity.
   */
  confirmButtonColor: "primary" | "error" | "warning" | "success";
}

/**
 * Severity to button color mapping.
 */
const SEVERITY_COLOR_MAP: Record<
  ConfirmationSeverity,
  "primary" | "error" | "warning" | "success"
> = {
  info: "primary",
  warning: "warning",
  error: "error",
  success: "success",
};

/**
 * Encapsulates business logic for the ConfirmationDialog component.
 *
 * Features:
 * - Confirm/cancel handlers
 * - Backdrop click handling
 * - Button color based on severity
 *
 * @param params - Hook configuration parameters.
 * @returns Computed values and handlers for the dialog.
 */
export function useConfirmationDialog({
  onConfirm,
  onCancel,
  loading,
  closeOnBackdropClick,
  severity,
}: UseConfirmationDialogParams): UseConfirmationDialogReturn {
  const handleConfirm = useCallback(() => {
    if (!loading) {
      onConfirm();
    }
  }, [onConfirm, loading]);

  const handleCancel = useCallback(() => {
    if (!loading) {
      onCancel();
    }
  }, [onCancel, loading]);

  const handleBackdropClick = useCallback(() => {
    if (closeOnBackdropClick && !loading) {
      onCancel();
    }
  }, [closeOnBackdropClick, loading, onCancel]);

  const confirmButtonColor = SEVERITY_COLOR_MAP[severity];

  return {
    handleConfirm,
    handleCancel,
    handleBackdropClick,
    confirmButtonColor,
  };
}
