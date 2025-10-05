/**
 * Hook for managing AppLayout state and interactions.
 */

import { useMediaQuery, useTheme } from "@mui/material";
import { useCallback, useEffect, useMemo, useState } from "react";

import type { ContentConfig, UseAppLayoutReturn } from "../types";

/**
 * Custom hook for AppLayout component logic.
 *
 * @param initialCollapsed - Initial collapsed state of sidebar
 * @param contentConfig - Content area configuration
 * @returns AppLayout state and handlers
 */
export function useAppLayout(
  initialCollapsed = false,
  contentConfig?: ContentConfig,
): UseAppLayoutReturn {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // Sidebar state
  const [sidebarCollapsed, setSidebarCollapsed] = useState(initialCollapsed);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Auto-collapse sidebar on mobile
  useEffect(() => {
    if (isMobile && !sidebarCollapsed) {
      setSidebarCollapsed(true);
    }
  }, [isMobile, sidebarCollapsed]);

  // Toggle sidebar collapsed state
  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  // Toggle mobile drawer
  const toggleMobileDrawer = useCallback(() => {
    setMobileDrawerOpen((prev) => !prev);
  }, []);

  // Close mobile drawer
  const closeMobileDrawer = useCallback(() => {
    setMobileDrawerOpen(false);
  }, []);

  // Compute content padding based on config
  const contentPadding = useMemo(() => {
    if (contentConfig?.disablePadding) return 0;
    if (contentConfig?.disableGutters) return 16;
    return 24;
  }, [contentConfig]);

  // Compute sidebar width
  const sidebarWidth = useMemo(() => {
    if (isMobile) return 0;
    return sidebarCollapsed ? 90 : 280;
  }, [isMobile, sidebarCollapsed]);

  return {
    sidebarCollapsed,
    toggleSidebar,
    setSidebarCollapsed,
    mobileDrawerOpen,
    toggleMobileDrawer,
    closeMobileDrawer,
    isMobile,
    contentPadding,
    sidebarWidth,
  };
}
