/**
 * Custom hook for Sidebar component logic.
 */

import { useCallback, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { useGrantedRoles } from "@/core/roles";

import { filterMenuSections } from "../menuFilters";
import type { MenuItem, MenuSection } from "../types";

interface UseSidebarProps {
  sections: MenuSection[];
  activePath?: string;
  collapsed?: boolean;
  onCollapseChange?: (collapsed: boolean) => void;
  onMenuItemClick?: (item: MenuItem) => void;
}

interface UseSidebarReturn {
  collapsed: boolean;
  currentPath: string;
  filteredSections: MenuSection[];
  expandedItems: Set<string>;
  handleCollapseToggle: () => void;
  handleItemToggle: (itemId: string) => void;
  handleItemClick: (item: MenuItem) => void;
  isItemActive: (item: MenuItem) => boolean;
}

/**
 * Hook to manage Sidebar state and interactions.
 *
 * @param props - Sidebar configuration.
 * @returns Sidebar state and handlers.
 */
export function useSidebar({
  sections,
  activePath,
  collapsed: controlledCollapsed,
  onCollapseChange,
  onMenuItemClick,
}: UseSidebarProps): UseSidebarReturn {
  const navigate = useNavigate();
  const location = useLocation();
  const userRoles = useGrantedRoles();

  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const collapsed = controlledCollapsed ?? internalCollapsed;
  const currentPath = activePath ?? location.pathname;

  // Filter menu sections based on user roles and permissions
  const filteredSections = useMemo(
    () => filterMenuSections(sections, userRoles),
    [sections, userRoles],
  );

  /**
   * Toggle sidebar collapse state.
   */
  const handleCollapseToggle = useCallback(() => {
    const newCollapsed = !collapsed;
    if (controlledCollapsed === undefined) {
      setInternalCollapsed(newCollapsed);
    }
    onCollapseChange?.(newCollapsed);
  }, [collapsed, controlledCollapsed, onCollapseChange]);

  /**
   * Toggle expand/collapse state of a menu item.
   *
   * @param itemId - ID of the menu item to toggle.
   */
  const handleItemToggle = useCallback((itemId: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }
      return next;
    });
  }, []);

  /**
   * Handle menu item click.
   *
   * @param item - Menu item that was clicked.
   */
  const handleItemClick = useCallback(
    (item: MenuItem) => {
      if (item.path) {
        void navigate(item.path);
      }
      onMenuItemClick?.(item);
    },
    [navigate, onMenuItemClick],
  );

  /**
   * Check if a menu item is active based on current path.
   *
   * @param item - Menu item to check.
   * @returns True if the item is active.
   */
  const isItemActive = useCallback(
    (item: MenuItem): boolean => {
      if (item.path === currentPath) return true;
      if (item.path && currentPath.startsWith(item.path + "/")) return true;
      if (item.children) {
        return item.children.some((child) => isItemActive(child));
      }
      return false;
    },
    [currentPath],
  );

  return {
    collapsed,
    currentPath,
    filteredSections,
    expandedItems,
    handleCollapseToggle,
    handleItemToggle,
    handleItemClick,
    isItemActive,
  };
}
