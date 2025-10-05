/**
 * Confirmation dialog component for user confirmations and destructive actions.
 */

import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import type { JSX } from "react";

import { ActionButton } from "@/components/common";

import type { ConfirmationDialogProps } from "./types";
import { useConfirmationDialog } from "./useConfirmationDialog";

/**
 * Renders a modal confirmation dialog with customizable actions and severity levels.
 *
 * Features:
 * - 4 severity levels (info, warning, error, success)
 * - Loading state with disabled interactions
 * - Customizable button labels
 * - Optional cancel button
 * - Backdrop click handling
 * - Keyboard navigation (Enter to confirm, Escape to cancel)
 * - Full accessibility with proper ARIA attributes
 *
 * @param props - Component properties.
 * @returns Confirmation dialog element.
 */
export function ConfirmationDialog({
  open,
  title,
  message,
  severity = "info",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  loading = false,
  showCancel = true,
  closeOnBackdropClick = true,
  maxWidth = "sm",
  testId = "confirmation-dialog",
}: ConfirmationDialogProps): JSX.Element {
  const { handleConfirm, handleCancel, handleBackdropClick } =
    useConfirmationDialog({
      onConfirm,
      onCancel,
      loading,
      closeOnBackdropClick,
      severity,
    });

  // Determine button variant based on severity
  const confirmVariant = severity === "error" ? "danger" : "primary";
  const confirmAction = severity === "error" ? "delete" : "confirm";

  return (
    <Dialog
      open={open}
      onClose={handleBackdropClick}
      maxWidth={maxWidth}
      fullWidth
      data-testid={testId}
      aria-labelledby="confirmation-dialog-title"
      aria-describedby="confirmation-dialog-description"
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: 3,
        },
      }}
    >
      <DialogTitle
        id="confirmation-dialog-title"
        sx={{ fontWeight: 600, pb: 1 }}
      >
        {title}
      </DialogTitle>

      <DialogContent>
        <DialogContentText
          id="confirmation-dialog-description"
          sx={{
            color: "text.primary",
            fontSize: "0.9375rem",
          }}
        >
          {message}
        </DialogContentText>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        {showCancel && (
          <ActionButton
            onClick={handleCancel}
            disabled={loading}
            action="cancel"
            testId="confirmation-dialog-cancel"
          >
            {cancelLabel}
          </ActionButton>
        )}
        <ActionButton
          onClick={handleConfirm}
          loading={loading}
          variant={confirmVariant}
          action={confirmAction}
          testId="confirmation-dialog-confirm"
        >
          {confirmLabel}
        </ActionButton>
      </DialogActions>
    </Dialog>
  );
}
