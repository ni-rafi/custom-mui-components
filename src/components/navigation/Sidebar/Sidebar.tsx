/**
 * Main sidebar navigation component.
 *
 * Features:
 * - Collapsible sidebar with smooth animations
 * - User profile section at top
 * - Nested menu items with expand/collapse
 * - Dark/light theme support
 * - Modular component structure
 */

import { alpha, Box, Drawer, useTheme } from "@mui/material";
import type { ReactNode } from "react";

import { useSidebar } from "./hooks";
import { SidebarMenuItem } from "./SidebarMenuItem";
import { SidebarMenuSection } from "./SidebarMenuSection";
import { SidebarUserProfile } from "./SidebarUserProfile";
import type { MenuItem, SidebarProps } from "./types";

const EXPANDED_WIDTH = 280;
const COLLAPSED_WIDTH = 90;

/**
 * Sidebar navigation component.
 */
export function Sidebar({
  sections,
  user,
  activePath,
  collapsed: controlledCollapsed,
  onCollapseChange,
  onMenuItemClick,
  className,
}: SidebarProps) {
  const theme = useTheme();

  const {
    collapsed,
    filteredSections,
    expandedItems,
    handleCollapseToggle,
    handleItemToggle,
    handleItemClick,
    isItemActive,
  } = useSidebar({
    sections,
    activePath,
    collapsed: controlledCollapsed,
    onCollapseChange,
    onMenuItemClick,
  });

  const sidebarWidth = collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH;

  const renderMenuItem = (item: MenuItem, level = 0): ReactNode | null => {
    return (
      <SidebarMenuItem
        key={item.id}
        item={item}
        level={level}
        collapsed={collapsed}
        isActive={isItemActive(item)}
        isExpanded={expandedItems.has(item.id)}
        onItemClick={handleItemClick}
        onToggleExpand={handleItemToggle}
        renderChildren={(children, childLevel) =>
          children.map((child) => renderMenuItem(child, childLevel))
        }
      />
    );
  };

  return (
    <Drawer
      variant="permanent"
      className={className}
      sx={{
        width: sidebarWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: sidebarWidth,
          boxSizing: "border-box",
          borderRight: `1px solid ${alpha(theme.palette.divider, 0.12)}`,
          backgroundColor:
            theme.palette.mode === "dark"
              ? "#2D1B1B"
              : alpha(theme.palette.primary.main, 0.02),
          backgroundImage:
            theme.palette.mode === "dark"
              ? "linear-gradient(rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0.02))"
              : "linear-gradient(rgba(0, 0, 0, 0.01), rgba(0, 0, 0, 0.01))",
          transition: theme.transitions.create("width", {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
          overflowX: "hidden",
        },
      }}
    >
      {/* User Profile Section */}
      {user && (
        <SidebarUserProfile
          user={user}
          collapsed={collapsed}
          onToggleCollapse={handleCollapseToggle}
        />
      )}

      {/* Menu Sections */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          py: 2,
          "&::-webkit-scrollbar": {
            width: "6px",
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "transparent",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: alpha(theme.palette.text.primary, 0.1),
            borderRadius: "3px",
            "&:hover": {
              backgroundColor: alpha(theme.palette.text.primary, 0.15),
            },
          },
        }}
      >
        {filteredSections.map((section, index) => (
          <Box key={section.id}>
            <SidebarMenuSection
              section={section}
              collapsed={collapsed}
              renderMenuItem={renderMenuItem}
            />
            {index < filteredSections.length - 1 && (
              <Box
                sx={{
                  mx: 2,
                  my: 2,
                  height: "1px",
                  backgroundColor: alpha(theme.palette.divider, 0.08),
                }}
              />
            )}
          </Box>
        ))}
      </Box>
    </Drawer>
  );
}
