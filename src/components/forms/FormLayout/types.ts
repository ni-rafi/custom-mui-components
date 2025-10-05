/**
 * Type definitions for FormLayout component.
 */

import type React from "react";
import type { ReactNode } from "react";

/**
 * Form layout variant styles.
 */
export type FormLayoutVariant = "standard" | "compact" | "wide";

/**
 * Form section configuration.
 */
export interface FormSection {
  /**
   * Section identifier.
   */
  id: string;

  /**
   * Section title.
   */
  title?: string;

  /**
   * Section description.
   */
  description?: string;

  /**
   * Section content.
   */
  content: ReactNode;

  /**
   * Whether section is collapsible.
   * @default false
   */
  collapsible?: boolean;

  /**
   * Whether section is initially collapsed.
   * @default false
   */
  defaultCollapsed?: boolean;
}

/**
 * Props for the FormLayout component.
 */
export interface FormLayoutProps {
  /**
   * Form title.
   */
  title?: string;

  /**
   * Form description.
   */
  description?: string;

  /**
   * Form sections.
   */
  sections?: FormSection[];

  /**
   * Direct children (alternative to sections).
   */
  children?: ReactNode;

  /**
   * Form layout variant.
   * @default 'standard'
   */
  variant?: FormLayoutVariant;

  /**
   * Form submission handler.
   */
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void | Promise<void>;

  /**
   * Whether form is in loading state.
   * @default false
   */
  loading?: boolean;

  /**
   * Global form error message.
   */
  error?: string;

  /**
   * Form footer content (typically action buttons).
   */
  footer?: ReactNode;

  /**
   * Whether to show dividers between sections.
   * @default true
   */
  showDividers?: boolean;

  /**
   * Maximum width of the form.
   */
  maxWidth?: number | string;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
