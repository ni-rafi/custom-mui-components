/**
 * Type definitions for ErrorState component.
 */

import type { ReactNode } from "react";

/**
 * Error severity levels.
 */
export type ErrorSeverity = "error" | "warning";

/**
 * Props for the ErrorState component.
 */
export interface ErrorStateProps {
  /**
   * Error title text.
   */
  title: string;

  /**
   * Optional error message providing more details.
   */
  message?: string;

  /**
   * Error severity level.
   * @default 'error'
   */
  severity?: ErrorSeverity;

  /**
   * Optional error code or identifier.
   */
  errorCode?: string;

  /**
   * Optional custom icon.
   */
  icon?: ReactNode;

  /**
   * Whether to show the retry button.
   * @default false
   */
  showRetry?: boolean;

  /**
   * Callback when retry button is clicked.
   */
  onRetry?: () => void;

  /**
   * Whether the retry action is loading.
   * @default false
   */
  retryLoading?: boolean;

  /**
   * Custom retry button label.
   * @default 'Try Again'
   */
  retryLabel?: string;

  /**
   * Whether to show technical details toggle.
   * @default false
   */
  showDetails?: boolean;

  /**
   * Technical error details (stack trace, etc.).
   */
  details?: string;

  /**
   * Optional secondary action button.
   */
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
