/**
 * AppLayout content area sub-component.
 */

import { Box, Container } from "@mui/material";
import type { ReactNode } from "react";

import type { ContentConfig } from "./types";

/**
 * Props for AppLayoutContent component.
 */
export interface AppLayoutContentProps {
  /** Content to render */
  children: ReactNode;
  /** Content configuration */
  config?: ContentConfig;
  /** Content padding in pixels */
  padding?: number;
  /** Additional CSS class name */
  className?: string;
}

/**
 * Content area component for AppLayout.
 *
 * @param props - Component props
 * @returns Content element
 */
export function AppLayoutContent({
  children,
  config,
  padding = 24,
  className,
}: AppLayoutContentProps) {
  const maxWidth = config?.maxWidth ?? "xl";
  const disablePadding = config?.disablePadding ?? false;
  const disableGutters = config?.disableGutters ?? false;

  return (
    <Box
      component="main"
      className={className}
      sx={{
        flexGrow: 1,
        overflow: "auto",
        backgroundColor: "background.default",
        minHeight: 0,
      }}
    >
      {maxWidth === false ? (
        <Box
          sx={{
            p: disablePadding ? 0 : `${padding}px`,
            height: "100%",
          }}
        >
          {children}
        </Box>
      ) : (
        <Container
          maxWidth={maxWidth}
          disableGutters={disableGutters}
          sx={{
            py: disablePadding ? 0 : `${padding}px`,
            px: disableGutters ? 0 : undefined,
            height: "100%",
          }}
        >
          {children}
        </Container>
      )}
    </Box>
  );
}
