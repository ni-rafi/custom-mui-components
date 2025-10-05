/**
 * Type definitions for EmptyState component.
 */

import type { ReactNode } from "react";

/**
 * Size variants for the empty state.
 */
export type EmptyStateSize = "small" | "medium" | "large";

/**
 * Props for the EmptyState component.
 */
export interface EmptyStateProps {
  /**
   * Title text for the empty state.
   */
  title: string;

  /**
   * Optional description text providing more context.
   */
  description?: string;

  /**
   * Optional icon to display above the title.
   * Can be a React element or an icon name.
   */
  icon?: ReactNode;

  /**
   * Size variant affecting spacing and typography.
   * @default 'medium'
   */
  size?: EmptyStateSize;

  /**
   * Optional primary action button configuration.
   */
  primaryAction?: {
    /**
     * Button label text.
     */
    label: string;

    /**
     * Click handler for the button.
     */
    onClick: () => void;

    /**
     * Optional icon for the button.
     */
    icon?: ReactNode;
  };

  /**
   * Optional secondary action button configuration.
   */
  secondaryAction?: {
    /**
     * Button label text.
     */
    label: string;

    /**
     * Click handler for the button.
     */
    onClick: () => void;
  };

  /**
   * Optional illustration image URL.
   */
  illustration?: string;

  /**
   * Whether to show the default icon when no icon/illustration is provided.
   * @default true
   */
  showDefaultIcon?: boolean;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
