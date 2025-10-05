/**
 * Type definitions for AppLayout component.
 */

import type { ReactNode } from "react";

import type { BreadcrumbItem } from "../Breadcrumbs/types";
import type { MenuSection, UserProfile } from "../Sidebar/types";
import type { TopBarNotification } from "../TopBar/types";

/**
 * Configuration for the AppLayout footer.
 */
export interface FooterConfig {
  /** Whether to show the footer */
  show?: boolean;
  /** Footer content */
  content?: ReactNode;
  /** Footer height in pixels */
  height?: number;
}

/**
 * Configuration for the AppLayout content area.
 */
export interface ContentConfig {
  /** Maximum width of content area */
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl" | false;
  /** Whether to add padding to content */
  disablePadding?: boolean;
  /** Whether to add gutters to content */
  disableGutters?: boolean;
}

/**
 * Props for the AppLayout component.
 */
export interface AppLayoutProps {
  /** Main content to render */
  children: ReactNode;
  /** Menu sections for sidebar */
  menuSections: MenuSection[];
  /** User profile information */
  user?: UserProfile;
  /** Breadcrumb items */
  breadcrumbs?: BreadcrumbItem[];
  /** Notifications for top bar */
  notifications?: TopBarNotification[];
  /** Whether sidebar is initially collapsed */
  initialCollapsed?: boolean;
  /** Whether to hide the sidebar */
  hideSidebar?: boolean;
  /** Whether to hide the top bar */
  hideTopBar?: boolean;
  /** Whether to hide breadcrumbs */
  hideBreadcrumbs?: boolean;
  /** Footer configuration */
  footer?: FooterConfig;
  /** Content area configuration */
  contentConfig?: ContentConfig;
  /** Callback when logout is clicked */
  onLogout?: () => void;
  /** Callback when notification is clicked */
  onNotificationClick?: (notification: TopBarNotification) => void;
  /** Callback when notification is marked as read */
  onNotificationRead?: (notificationId: string) => void;
  /** Callback when all notifications are marked as read */
  onNotificationReadAll?: () => void;
  /** Additional CSS class name */
  className?: string;
}

/**
 * Return type for useAppLayout hook.
 */
export interface UseAppLayoutReturn {
  /** Whether sidebar is collapsed */
  sidebarCollapsed: boolean;
  /** Toggle sidebar collapsed state */
  toggleSidebar: () => void;
  /** Set sidebar collapsed state */
  setSidebarCollapsed: (collapsed: boolean) => void;
  /** Whether mobile drawer is open */
  mobileDrawerOpen: boolean;
  /** Toggle mobile drawer */
  toggleMobileDrawer: () => void;
  /** Close mobile drawer */
  closeMobileDrawer: () => void;
  /** Whether current viewport is mobile */
  isMobile: boolean;
  /** Computed content padding */
  contentPadding: number;
  /** Computed sidebar width */
  sidebarWidth: number;
}
