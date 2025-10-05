/**
 * Alert banner component for displaying important messages and notifications.
 */

import CloseIcon from "@mui/icons-material/Close";
import {
  Alert,
  AlertTitle,
  Box,
  Button,
  Collapse,
  IconButton,
} from "@mui/material";
import type { JSX } from "react";

import type { AlertBannerProps } from "./types";
import { useAlertBanner } from "./useAlertBanner";

/**
 * Renders an alert banner with configurable severity, actions, and dismissal.
 *
 * Features:
 * - 4 severity levels (success, error, warning, info)
 * - 3 visual variants (filled, outlined, standard)
 * - Optional title and action button
 * - Dismissible with smooth collapse animation
 * - Full accessibility with appropriate ARIA roles
 * - Responsive and theme-aware
 *
 * @param props - Component properties.
 * @returns Alert banner element or null if dismissed.
 */
export function AlertBanner({
  message,
  severity = "info",
  variant = "standard",
  title,
  dismissible = false,
  onDismiss,
  action,
  showIcon = true,
  fullWidth = false,
  className,
  testId = "alert-banner",
}: AlertBannerProps): JSX.Element {
  const { isVisible, handleDismiss, ariaRole } = useAlertBanner({
    dismissible,
    onDismiss,
    severity,
  });

  return (
    <Collapse in={isVisible} timeout={300}>
      <Box
        data-testid={testId}
        className={className}
        sx={{
          width: fullWidth ? "100%" : "auto",
        }}
      >
        <Alert
          severity={severity}
          variant={variant}
          icon={showIcon ? undefined : false}
          role={ariaRole}
          action={
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {action && (
                <Button
                  size="small"
                  variant="text"
                  onClick={action.onClick}
                  sx={{
                    color: "inherit",
                    fontWeight: 600,
                    textTransform: "none",
                    minWidth: "auto",
                  }}
                >
                  {action.label}
                </Button>
              )}
              {dismissible && (
                <IconButton
                  size="small"
                  onClick={handleDismiss}
                  sx={{ color: "inherit" }}
                  aria-label="Dismiss alert"
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
          }
          sx={{
            borderRadius: 2,
            "& .MuiAlert-message": {
              width: "100%",
              py: 0.5,
            },
          }}
        >
          {title && (
            <AlertTitle sx={{ fontWeight: 600, mb: 0.5 }}>{title}</AlertTitle>
          )}
          {message}
        </Alert>
      </Box>
    </Collapse>
  );
}
