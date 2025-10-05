/**
 * Type definitions for PageHeader component.
 */

import type { SvgIconComponent } from "@mui/icons-material";
import type React from "react";
import type { ReactNode } from "react";

/**
 * Action button configuration.
 */
export interface PageHeaderAction {
  /** Action identifier */
  id: string;
  /** Button label */
  label: string;
  /** Icon component */
  icon?: SvgIconComponent;
  /** Button variant */
  variant?: "text" | "outlined" | "contained";
  /** Button color */
  color?:
    | "inherit"
    | "primary"
    | "secondary"
    | "success"
    | "error"
    | "info"
    | "warning";
  /** Whether button is disabled */
  disabled?: boolean;
  /** Whether button is loading */
  loading?: boolean;
  /** Click handler */
  onClick: () => void;
}

/**
 * Tab configuration.
 */
export interface PageHeaderTab {
  /** Tab identifier */
  id: string;
  /** Tab label */
  label: string;
  /** Tab icon */
  icon?: SvgIconComponent;
  /** Badge content */
  badge?: string | number;
  /** Whether tab is disabled */
  disabled?: boolean;
}

/**
 * Breadcrumb item for PageHeader.
 */
export interface PageHeaderBreadcrumb {
  /** Breadcrumb identifier */
  id: string;
  /** Breadcrumb label */
  label: string;
  /** Navigation path */
  path?: string;
}

/**
 * Props for the PageHeader component.
 */
export interface PageHeaderProps {
  /** Page title */
  title: string;
  /** Page subtitle/description */
  subtitle?: string;
  /** Icon to display before title */
  icon?: SvgIconComponent;
  /** Breadcrumbs */
  breadcrumbs?: PageHeaderBreadcrumb[];
  /** Action buttons */
  actions?: PageHeaderAction[];
  /** Tabs */
  tabs?: PageHeaderTab[];
  /** Active tab ID */
  activeTab?: string;
  /** Custom content to render after title */
  children?: ReactNode;
  /** Whether to show divider at bottom */
  showDivider?: boolean;
  /** Background color variant */
  variant?: "default" | "paper" | "transparent";
  /** Callback when tab changes */
  onTabChange?: (tabId: string) => void;
  /** Callback when breadcrumb is clicked */
  onBreadcrumbClick?: (breadcrumb: PageHeaderBreadcrumb) => void;
  /** Additional CSS class name */
  className?: string;
}

/**
 * Return type for usePageHeader hook.
 */
export interface UsePageHeaderReturn {
  /** Current active tab */
  activeTab: string | undefined;
  /** Handle tab change */
  handleTabChange: (event: React.SyntheticEvent, newValue: string) => void;
  /** Handle breadcrumb click */
  handleBreadcrumbClick: (breadcrumb: PageHeaderBreadcrumb) => void;
  /** Handle action click */
  handleActionClick: (action: PageHeaderAction) => void;
}
