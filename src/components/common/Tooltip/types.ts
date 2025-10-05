/**
 * Type definitions for Tooltip component.
 */

import type {
  PopoverOrigin,
  TooltipProps as MuiTooltipProps,
} from "@mui/material";
import type { ReactElement, ReactNode } from "react";

/**
 * Tooltip variant modes.
 */
export type TooltipVariant = "tooltip" | "popover";

/**
 * Tooltip placement options.
 */
export type TooltipPlacement = MuiTooltipProps["placement"];

/**
 * Props for the enhanced Tooltip component.
 */
export interface EnhancedTooltipProps {
  /**
   * Tooltip content (can be string or rich JSX).
   */
  title: ReactNode;

  /**
   * Element to wrap with tooltip.
   */
  children: ReactElement;

  /**
   * Tooltip variant mode.
   * @default 'tooltip'
   */
  variant?: TooltipVariant;

  /**
   * Tooltip placement.
   * @default 'top'
   */
  placement?: TooltipPlacement;

  /**
   * Whether to show arrow.
   * @default true
   */
  arrow?: boolean;

  /**
   * Whether tooltip is open (controlled mode).
   */
  open?: boolean;

  /**
   * Callback when tooltip open state changes.
   */
  onOpenChange?: (open: boolean) => void;

  /**
   * Delay before showing tooltip (ms).
   * @default 200
   */
  enterDelay?: number;

  /**
   * Delay before hiding tooltip (ms).
   * @default 0
   */
  leaveDelay?: number;

  /**
   * Whether tooltip is disabled.
   * @default false
   */
  disabled?: boolean;

  /**
   * Whether to follow cursor.
   * @default false
   */
  followCursor?: boolean;

  /**
   * Custom className for tooltip.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;

  /**
   * Popover-specific: anchor origin.
   */
  anchorOrigin?: PopoverOrigin;

  /**
   * Popover-specific: transform origin.
   */
  transformOrigin?: PopoverOrigin;

  /**
   * Maximum width for tooltip content.
   */
  maxWidth?: number | string;

  /**
   * Whether to allow interactive content.
   * @default false
   */
  interactive?: boolean;
}
