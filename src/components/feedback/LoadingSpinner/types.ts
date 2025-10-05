/**
 * Type definitions for LoadingSpinner component.
 */

/**
 * Available spinner variants with different visual styles.
 */
export type SpinnerVariant = "circular" | "dots" | "pulse" | "bars";

/**
 * Size presets for the spinner.
 */
export type SpinnerSize = "small" | "medium" | "large";

/**
 * Props for the LoadingSpinner component.
 */
export interface LoadingSpinnerProps {
  /**
   * Visual variant of the spinner.
   * @default 'circular'
   */
  variant?: SpinnerVariant;

  /**
   * Size of the spinner.
   * @default 'medium'
   */
  size?: SpinnerSize;

  /**
   * Custom color for the spinner. Uses theme primary color if not specified.
   */
  color?: string;

  /**
   * Optional label text displayed below the spinner.
   */
  label?: string;

  /**
   * Whether to show as a full-screen overlay.
   * @default false
   */
  overlay?: boolean;

  /**
   * Whether the spinner is currently visible.
   * @default true
   */
  visible?: boolean;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
