/**
 * Type definitions for Breadcrumbs components.
 */

import type { SvgIconComponent } from "@mui/icons-material";
import type React from "react";

/**
 * Represents a single breadcrumb item.
 */
export interface BreadcrumbItem {
  /** Unique identifier */
  id: string;
  /** Display label */
  label: string;
  /** Navigation path */
  path?: string;
  /** Icon component */
  icon?: SvgIconComponent;
  /** Whether this is the current/active page */
  isCurrentPage?: boolean;
  /** Click handler for custom actions */
  onClick?: () => void;
}

/**
 * Props for the Breadcrumbs component.
 */
export interface BreadcrumbsProps {
  /** Array of breadcrumb items */
  items: BreadcrumbItem[];
  /** Separator between items */
  separator?: React.ReactNode;
  /** Maximum items to display before collapsing */
  maxItems?: number;
  /** Position of collapsed items */
  itemsBeforeCollapse?: number;
  /** Position of collapsed items from end */
  itemsAfterCollapse?: number;
  /** Click handler for breadcrumb items */
  onItemClick?: (item: BreadcrumbItem) => void;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}
