/**
 * AppLayout footer sub-component.
 */

import { Box, Container, useTheme } from "@mui/material";
import type { ReactNode } from "react";

/**
 * Props for AppLayoutFooter component.
 */
export interface AppLayoutFooterProps {
  /** Footer content */
  children?: ReactNode;
  /** Footer height in pixels */
  height?: number;
  /** Additional CSS class name */
  className?: string;
}

/**
 * Footer component for AppLayout.
 *
 * @param props - Component props
 * @returns Footer element
 */
export function AppLayoutFooter({
  children,
  height = 64,
  className,
}: AppLayoutFooterProps) {
  const theme = useTheme();

  return (
    <Box
      component="footer"
      className={className}
      sx={{
        height: `${height}px`,
        borderTop: 1,
        borderColor: "divider",
        backgroundColor: "background.paper",
        display: "flex",
        alignItems: "center",
        flexShrink: 0,
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: theme.spacing(3),
        }}
      >
        {children}
      </Container>
    </Box>
  );
}
