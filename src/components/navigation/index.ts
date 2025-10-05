/**
 * Navigation components for the OBE system.
 *
 * This module provides a complete navigation system including:
 * - Sidebar: Collapsible sidebar with nested menus and role-based filtering
 * - TopBar: Minimal header with notifications, theme toggle, and user menu
 * - Breadcrumbs: Dynamic navigation trail with automatic collapsing
 * - AppLayout: Main application shell combining all navigation components
 * - PageHeader: Page-level header with title, actions, tabs, and breadcrumbs
 *
 * Each component follows a consistent pattern:
 * - Separate hooks for business logic
 * - TypeScript types for safety
 * - Comprehensive test coverage
 * - Accessibility support
 */

// Sidebar exports
export type {
  MenuItem,
  MenuSection,
  SidebarProps,
  UserProfile,
} from "./Sidebar/index";
export {
  filterMenuItem,
  filterMenuSections,
  mainMenuItems,
  menuSections,
  Sidebar,
  SidebarMenuItem,
  SidebarMenuSection,
  SidebarUserProfile,
  useSidebar,
  useSidebarMenuItem,
} from "./Sidebar/index";

// TopBar exports
export type {
  TopBarNotification,
  TopBarProps,
  TopBarUser,
} from "./TopBar/index";
export {
  TopBar,
  TopBarNotifications,
  TopBarUserMenu,
  useTopBar,
} from "./TopBar/index";

// Breadcrumbs exports
export type { BreadcrumbItem, BreadcrumbsProps } from "./Breadcrumbs/index";
export { Breadcrumbs, useBreadcrumbs } from "./Breadcrumbs/index";

// AppLayout exports
export type {
  AppLayoutProps,
  ContentConfig,
  FooterConfig,
  UseAppLayoutReturn,
} from "./AppLayout/index";
export {
  AppLayout,
  AppLayoutContent,
  AppLayoutFooter,
  useAppLayout,
} from "./AppLayout/index";

// PageHeader exports
export type {
  PageHeaderAction,
  PageHeaderBreadcrumb,
  PageHeaderProps,
  PageHeaderTab,
  UsePageHeaderReturn,
} from "./PageHeader/index";
export {
  PageHeader,
  PageHeaderActions,
  usePageHeader,
} from "./PageHeader/index";
