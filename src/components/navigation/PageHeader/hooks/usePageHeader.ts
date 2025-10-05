/**
 * Hook for managing PageHeader state and interactions.
 */

import type React from "react";
import { useCallback, useState } from "react";

import type {
  PageHeaderAction,
  PageHeaderBreadcrumb,
  PageHeaderProps,
  UsePageHeaderReturn,
} from "../types";

/**
 * Custom hook for PageHeader component logic.
 *
 * @param props - PageHeader props
 * @returns PageHeader state and handlers
 */
export function usePageHeader({
  activeTab: initialActiveTab,
  onTabChange,
  onBreadcrumbClick,
}: Pick<
  PageHeaderProps,
  "activeTab" | "onTabChange" | "onBreadcrumbClick"
>): UsePageHeaderReturn {
  const [activeTab, setActiveTab] = useState<string | undefined>(
    initialActiveTab,
  );

  // Handle tab change
  const handleTabChange = useCallback(
    (_event: React.SyntheticEvent, newValue: string) => {
      setActiveTab(newValue);
      onTabChange?.(newValue);
    },
    [onTabChange],
  );

  // Handle breadcrumb click
  const handleBreadcrumbClick = useCallback(
    (breadcrumb: PageHeaderBreadcrumb) => {
      onBreadcrumbClick?.(breadcrumb);
    },
    [onBreadcrumbClick],
  );

  // Handle action click
  const handleActionClick = useCallback((action: PageHeaderAction) => {
    action.onClick();
  }, []);

  return {
    activeTab,
    handleTabChange,
    handleBreadcrumbClick,
    handleActionClick,
  };
}
