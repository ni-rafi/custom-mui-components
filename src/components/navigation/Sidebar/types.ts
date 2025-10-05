/**
 * Type definitions for navigation components.
 */

import type { SvgIconComponent } from "@mui/icons-material";

/**
 * Represents a single menu item in the sidebar navigation.
 */
export interface MenuItem {
  /** Unique identifier for the menu item */
  id: string;
  /** Display label for the menu item */
  label: string;
  /** Icon component to display */
  icon?: SvgIconComponent;
  /** Navigation path (for react-router) */
  path?: string;
  /** Badge content (e.g., notification count) */
  badge?: string | number;
  /** Badge color variant */
  badgeColor?:
    | "default"
    | "primary"
    | "secondary"
    | "error"
    | "info"
    | "success"
    | "warning";
  /** Nested submenu items */
  children?: MenuItem[];
  /** Whether this item is disabled */
  disabled?: boolean;
  /** Required permissions to view this item */
  requiredPermissions?: string[];
  /** Required roles to view this item */
  requiredRoles?: string[];
  /** Whether this item should be hidden */
  hidden?: boolean;
  /** Click handler for custom actions */
  onClick?: () => void;
}

/**
 * Menu section containing related menu items with a label.
 */
export interface MenuSection {
  /** Unique identifier for the section */
  id: string;
  /** Display label for the section */
  label: string;
  /** Menu items in this section */
  items: MenuItem[];
}

/**
 * User profile information for the sidebar.
 */
export interface UserProfile {
  /** User's full name */
  name: string;
  /** User's role or title */
  role: string;
  /** URL to user's avatar image */
  avatarUrl?: string;
  /** User's initials (fallback for avatar) */
  initials?: string;
}

/**
 * Props for the Sidebar component.
 */
export interface SidebarProps {
  /** Menu sections to display */
  sections: MenuSection[];
  /** User profile information */
  user?: UserProfile;
  /** Current active path */
  activePath?: string;
  /** Whether the sidebar is collapsed */
  collapsed?: boolean;
  /** Callback when collapse state changes */
  onCollapseChange?: (collapsed: boolean) => void;
  /** Callback when a menu item is clicked */
  onMenuItemClick?: (item: MenuItem) => void;
  /** Additional CSS class name */
  className?: string;
}
