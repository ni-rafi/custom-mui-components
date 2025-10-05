/**
 * Custom hook for SidebarMenuItem component logic.
 */

import { useCallback } from "react";

import type { MenuItem } from "../types";

interface UseSidebarMenuItemProps {
  item: MenuItem;
  onItemClick: (item: MenuItem) => void;
  onToggleExpand: (itemId: string) => void;
}

interface UseSidebarMenuItemReturn {
  hasChildren: boolean;
  handleClick: () => void;
}

/**
 * Hook to manage SidebarMenuItem interactions.
 *
 * @param props - MenuItem configuration.
 * @returns MenuItem handlers.
 */
export function useSidebarMenuItem({
  item,
  onItemClick,
  onToggleExpand,
}: UseSidebarMenuItemProps): UseSidebarMenuItemReturn {
  const hasChildren = Boolean(item.children && item.children.length > 0);

  /**
   * Handle menu item click.
   * Determines action based on item type (disabled, custom onClick, has children, or navigation).
   */
  const handleClick = useCallback(() => {
    if (item.disabled) return;

    if (item.onClick) {
      item.onClick();
      return;
    }

    if (hasChildren) {
      onToggleExpand(item.id);
      return;
    }

    onItemClick(item);
  }, [item, hasChildren, onItemClick, onToggleExpand]);

  return {
    hasChildren,
    handleClick,
  };
}
