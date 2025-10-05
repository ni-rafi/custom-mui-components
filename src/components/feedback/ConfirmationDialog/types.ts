/**
 * Type definitions for ConfirmationDialog component.
 */

/**
 * Severity levels for confirmation dialogs.
 */
export type ConfirmationSeverity = "info" | "warning" | "error" | "success";

/**
 * Props for the ConfirmationDialog component.
 */
export interface ConfirmationDialogProps {
  /**
   * Whether the dialog is open.
   */
  open: boolean;

  /**
   * Dialog title text.
   */
  title: string;

  /**
   * Dialog message/description text.
   */
  message: string;

  /**
   * Severity level affecting color scheme.
   * @default 'info'
   */
  severity?: ConfirmationSeverity;

  /**
   * Confirm button label.
   * @default 'Confirm'
   */
  confirmLabel?: string;

  /**
   * Cancel button label.
   * @default 'Cancel'
   */
  cancelLabel?: string;

  /**
   * Callback when confirm button is clicked.
   */
  onConfirm: () => void;

  /**
   * Callback when cancel button is clicked or dialog is closed.
   */
  onCancel: () => void;

  /**
   * Whether the confirm action is loading.
   * @default false
   */
  loading?: boolean;

  /**
   * Whether to show the cancel button.
   * @default true
   */
  showCancel?: boolean;

  /**
   * Whether clicking outside closes the dialog.
   * @default true
   */
  closeOnBackdropClick?: boolean;

  /**
   * Maximum width of the dialog.
   * @default 'sm'
   */
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl";

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
