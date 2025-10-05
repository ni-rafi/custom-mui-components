/**
 * Type definitions for Chip component.
 */

import type React from "react";

/**
 * Chip variants for different use cases.
 */
export type ChipVariant = "filled" | "outlined";

/**
 * Chip color options.
 */
export type ChipColor =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "error"
  | "warning"
  | "info";

/**
 * Chip size presets.
 */
export type ChipSize = "small" | "medium";

/**
 * Props for the Chip component.
 */
export interface ChipProps {
  /**
   * Chip label text.
   */
  label: string;

  /**
   * Visual variant of the chip.
   * @default 'filled'
   */
  variant?: ChipVariant;

  /**
   * Color theme for the chip.
   * @default 'default'
   */
  color?: ChipColor;

  /**
   * Size of the chip.
   * @default 'medium'
   */
  size?: ChipSize;

  /**
   * Optional icon to display before the label.
   */
  icon?: React.ReactNode;

  /**
   * Optional avatar to display before the label.
   */
  avatar?: React.ReactNode;

  /**
   * Whether the chip is deletable (shows delete icon).
   * @default false
   */
  onDelete?: () => void;

  /**
   * Custom delete icon.
   */
  deleteIcon?: React.ReactNode;

  /**
   * Whether the chip is clickable.
   * @default false
   */
  onClick?: () => void;

  /**
   * Whether the chip is disabled.
   * @default false
   */
  disabled?: boolean;

  /**
   * Whether the chip is selected (for filter chips).
   * @default false
   */
  selected?: boolean;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
