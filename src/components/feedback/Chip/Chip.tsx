/**
 * Chip component for tags and filters.
 */

import CancelIcon from "@mui/icons-material/Cancel";
import { Paper, styled } from "@mui/material";

import type { ChipProps } from "./types";
import { useChip } from "./useChip";

// Styled Paper component for chip with MUI design
const StyledChip = styled(Paper, {
  shouldForwardProp: (prop) =>
    !["chipColor", "chipSize", "chipVariant", "clickable", "selected"].includes(
      prop as string,
    ),
})<{
  chipColor: ChipProps["color"];
  chipSize: ChipProps["size"];
  chipVariant: ChipProps["variant"];
  clickable?: boolean;
  selected?: boolean;
}>(({
  theme,
  chipColor = "default",
  chipSize = "medium",
  chipVariant = "filled",
  clickable,
  selected,
}) => {
  // Color mappings
  const colorMap: Record<string, { bg: string; text: string; border: string }> =
    {
      default: {
        bg:
          theme.palette.mode === "dark"
            ? theme.palette.grey[700]
            : theme.palette.grey[300],
        text: theme.palette.text.primary,
        border:
          theme.palette.mode === "dark"
            ? theme.palette.grey[600]
            : theme.palette.grey[400],
      },
      primary: {
        bg:
          chipVariant === "filled" ? theme.palette.primary.main : "transparent",
        text:
          chipVariant === "filled"
            ? theme.palette.primary.contrastText
            : theme.palette.primary.main,
        border: theme.palette.primary.main,
      },
      secondary: {
        bg:
          chipVariant === "filled"
            ? theme.palette.secondary.main
            : "transparent",
        text:
          chipVariant === "filled"
            ? theme.palette.secondary.contrastText
            : theme.palette.secondary.main,
        border: theme.palette.secondary.main,
      },
      success: {
        bg:
          chipVariant === "filled" ? theme.palette.success.main : "transparent",
        text:
          chipVariant === "filled"
            ? theme.palette.success.contrastText
            : theme.palette.success.main,
        border: theme.palette.success.main,
      },
      error: {
        bg: chipVariant === "filled" ? theme.palette.error.main : "transparent",
        text:
          chipVariant === "filled"
            ? theme.palette.error.contrastText
            : theme.palette.error.main,
        border: theme.palette.error.main,
      },
      warning: {
        bg:
          chipVariant === "filled" ? theme.palette.warning.main : "transparent",
        text:
          chipVariant === "filled"
            ? theme.palette.warning.contrastText
            : theme.palette.warning.main,
        border: theme.palette.warning.main,
      },
      info: {
        bg: chipVariant === "filled" ? theme.palette.info.main : "transparent",
        text:
          chipVariant === "filled"
            ? theme.palette.info.contrastText
            : theme.palette.info.main,
        border: theme.palette.info.main,
      },
    };

  // Size mappings
  const sizeMap = {
    small: {
      height: 24,
      fontSize: "0.8125rem",
      padding: "0 8px",
      iconSize: 16,
    },
    medium: {
      height: 32,
      fontSize: "0.875rem",
      padding: "0 12px",
      iconSize: 18,
    },
  };

  const colors = colorMap[chipColor];
  const sizes = sizeMap[chipSize];

  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: sizes.height,
    padding: sizes.padding,
    fontSize: sizes.fontSize,
    fontWeight: 500,
    backgroundColor: colors.bg,
    color: colors.text,
    border: chipVariant === "outlined" ? `1px solid ${colors.border}` : "none",
    borderRadius:
      typeof theme.shape.borderRadius === "number"
        ? theme.shape.borderRadius * 4
        : `calc(${theme.shape.borderRadius} * 4)`,
    lineHeight: 1,
    whiteSpace: "nowrap",
    cursor: clickable ? "pointer" : "default",
    transition: theme.transitions.create(
      ["background-color", "box-shadow", "transform"],
      {
        duration: theme.transitions.duration.short,
      },
    ),
    userSelect: "none",
    ...(selected && {
      backgroundColor: chipVariant === "filled" ? colors.bg : colors.border,
      color:
        chipVariant === "filled"
          ? colors.text
          : theme.palette.getContrastText(colors.border),
      fontWeight: 600,
    }),
    ...(clickable && {
      "&:hover": {
        backgroundColor:
          chipVariant === "filled"
            ? theme.palette.mode === "dark"
              ? `${colors.bg}dd`
              : `${colors.bg}cc`
            : `${colors.border}22`,
        transform: "scale(1.02)",
        boxShadow: theme.shadows[2],
      },
      "&:active": {
        transform: "scale(0.98)",
      },
    }),
    "&:disabled": {
      opacity: 0.5,
      cursor: "not-allowed",
      pointerEvents: "none",
    },
  };
});

// Icon wrapper
const IconWrapper = styled("span")<{ size: ChipProps["size"] }>(
  ({ size = "medium" }) => ({
    display: "inline-flex",
    alignItems: "center",
    marginRight: size === "small" ? 4 : 6,
    fontSize: size === "small" ? 16 : 18,
  }),
);

// Delete icon wrapper
const DeleteIconWrapper = styled("span")<{ size: ChipProps["size"] }>(
  ({ theme, size = "medium" }) => ({
    display: "inline-flex",
    alignItems: "center",
    marginLeft: size === "small" ? 4 : 6,
    fontSize: size === "small" ? 16 : 18,
    cursor: "pointer",
    opacity: 0.7,
    transition: theme.transitions.create(["opacity", "transform"], {
      duration: theme.transitions.duration.shortest,
    }),
    "&:hover": {
      opacity: 1,
      transform: "scale(1.1)",
    },
  }),
);

/**
 * Chip component for displaying tags and filters.
 *
 * @param props - Chip configuration.
 * @returns Rendered chip component.
 */
export function Chip({
  label,
  variant = "filled",
  color = "default",
  size = "medium",
  icon,
  avatar,
  onDelete,
  deleteIcon,
  onClick,
  disabled = false,
  selected = false,
  className,
  testId = "chip",
}: ChipProps) {
  const { isClickable, isDeletable, handleClick, handleDelete } = useChip({
    onClick,
    onDelete,
    disabled,
  });

  return (
    <StyledChip
      elevation={variant === "filled" ? 1 : 0}
      chipColor={color}
      chipSize={size}
      chipVariant={variant}
      clickable={isClickable}
      selected={selected}
      className={className}
      onClick={handleClick}
      data-testid={testId}
      sx={{
        ...(disabled && {
          opacity: 0.5,
          cursor: "not-allowed",
          pointerEvents: "none",
        }),
      }}
    >
      {avatar && <IconWrapper size={size}>{avatar}</IconWrapper>}
      {icon && !avatar && <IconWrapper size={size}>{icon}</IconWrapper>}
      <span>{label}</span>
      {isDeletable && (
        <DeleteIconWrapper
          size={size}
          onClick={handleDelete}
          data-testid={`${testId}-delete`}
          role="button"
          aria-label="Delete"
        >
          {deleteIcon ?? <CancelIcon fontSize="inherit" />}
        </DeleteIconWrapper>
      )}
    </StyledChip>
  );
}
