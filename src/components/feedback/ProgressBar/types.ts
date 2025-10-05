/**
 * Type definitions for ProgressBar component.
 */

/**
 * Progress bar variants.
 */
export type ProgressVariant = "linear" | "circular";

/**
 * Progress bar size presets.
 */
export type ProgressSize = "small" | "medium" | "large";

/**
 * Progress bar color options.
 */
export type ProgressColor =
  | "primary"
  | "secondary"
  | "success"
  | "error"
  | "warning"
  | "info";

/**
 * Props for the ProgressBar component.
 */
export interface ProgressBarProps {
  /**
   * Current progress value (0-100).
   * @default 0
   */
  value?: number;

  /**
   * Visual variant of the progress bar.
   * @default 'linear'
   */
  variant?: ProgressVariant;

  /**
   * Size of the progress bar.
   * @default 'medium'
   */
  size?: ProgressSize;

  /**
   * Color theme for the progress bar.
   * @default 'primary'
   */
  color?: ProgressColor;

  /**
   * Whether to show the progress as indeterminate (loading state).
   * @default false
   */
  indeterminate?: boolean;

  /**
   * Whether to show the percentage label.
   * @default false
   */
  showLabel?: boolean;

  /**
   * Custom label text (overrides percentage).
   */
  label?: string;

  /**
   * Whether to show a buffer/background progress (for buffering scenarios).
   */
  buffer?: number;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
