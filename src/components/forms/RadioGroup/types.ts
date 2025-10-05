/**
 * Type definitions for RadioGroup component.
 */

import type React from "react";
import type { ReactNode } from "react";

/**
 * Radio option configuration.
 */
export interface RadioOption {
  /**
   * Option value.
   */
  value: string;

  /**
   * Option label.
   */
  label: string;

  /**
   * Option description (optional).
   */
  description?: string;

  /**
   * Whether option is disabled.
   */
  disabled?: boolean;

  /**
   * Optional icon or element.
   */
  icon?: ReactNode;
}

/**
 * RadioGroup layout direction.
 */
export type RadioGroupDirection = "row" | "column";

/**
 * Props for the RadioGroup component.
 */
export interface RadioGroupProps {
  /**
   * RadioGroup label.
   */
  label?: string;

  /**
   * Selected value.
   */
  value?: string;

  /**
   * Default value for uncontrolled mode.
   */
  defaultValue?: string;

  /**
   * Radio options.
   */
  options: RadioOption[];

  /**
   * RadioGroup name attribute.
   */
  name?: string;

  /**
   * Helper text displayed below the radio group.
   */
  helperText?: string;

  /**
   * Error message.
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
   * Layout direction.
   * @default 'column'
   */
  direction?: RadioGroupDirection;

  /**
   * Change handler.
   */
  onChange?: (
    event: React.ChangeEvent<HTMLInputElement>,
    value: string,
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
