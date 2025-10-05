/**
 * Individual toast notification item component.
 */

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloseIcon from "@mui/icons-material/Close";
import ErrorIcon from "@mui/icons-material/Error";
import InfoIcon from "@mui/icons-material/Info";
import WarningIcon from "@mui/icons-material/Warning";
import {
  Alert,
  AlertTitle,
  Box,
  Button,
  IconButton,
  Slide,
} from "@mui/material";
import type { JSX } from "react";

import type { Notification, NotificationSeverity } from "./types";

interface ToastItemProps {
  notification: Notification;
  onDismiss: (id: string) => void;
  index: number;
}

/**
 * Icon mapping for each severity level.
 */
const SEVERITY_ICONS: Record<NotificationSeverity, JSX.Element> = {
  success: <CheckCircleIcon />,
  error: <ErrorIcon />,
  warning: <WarningIcon />,
  info: <InfoIcon />,
};

/**
 * Renders a single toast notification with animations and actions.
 *
 * @param props - Component properties.
 * @returns Toast item element.
 */
export function ToastItem({
  notification,
  onDismiss,
  index,
}: ToastItemProps): JSX.Element {
  const {
    id,
    message,
    severity = "info",
    title,
    dismissible = true,
    action,
  } = notification;

  const handleClose = () => {
    onDismiss(id);
  };

  const handleAction = () => {
    if (action?.onClick) {
      action.onClick();
      onDismiss(id);
    }
  };

  return (
    <Slide
      in
      direction="left"
      timeout={300}
      style={{
        transitionDelay: `${index * 50}ms`,
      }}
    >
      <Box
        sx={{
          mb: 1,
          minWidth: 320,
          maxWidth: 500,
        }}
      >
        <Alert
          severity={severity}
          icon={SEVERITY_ICONS[severity]}
          action={
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {action && (
                <Button
                  size="small"
                  variant="text"
                  onClick={handleAction}
                  sx={{
                    color: "inherit",
                    fontWeight: 600,
                    textTransform: "none",
                  }}
                >
                  {action.label}
                </Button>
              )}
              {dismissible && (
                <IconButton
                  size="small"
                  onClick={handleClose}
                  sx={{ color: "inherit" }}
                  aria-label="Close notification"
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
          }
          sx={{
            boxShadow: 4,
            borderRadius: 2,
            "& .MuiAlert-message": {
              width: "100%",
            },
          }}
        >
          {title && <AlertTitle sx={{ fontWeight: 600 }}>{title}</AlertTitle>}
          {message}
        </Alert>
      </Box>
    </Slide>
  );
}
