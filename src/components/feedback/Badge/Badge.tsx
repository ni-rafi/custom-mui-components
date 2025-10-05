/**
 * Badge component for status indicators and counters.
 */

import { Box, Paper, styled } from "@mui/material";

import type { BadgeProps } from "./types";
import { useBadge } from "./useBadge";

// Styled Paper component for badge with elevation and animations
const StyledBadge = styled(Paper, {
  shouldForwardProp: (prop) =>
    !["badgeColor", "badgeSize", "pulse", "clickable"].includes(prop as string),
})<{
  badgeColor: BadgeProps["color"];
  badgeSize: BadgeProps["size"];
  pulse?: boolean;
  clickable?: boolean;
}>(({
  theme,
  badgeColor = "default",
  badgeSize = "medium",
  pulse,
  clickable,
}) => {
  // Color mappings
  const colorMap: Record<string, { bg: string; text: string }> = {
    default: {
      bg:
        theme.palette.mode === "dark"
          ? theme.palette.grey[700]
          : theme.palette.grey[300],
      text: theme.palette.text.primary,
    },
    primary: {
      bg: theme.palette.primary.main,
      text: theme.palette.primary.contrastText,
    },
    secondary: {
      bg: theme.palette.secondary.main,
      text: theme.palette.secondary.contrastText,
    },
    success: {
      bg: theme.palette.success.main,
      text: theme.palette.success.contrastText,
    },
    error: {
      bg: theme.palette.error.main,
      text: theme.palette.error.contrastText,
    },
    warning: {
      bg: theme.palette.warning.main,
      text: theme.palette.warning.contrastText,
    },
    info: {
      bg: theme.palette.info.main,
      text: theme.palette.info.contrastText,
    },
  };

  // Size mappings
  const sizeMap = {
    small: {
      fontSize: "0.625rem",
      padding: "2px 4px",
      minWidth: 16,
      height: 16,
    },
    medium: {
      fontSize: "0.75rem",
      padding: "3px 6px",
      minWidth: 20,
      height: 20,
    },
    large: {
      fontSize: "0.875rem",
      padding: "4px 8px",
      minWidth: 24,
      height: 24,
    },
  };

  const colors = colorMap[badgeColor];
  const sizes = sizeMap[badgeSize];
  const computedBorderRadius =
    typeof theme.shape.borderRadius === "number"
      ? theme.shape.borderRadius * 3
      : `calc(${theme.shape.borderRadius} * 3)`;

  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.bg,
    color: colors.text,
    fontSize: sizes.fontSize,
    fontWeight: 600,
    padding: sizes.padding,
    minWidth: sizes.minWidth,
    height: sizes.height,
    borderRadius: computedBorderRadius,
    lineHeight: 1,
    whiteSpace: "nowrap",
    transition: theme.transitions.create(["transform", "box-shadow"], {
      duration: theme.transitions.duration.short,
    }),
    cursor: clickable ? "pointer" : "default",
    ...(clickable && {
      "&:hover": {
        transform: "scale(1.05)",
        boxShadow: theme.shadows[4],
      },
      "&:active": {
        transform: "scale(0.98)",
      },
    }),
    ...(pulse && {
      animation: "badge-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      "@keyframes badge-pulse": {
        "0%, 100%": {
          opacity: 1,
        },
        "50%": {
          opacity: 0.7,
        },
      },
    }),
  };
});

// Styled dot badge
const DotBadge = styled(Paper, {
  shouldForwardProp: (prop) =>
    !["badgeColor", "badgeSize", "pulse"].includes(prop as string),
})<{
  badgeColor: BadgeProps["color"];
  badgeSize: BadgeProps["size"];
  pulse?: boolean;
}>(({ theme, badgeColor = "default", badgeSize = "medium", pulse }) => {
  const colorMap: Record<string, string> = {
    default:
      theme.palette.mode === "dark"
        ? theme.palette.grey[700]
        : theme.palette.grey[300],
    primary: theme.palette.primary.main,
    secondary: theme.palette.secondary.main,
    success: theme.palette.success.main,
    error: theme.palette.error.main,
    warning: theme.palette.warning.main,
    info: theme.palette.info.main,
  };

  const sizeMap = {
    small: 6,
    medium: 8,
    large: 10,
  };

  return {
    width: sizeMap[badgeSize],
    height: sizeMap[badgeSize],
    borderRadius: "50%",
    backgroundColor: colorMap[badgeColor],
    ...(pulse && {
      animation: "dot-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      "@keyframes dot-pulse": {
        "0%, 100%": {
          opacity: 1,
          transform: "scale(1)",
        },
        "50%": {
          opacity: 0.5,
          transform: "scale(1.2)",
        },
      },
    }),
  };
});

// Position mappings for overlay badges
const getPositionStyles = (
  position: BadgeProps["position"],
  size: BadgeProps["size"],
) => {
  const offset = size === "small" ? -4 : size === "large" ? -8 : -6;

  const positions: Record<string, object> = {
    "top-right": { top: offset, right: offset },
    "top-left": { top: offset, left: offset },
    "bottom-right": { bottom: offset, right: offset },
    "bottom-left": { bottom: offset, left: offset },
    "top-center": { top: offset, left: "50%", transform: "translateX(-50%)" },
    "bottom-center": {
      bottom: offset,
      left: "50%",
      transform: "translateX(-50%)",
    },
  };

  return positions[position ?? "top-right"];
};

/**
 * Badge component for displaying status indicators and counters.
 *
 * @param props - Badge configuration.
 * @returns Rendered badge component.
 */
export function Badge({
  content,
  variant = "standard",
  color = "default",
  size = "medium",
  max = 99,
  showZero = false,
  position = "top-right",
  children,
  invisible = false,
  pulse = false,
  className,
  onClick,
  testId = "badge",
}: BadgeProps) {
  const { displayContent, isVisible } = useBadge({
    content,
    max,
    showZero,
    invisible,
  });

  // Render dot variant (always visible unless explicitly invisible)
  if (variant === "dot") {
    const dotBadge = !invisible ? (
      <DotBadge
        elevation={2}
        badgeColor={color}
        badgeSize={size}
        pulse={pulse}
        className={className}
        data-testid={testId}
      />
    ) : null;

    if (children) {
      return (
        <Box sx={{ position: "relative", display: "inline-flex" }}>
          {children}
          {dotBadge && (
            <Box
              sx={{
                position: "absolute",
                ...getPositionStyles(position, size),
              }}
            >
              {dotBadge}
            </Box>
          )}
        </Box>
      );
    }

    return dotBadge;
  }

  // Render standard or pill variant
  const badge = isVisible ? (
    <StyledBadge
      elevation={2}
      badgeColor={color}
      badgeSize={size}
      pulse={pulse}
      clickable={!!onClick}
      className={className}
      onClick={onClick}
      data-testid={testId}
      sx={variant === "pill" ? { borderRadius: 999 } : undefined}
    >
      {displayContent}
    </StyledBadge>
  ) : null;

  // Overlay mode with children
  if (children) {
    return (
      <Box sx={{ position: "relative", display: "inline-flex" }}>
        {children}
        {badge && (
          <Box
            sx={{ position: "absolute", ...getPositionStyles(position, size) }}
          >
            {badge}
          </Box>
        )}
      </Box>
    );
  }

  // Standalone mode
  return badge;
}
