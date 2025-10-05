/**
 * Empty state component for displaying friendly messages when no data is available.
 */

import InboxIcon from "@mui/icons-material/Inbox";
import { Box, Button, Stack, Typography } from "@mui/material";
import type { JSX } from "react";

import type { EmptyStateProps } from "./types";
import { useEmptyState } from "./useEmptyState";

/**
 * Renders an empty state with optional icon, actions, and customizable content.
 *
 * Features:
 * - 3 size variants (small, medium, large)
 * - Custom icon or illustration support
 * - Primary and secondary action buttons
 * - Responsive and theme-aware
 * - Accessible with proper semantic structure
 *
 * @param props - Component properties.
 * @returns Empty state element.
 */
export function EmptyState({
  title,
  description,
  icon,
  size = "medium",
  primaryAction,
  secondaryAction,
  illustration,
  showDefaultIcon = true,
  className,
  testId = "empty-state",
}: EmptyStateProps): JSX.Element {
  const {
    iconSize,
    shouldShowVisual,
    spacing,
    titleVariant,
    descriptionVariant,
  } = useEmptyState({
    size,
    hasIllustration: !!illustration,
    hasIcon: !!icon,
    showDefaultIcon,
  });

  return (
    <Box
      data-testid={testId}
      className={className}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        py: spacing * 2,
        px: 2,
      }}
    >
      <Stack spacing={spacing} alignItems="center" sx={{ maxWidth: 480 }}>
        {/* Visual: Illustration, Icon, or Default Icon */}
        {shouldShowVisual && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "text.secondary",
              opacity: 0.6,
            }}
          >
            {illustration ? (
              <Box
                component="img"
                src={illustration}
                alt=""
                sx={{
                  width: iconSize * 1.5,
                  height: iconSize * 1.5,
                  objectFit: "contain",
                }}
              />
            ) : icon ? (
              <Box sx={{ fontSize: iconSize }}>{icon}</Box>
            ) : (
              <InboxIcon sx={{ fontSize: iconSize }} />
            )}
          </Box>
        )}

        {/* Title */}
        <Typography
          variant={titleVariant}
          component="h2"
          sx={{
            fontWeight: 600,
            color: "text.primary",
          }}
        >
          {title}
        </Typography>

        {/* Description */}
        {description && (
          <Typography
            variant={descriptionVariant}
            sx={{
              color: "text.secondary",
              maxWidth: "100%",
            }}
          >
            {description}
          </Typography>
        )}

        {/* Actions */}
        {(primaryAction ?? secondaryAction) && (
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{ mt: 1, width: { xs: "100%", sm: "auto" } }}
          >
            {primaryAction && (
              <Button
                variant="contained"
                onClick={primaryAction.onClick}
                startIcon={primaryAction.icon}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                {primaryAction.label}
              </Button>
            )}
            {secondaryAction && (
              <Button
                variant="outlined"
                onClick={secondaryAction.onClick}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                {secondaryAction.label}
              </Button>
            )}
          </Stack>
        )}
      </Stack>
    </Box>
  );
}
