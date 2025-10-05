/**
 * Type definitions for Select component.
 */

import type React from "react";
import type { ReactNode } from "react";

/**
 * Select size options.
 */
export type SelectSize = "small" | "medium";

/**
 * Select variant styles.
 */
export type SelectVariant = "outlined" | "filled" | "standard";

/**
 * Select option configuration.
 */
export interface SelectOption {
  /**
   * Option value.
   */
  value: string | number;

  /**
   * Option label.
   */
  label: string;

  /**
   * Whether option is disabled.
   */
  disabled?: boolean;

  /**
   * Optional icon or element before label.
   */
  icon?: ReactNode;
}

/**
 * Props for the Select component.
 */
export interface SelectProps {
  /**
   * Select label.
   */
  label?: string;

  /**
   * Selected value.
   */
  value?: string | number;

  /**
   * Default value for uncontrolled mode.
   */
  defaultValue?: string | number;

  /**
   * Select placeholder.
   */
  placeholder?: string;

  /**
   * Select options.
   */
  options: SelectOption[];

  /**
   * Select name attribute.
   */
  name?: string;

  /**
   * Select ID attribute.
   */
  id?: string;

  /**
   * Helper text displayed below the select.
   */
  helperText?: string;

  /**
   * Error message (overrides helperText when present).
   */
  error?: string;

  /**
   * Whether the field is required.
   * @default false
   */
  required?: boolean;

  /**
   * Whether the field is disabled.
   */
  disabled?: boolean;

  /**
   * Whether to allow multiple selections.
   * @default false
   */
  multiple?: boolean;

  /**
   * Select size.
   * @default 'medium'
   */
  size?: SelectSize;

  /**
   * Select variant.
   * @default 'outlined'
   */
  variant?: SelectVariant;

  /**
   * Whether the field takes full width.
   * @default true
   */
  fullWidth?: boolean;

  /**
   * Change handler.
   */
  onChange?: (event: React.ChangeEvent<{ value: unknown }>) => void;

  /**
   * Blur handler.
   */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;

  /**
   * Focus handler.
   */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
