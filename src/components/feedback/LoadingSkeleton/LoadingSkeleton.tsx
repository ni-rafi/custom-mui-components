/**
 * Loading skeleton component with configurable layouts and patterns.
 */

import { Box, Card, CardContent, Paper, Skeleton, Stack } from "@mui/material";
import type { JSX } from "react";

import type { LoadingSkeletonProps } from "./types";
import { useLoadingSkeleton } from "./useLoadingSkeleton";

/**
 * Renders a loading skeleton with various predefined layouts or custom configuration.
 *
 * Features:
 * - Multiple predefined layouts (text, card, list, table, profile, article)
 * - Configurable rows and columns
 * - Multiple animation types (pulse, wave, none)
 * - Flexible sizing and spacing
 * - Responsive grid layouts
 *
 * @param props - Component properties.
 * @returns Loading skeleton element.
 */
export function LoadingSkeleton({
  layout = "text",
  rows = 1,
  columns = 1,
  variant = "text",
  animation = "pulse",
  width,
  height,
  spacing = 2,
  className,
  testId = "loading-skeleton",
}: LoadingSkeletonProps): JSX.Element {
  const { isGridLayout, totalItems } = useLoadingSkeleton({
    layout,
    rows,
    columns,
  });

  // Render predefined layouts
  const renderLayout = (): JSX.Element => {
    switch (layout) {
      case "card":
        return (
          <Stack spacing={spacing}>
            {Array.from({ length: rows }).map((_, index) => (
              <Card key={index} elevation={1}>
                <Skeleton
                  variant="rectangular"
                  height={200}
                  animation={animation}
                />
                <CardContent>
                  <Skeleton animation={animation} width="60%" />
                  <Skeleton animation={animation} width="40%" />
                </CardContent>
              </Card>
            ))}
          </Stack>
        );

      case "list":
        return (
          <Stack spacing={spacing}>
            {Array.from({ length: rows }).map((_, index) => (
              <Paper
                key={index}
                elevation={1}
                sx={{ p: 2, display: "flex", gap: 2, alignItems: "center" }}
              >
                <Skeleton
                  variant="circular"
                  width={40}
                  height={40}
                  animation={animation}
                />
                <Box sx={{ flex: 1 }}>
                  <Skeleton animation={animation} width="80%" />
                  <Skeleton animation={animation} width="60%" />
                </Box>
              </Paper>
            ))}
          </Stack>
        );

      case "table":
        return (
          <Stack spacing={spacing}>
            {/* Table Header */}
            <Box sx={{ display: "flex", gap: 1 }}>
              {Array.from({ length: columns }).map((_, colIndex) => (
                <Box key={`header-${colIndex}`} sx={{ flex: 1 }}>
                  <Skeleton animation={animation} height={40} />
                </Box>
              ))}
            </Box>
            {/* Table Rows */}
            {Array.from({ length: rows }).map((_, rowIndex) => (
              <Box sx={{ display: "flex", gap: 1 }} key={`row-${rowIndex}`}>
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <Box key={`cell-${rowIndex}-${colIndex}`} sx={{ flex: 1 }}>
                    <Skeleton animation={animation} height={32} />
                  </Box>
                ))}
              </Box>
            ))}
          </Stack>
        );

      case "profile":
        return (
          <Card elevation={1}>
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  alignItems: "center",
                  mb: spacing,
                }}
              >
                <Skeleton
                  variant="circular"
                  width={80}
                  height={80}
                  animation={animation}
                />
                <Box sx={{ flex: 1 }}>
                  <Skeleton animation={animation} width="40%" height={32} />
                  <Skeleton animation={animation} width="60%" />
                </Box>
              </Box>
              <Stack spacing={1}>
                {Array.from({ length: rows }).map((_, index) => (
                  <Skeleton key={index} animation={animation} />
                ))}
              </Stack>
            </CardContent>
          </Card>
        );

      case "article":
        return (
          <Card elevation={1}>
            <CardContent>
              <Skeleton
                animation={animation}
                width="80%"
                height={40}
                sx={{ mb: 2 }}
              />
              <Skeleton
                variant="rectangular"
                height={200}
                animation={animation}
                sx={{ mb: 2, borderRadius: 2 }}
              />
              <Stack spacing={1}>
                {Array.from({ length: rows }).map((_, index) => (
                  <Skeleton key={index} animation={animation} />
                ))}
              </Stack>
            </CardContent>
          </Card>
        );

      case "custom":
      case "text":
      default:
        if (isGridLayout) {
          return (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: `repeat(${columns}, 1fr)`,
                gap: spacing,
              }}
            >
              {Array.from({ length: totalItems }).map((_, index) => (
                <Skeleton
                  key={index}
                  variant={variant}
                  animation={animation}
                  width={width}
                  height={height}
                />
              ))}
            </Box>
          );
        }

        return (
          <Stack spacing={spacing}>
            {Array.from({ length: rows }).map((_, index) => (
              <Skeleton
                key={index}
                variant={variant}
                animation={animation}
                width={width}
                height={height}
              />
            ))}
          </Stack>
        );
    }
  };

  return (
    <Box data-testid={testId} className={className}>
      {renderLayout()}
    </Box>
  );
}
