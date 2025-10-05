/**
 * Custom hook for Breadcrumbs component logic.
 */

import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import type { BreadcrumbItem } from "../types";

interface UseBreadcrumbsProps {
  items: BreadcrumbItem[];
  onItemClick?: (item: BreadcrumbItem) => void;
}

interface UseBreadcrumbsReturn {
  currentPath: string;
  handleItemClick: (item: BreadcrumbItem) => void;
  isItemActive: (item: BreadcrumbItem) => boolean;
}

/**
 * Hook to manage Breadcrumbs state and interactions.
 *
 * @param props - Breadcrumbs configuration.
 * @returns Breadcrumbs state and handlers.
 */
export function useBreadcrumbs({
  onItemClick,
}: UseBreadcrumbsProps): UseBreadcrumbsReturn {
  const navigate = useNavigate();
  const location = useLocation();

  const currentPath = location.pathname;

  /**
   * Handle breadcrumb item click.
   *
   * @param item - Breadcrumb item that was clicked.
   */
  const handleItemClick = useCallback(
    (item: BreadcrumbItem) => {
      // Don't navigate if it's the current page
      if (item.isCurrentPage) return;

      // Call custom onClick if provided
      if (item.onClick) {
        item.onClick();
        return;
      }

      // Navigate to path if provided
      if (item.path) {
        void navigate(item.path);
      }

      // Call parent handler
      onItemClick?.(item);
    },
    [navigate, onItemClick],
  );

  /**
   * Check if a breadcrumb item is active.
   *
   * @param item - Breadcrumb item to check.
   * @returns True if the item is active.
   */
  const isItemActive = useCallback(
    (item: BreadcrumbItem): boolean => {
      if (item.isCurrentPage) return true;
      if (item.path === currentPath) return true;
      return false;
    },
    [currentPath],
  );

  return {
    currentPath,
    handleItemClick,
    isItemActive,
  };
}
