/**
 * Type definitions for TextArea component.
 */

import type React from "react";

/**
 * TextArea size options.
 */
export type TextAreaSize = "small" | "medium";

/**
 * TextArea variant styles.
 */
export type TextAreaVariant = "outlined" | "filled" | "standard";

/**
 * Props for the TextArea component.
 */
export interface TextAreaProps {
  /**
   * TextArea label.
   */
  label?: string;

  /**
   * TextArea value.
   */
  value?: string;

  /**
   * Default value for uncontrolled mode.
   */
  defaultValue?: string;

  /**
   * TextArea placeholder.
   */
  placeholder?: string;

  /**
   * TextArea name attribute.
   */
  name?: string;

  /**
   * TextArea ID attribute.
   */
  id?: string;

  /**
   * Helper text displayed below the textarea.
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
   * TextArea size.
   * @default 'medium'
   */
  size?: TextAreaSize;

  /**
   * TextArea variant.
   * @default 'outlined'
   */
  variant?: TextAreaVariant;

  /**
   * Whether the field takes full width.
   * @default true
   */
  fullWidth?: boolean;

  /**
   * Number of rows.
   * @default 4
   */
  rows?: number;

  /**
   * Minimum number of rows.
   */
  minRows?: number;

  /**
   * Maximum number of rows.
   */
  maxRows?: number;

  /**
   * Maximum length of input.
   */
  maxLength?: number;

  /**
   * Whether to show character count.
   * @default false
   */
  showCharCount?: boolean;

  /**
   * Change handler.
   */
  onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;

  /**
   * Blur handler.
   */
  onBlur?: (event: React.FocusEvent<HTMLTextAreaElement>) => void;

  /**
   * Focus handler.
   */
  onFocus?: (event: React.FocusEvent<HTMLTextAreaElement>) => void;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
