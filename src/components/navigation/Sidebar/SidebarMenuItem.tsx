/**
 * Individual menu item component for the sidebar.
 */

import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  alpha,
  Badge,
  Box,
  Collapse,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
} from "@mui/material";
import type { ReactNode } from "react";

import { ConditionalTooltip } from "@/components/feedback/ConditionalTooltip";

import { useSidebarMenuItem } from "./hooks";
import type { MenuItem } from "./types";

interface SidebarMenuItemProps {
  item: MenuItem;
  level?: number;
  collapsed: boolean;
  isActive: boolean;
  isExpanded: boolean;
  onItemClick: (item: MenuItem) => void;
  onToggleExpand: (itemId: string) => void;
  renderChildren?: (children: MenuItem[], level: number) => ReactNode | null;
}

/**
 * Renders a single menu item with support for nesting.
 */
export function SidebarMenuItem({
  item,
  level = 0,
  collapsed,
  isActive,
  isExpanded,
  onItemClick,
  onToggleExpand,
  renderChildren,
}: SidebarMenuItemProps) {
  const theme = useTheme();

  const { hasChildren, handleClick } = useSidebarMenuItem({
    item,
    onItemClick,
    onToggleExpand,
  });

  if (item.hidden) return null;

  const Icon = item.icon;

  const listItemButton = (
    <ListItemButton
      onClick={handleClick}
      disabled={item.disabled}
      selected={isActive && !hasChildren}
      sx={{
        pl: collapsed ? 2 : 2 + level * 2,
        pr: 2,
        py: 0.75,
        minHeight: 40,
        borderRadius: 2,
        mb: 0.5,
        mx: 1,
        transition: theme.transitions.create(["background-color", "padding"], {
          duration: theme.transitions.duration.shorter,
        }),
        "&.Mui-selected": {
          backgroundColor: alpha(theme.palette.primary.main, 0.12),
          borderLeft: `3px solid ${theme.palette.primary.main}`,
          "&:hover": {
            backgroundColor: alpha(theme.palette.primary.main, 0.18),
          },
        },
        "&:hover": {
          backgroundColor: alpha(theme.palette.text.primary, 0.04),
        },
      }}
    >
      {Icon && (
        <ListItemIcon
          sx={{
            minWidth: collapsed ? 0 : 40,
            color: isActive ? "primary.main" : "text.secondary",
            justifyContent: "center",
          }}
        >
          {item.badge && !collapsed ? (
            <Badge
              badgeContent={item.badge}
              color={item.badgeColor ?? "error"}
              max={99}
            >
              <Icon />
            </Badge>
          ) : (
            <Icon />
          )}
        </ListItemIcon>
      )}
      {!collapsed && (
        <>
          <ListItemText
            primary={item.label}
            primaryTypographyProps={{
              fontSize: "0.875rem",
              fontWeight: isActive ? 600 : 400,
              color: isActive ? "primary.main" : "text.primary",
            }}
          />
          {item.badge && (
            <Badge
              badgeContent={item.badge}
              color={item.badgeColor ?? "error"}
              max={99}
              sx={{ mr: hasChildren ? 1 : 0 }}
            />
          )}
          {hasChildren && (
            <Box sx={{ color: "text.secondary" }}>
              {isExpanded ? (
                <ExpandLessIcon fontSize="small" />
              ) : (
                <ExpandMoreIcon fontSize="small" />
              )}
            </Box>
          )}
        </>
      )}
    </ListItemButton>
  );

  return (
    <Box key={item.id}>
      <ConditionalTooltip
        show={collapsed}
        title={item.label}
        placement="right"
        arrow
      >
        {listItemButton}
      </ConditionalTooltip>
      {hasChildren && !collapsed && renderChildren && (
        <Collapse in={isExpanded} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {renderChildren(item.children!, level + 1)}
          </List>
        </Collapse>
      )}
    </Box>
  );
}
