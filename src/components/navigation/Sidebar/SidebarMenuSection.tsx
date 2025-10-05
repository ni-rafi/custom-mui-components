/**
 * Menu section component for the sidebar.
 */

import { alpha, Box, List, Typography, useTheme } from "@mui/material";
import type { ReactNode } from "react";

import type { MenuItem, MenuSection } from "./types";

interface SidebarMenuSectionProps {
  section: MenuSection;
  collapsed: boolean;
  renderMenuItem: (item: MenuItem) => ReactNode | null;
}

/**
 * Renders a menu section with a label and its items.
 */
export function SidebarMenuSection({
  section,
  collapsed,
  renderMenuItem,
}: SidebarMenuSectionProps) {
  const theme = useTheme();

  return (
    <Box sx={{ mb: 3 }}>
      {!collapsed && (
        <Typography
          variant="overline"
          sx={{
            px: 3,
            py: 1,
            display: "block",
            color: alpha(theme.palette.text.secondary, 0.6),
            fontSize: "0.6875rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
          }}
        >
          {section.label}
        </Typography>
      )}
      <List component="nav" disablePadding>
        {section.items.map((item) => renderMenuItem(item))}
      </List>
    </Box>
  );
}
