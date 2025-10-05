/**
 * Type definitions for Checkbox component.
 */

import type React from "react";

/**
 * Checkbox size options.
 */
export type CheckboxSize = "small" | "medium";

/**
 * Props for the Checkbox component.
 */
export interface CheckboxProps {
  /**
   * Checkbox label.
   */
  label?: string;

  /**
   * Checkbox checked state.
   */
  checked?: boolean;

  /**
   * Default checked state for uncontrolled mode.
   */
  defaultChecked?: boolean;

  /**
   * Checkbox name attribute.
   */
  name?: string;

  /**
   * Checkbox ID attribute.
   */
  id?: string;

  /**
   * Helper text displayed below the checkbox.
   */
  helperText?: string;

  /**
   * Error message.
   */
  error?: string;

  /**
   * Whether the checkbox is required.
   * @default false
   */
  required?: boolean;

  /**
   * Whether the checkbox is disabled.
   * @default false
   */
  disabled?: boolean;

  /**
   * Whether the checkbox is indeterminate.
   * @default false
   */
  indeterminate?: boolean;

  /**
   * Checkbox size.
   * @default 'medium'
   */
  size?: CheckboxSize;

  /**
   * Checkbox color.
   * @default 'primary'
   */
  color?: "primary" | "secondary" | "error" | "warning" | "info" | "success";

  /**
   * Change handler.
   */
  onChange?: (
    event: React.ChangeEvent<HTMLInputElement>,
    checked: boolean,
  ) => void;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
