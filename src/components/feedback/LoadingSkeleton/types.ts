/**
 * Type definitions for LoadingSkeleton component.
 */

/**
 * Skeleton variant types.
 */
export type SkeletonVariant = "text" | "circular" | "rectangular" | "rounded";

/**
 * Animation types for skeleton.
 */
export type SkeletonAnimation = "pulse" | "wave" | false;

/**
 * Predefined skeleton layouts.
 */
export type SkeletonLayout =
  | "text"
  | "card"
  | "list"
  | "table"
  | "profile"
  | "article"
  | "custom";

/**
 * Props for the LoadingSkeleton component.
 */
export interface LoadingSkeletonProps {
  /**
   * Predefined layout pattern.
   * @default 'text'
   */
  layout?: SkeletonLayout;

  /**
   * Number of rows to display.
   * @default 1
   */
  rows?: number;

  /**
   * Number of columns to display (for table/grid layouts).
   * @default 1
   */
  columns?: number;

  /**
   * Skeleton variant for custom layout.
   * @default 'text'
   */
  variant?: SkeletonVariant;

  /**
   * Animation type.
   * @default 'pulse'
   */
  animation?: SkeletonAnimation;

  /**
   * Width of the skeleton (CSS value or number for px).
   */
  width?: string | number;

  /**
   * Height of the skeleton (CSS value or number for px).
   */
  height?: string | number;

  /**
   * Spacing between skeleton items.
   * @default 2
   */
  spacing?: number;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
