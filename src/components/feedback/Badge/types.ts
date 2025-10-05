/**
 * Type definitions for Badge component.
 */

import type React from "react";

/**
 * Badge variants for different use cases.
 */
export type BadgeVariant = "standard" | "dot" | "pill";

/**
 * Badge color options.
 */
export type BadgeColor =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "error"
  | "warning"
  | "info";

/**
 * Badge size presets.
 */
export type BadgeSize = "small" | "medium" | "large";

/**
 * Badge position when used as an overlay.
 */
export type BadgePosition =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "top-center"
  | "bottom-center";

/**
 * Props for the Badge component.
 */
export interface BadgeProps {
  /**
   * Badge content (number, text, or icon).
   */
  content?: React.ReactNode;

  /**
   * Visual variant of the badge.
   * @default 'standard'
   */
  variant?: BadgeVariant;

  /**
   * Color theme for the badge.
   * @default 'default'
   */
  color?: BadgeColor;

  /**
   * Size of the badge.
   * @default 'medium'
   */
  size?: BadgeSize;

  /**
   * Maximum number to display (shows "99+" if exceeded).
   * @default 99
   */
  max?: number;

  /**
   * Whether to show a zero value.
   * @default false
   */
  showZero?: boolean;

  /**
   * Position when used as an overlay badge.
   * @default 'top-right'
   */
  position?: BadgePosition;

  /**
   * Child element to wrap with the badge (for overlay mode).
   */
  children?: React.ReactNode;

  /**
   * Whether the badge is invisible.
   * @default false
   */
  invisible?: boolean;

  /**
   * Whether to show a pulsing animation.
   * @default false
   */
  pulse?: boolean;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Click handler for the badge.
   */
  onClick?: () => void;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
