/**
 * ActionButton component for consistent button styling and behavior.
 */

import CancelIcon from "@mui/icons-material/Cancel";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CreateIcon from "@mui/icons-material/Create";
import DeleteIcon from "@mui/icons-material/Delete";
import DraftsIcon from "@mui/icons-material/Drafts";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import SendIcon from "@mui/icons-material/Send";
import { Button, CircularProgress } from "@mui/material";
import { styled } from "@mui/material/styles";
import type React from "react";

import type { ActionButtonProps, ButtonVariant } from "./types";
import { useActionButton } from "./useActionButton";

// Styled button with custom variants
const StyledButton = styled(Button, {
  shouldForwardProp: (prop) => !["buttonVariant"].includes(prop as string),
})<{ buttonVariant: ButtonVariant }>(({ theme, buttonVariant }) => {
  const variantStyles = {
    primary: {
      backgroundColor: theme.palette.primary.main,
      color: theme.palette.primary.contrastText,
      "&:hover": {
        backgroundColor: theme.palette.primary.dark,
      },
    },
    secondary: {
      backgroundColor: theme.palette.secondary.main,
      color: theme.palette.secondary.contrastText,
      "&:hover": {
        backgroundColor: theme.palette.secondary.dark,
      },
    },
    danger: {
      backgroundColor: theme.palette.error.main,
      color: theme.palette.error.contrastText,
      "&:hover": {
        backgroundColor: theme.palette.error.dark,
      },
    },
    outlined: {
      backgroundColor: "transparent",
      color: theme.palette.text.primary,
      border: `1px solid ${theme.palette.divider}`,
      "&:hover": {
        backgroundColor: theme.palette.action.hover,
        borderColor: theme.palette.text.primary,
      },
    },
    text: {
      backgroundColor: "transparent",
      color: theme.palette.text.primary,
      "&:hover": {
        backgroundColor: theme.palette.action.hover,
      },
    },
  };

  return {
    ...variantStyles[buttonVariant],
    textTransform: "none",
    fontWeight: 600,
    transition: theme.transitions.create(
      ["background-color", "box-shadow", "border-color"],
      {
        duration: theme.transitions.duration.short,
      },
    ),
  };
});

/**
 * Icon map for action types.
 */
const iconMap: Record<string, React.ReactNode> = {
  CheckCircle: <CheckCircleIcon />,
  Save: <SaveIcon />,
  Delete: <DeleteIcon />,
  Cancel: <CancelIcon />,
  Drafts: <DraftsIcon />,
  Send: <SendIcon />,
  Edit: <EditIcon />,
  Create: <CreateIcon />,
};

/**
 * Gets the icon component based on icon name.
 */
function getIconComponent(
  iconName?: string,
  startIcon?: React.ReactNode,
  hideIcon?: boolean,
): React.ReactNode | undefined {
  if (hideIcon) return undefined;
  if (startIcon) return startIcon;
  if (iconName && iconMap[iconName]) return iconMap[iconName];
  return undefined;
}

/**
 * Versatile action button with loading states and semantic variants.
 *
 * @param props - Button configuration.
 * @returns Rendered button component.
 */
export function ActionButton({
  children,
  variant,
  size = "medium",
  action,
  loading = false,
  loadingText,
  disabled = false,
  fullWidth = false,
  startIcon,
  endIcon,
  hideIcon = false,
  onClick,
  type = "button",
  className,
  testId = "action-button",
}: ActionButtonProps) {
  const { computedVariant, isDisabled, displayText, iconName } =
    useActionButton({
      variant,
      action,
      loading,
      disabled,
      children,
      loadingText,
    });

  const displayIcon = getIconComponent(iconName, startIcon, hideIcon);

  return (
    <StyledButton
      buttonVariant={computedVariant}
      size={size}
      disabled={isDisabled}
      fullWidth={fullWidth}
      startIcon={
        loading ? (
          <CircularProgress
            size={size === "small" ? 14 : size === "large" ? 20 : 16}
            sx={{
              color: "currentColor !important",
              "& svg": {
                color: "currentColor !important",
              },
            }}
            data-testid={`${testId}-spinner`}
          />
        ) : (
          displayIcon
        )
      }
      endIcon={loading ? undefined : endIcon}
      onClick={onClick}
      type={type}
      className={className}
      data-testid={testId}
    >
      {displayText}
    </StyledButton>
  );
}
