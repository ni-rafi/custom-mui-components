/**
 * Type definitions for ActionButton component.
 */

import type React from "react";

/**
 * Button variants for different visual styles.
 */
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outlined"
  | "text"
  | "danger";

/**
 * Button size presets.
 */
export type ButtonSize = "small" | "medium" | "large";

/**
 * Semantic action types with predefined styling.
 */
export type ButtonAction =
  | "submit"
  | "save"
  | "delete"
  | "cancel"
  | "confirm"
  | "draft"
  | "send"
  | "edit"
  | "create"
  | "update";

/**
 * Props for the ActionButton component.
 */
export interface ActionButtonProps {
  /**
   * Button label text.
   * If not provided and action is set, uses action's default label.
   */
  children?: React.ReactNode;

  /**
   * Visual variant of the button.
   * @default 'primary'
   */
  variant?: ButtonVariant;

  /**
   * Size of the button.
   * @default 'medium'
   */
  size?: ButtonSize;

  /**
   * Semantic action type (auto-applies appropriate styling).
   */
  action?: ButtonAction;

  /**
   * Whether the button is in loading state.
   * @default false
   */
  loading?: boolean;

  /**
   * Custom loading text to display when loading is true.
   * If not provided, uses action-based text (e.g., "Saving...", "Deleting...").
   */
  loadingText?: string;

  /**
   * Whether the button is disabled.
   * @default false
   */
  disabled?: boolean;

  /**
   * Whether the button should take full width.
   * @default false
   */
  fullWidth?: boolean;

  /**
   * Icon to display before the label.
   * Overrides action's default icon.
   */
  startIcon?: React.ReactNode;

  /**
   * Icon to display after the label.
   */
  endIcon?: React.ReactNode;

  /**
   * Hide the icon (useful when using action type but don't want the icon).
   * @default false
   */
  hideIcon?: boolean;

  /**
   * Click handler.
   */
  onClick?: () => void;

  /**
   * Button type attribute.
   * @default 'button'
   */
  type?: "button" | "submit" | "reset";

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
