/**
 * Type definitions for the component gallery.
 */

import type { ReactNode } from "react";

/**
 * Control types for interactive component props.
 */
export type ControlType =
  | "text"
  | "number"
  | "boolean"
  | "select"
  | "color"
  | "slider";

/**
 * Prop control definition for interactive editing.
 */
export interface PropControl {
  /** Name of the prop */
  name: string;
  /** Display label */
  label: string;
  /** Control type */
  type: ControlType;
  /** Default value */
  defaultValue: unknown;
  /** Options for select control */
  options?: { value: unknown; label: string }[];
  /** Min value for number/slider */
  min?: number;
  /** Max value for number/slider */
  max?: number;
  /** Step for number/slider */
  step?: number;
}

/**
 * Represents a single component variant/example in the gallery.
 */
export interface ComponentExample {
  /** Unique identifier for the example */
  id: string;
  /** Display name of the example */
  name: string;
  /** Description of what this example demonstrates */
  description?: string;
  /** Function that renders the component with props */
  render: (props: Record<string, unknown>) => ReactNode;
  /** Interactive prop controls (optional) */
  controls?: PropControl[];
  /** Source code snippet (optional) */
  code?: string;
}

/**
 * Represents a component category in the gallery.
 */
export interface ComponentCategory {
  /** Unique identifier for the category */
  id: string;
  /** Display name of the category */
  name: string;
  /** Description of the category */
  description?: string;
  /** Icon for the category (optional) */
  icon?: ReactNode;
  /** List of component examples in this category */
  examples: ComponentExample[];
}

/**
 * Gallery filter options.
 */
export interface GalleryFilters {
  /** Search query to filter components */
  search: string;
  /** Selected category ID (empty string for all) */
  category: string;
}

/**
 * Gallery view mode.
 */
export type GalleryViewMode = "grid" | "list";
