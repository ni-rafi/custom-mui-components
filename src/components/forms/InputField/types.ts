/**
 * Type definitions for InputField component.
 */

import type React from "react";
import type { ReactNode } from "react";

/**
 * Input field size options.
 */
export type InputFieldSize = "small" | "medium";

/**
 * Input field variant styles.
 */
export type InputFieldVariant = "outlined" | "filled" | "standard";

/**
 * Input field types.
 */
export type InputFieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "tel"
  | "url"
  | "search";

/**
 * Props for the InputField component.
 */
export interface InputFieldProps {
  /**
   * Input field label.
   */
  label?: string;

  /**
   * Input field value.
   */
  value?: string;

  /**
   * Default value for uncontrolled mode.
   */
  defaultValue?: string;

  /**
   * Input field placeholder.
   */
  placeholder?: string;

  /**
   * Input field type.
   * @default 'text'
   */
  type?: InputFieldType;

  /**
   * Input field name attribute.
   */
  name?: string;

  /**
   * Input field ID attribute.
   */
  id?: string;

  /**
   * Helper text displayed below the input.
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
   * @default false
   */
  disabled?: boolean;

  /**
   * Whether the field is read-only.
   * @default false
   */
  readOnly?: boolean;

  /**
   * Whether to show success state.
   * @default false
   */
  success?: boolean;

  /**
   * Input field size.
   * @default 'medium'
   */
  size?: InputFieldSize;

  /**
   * Input field variant.
   * @default 'outlined'
   */
  variant?: InputFieldVariant;

  /**
   * Whether the field takes full width.
   * @default true
   */
  fullWidth?: boolean;

  /**
   * Maximum length of input.
   */
  maxLength?: number;

  /**
   * Minimum length of input.
   */
  minLength?: number;

  /**
   * Pattern for validation (regex).
   */
  pattern?: string;

  /**
   * Autocomplete attribute.
   */
  autoComplete?: string;

  /**
   * Whether to autofocus the field.
   * @default false
   */
  autoFocus?: boolean;

  /**
   * Start adornment (icon or text).
   */
  startAdornment?: ReactNode;

  /**
   * End adornment (icon or text).
   */
  endAdornment?: ReactNode;

  /**
   * Change handler.
   */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;

  /**
   * Blur handler.
   */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;

  /**
   * Focus handler.
   */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;

  /**
   * Key press handler.
   */
  onKeyPress?: (event: React.KeyboardEvent<HTMLInputElement>) => void;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
