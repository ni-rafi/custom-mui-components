/**
 * Notification toast component with queue management and auto-dismiss.
 */

import { Box } from "@mui/material";
import type { JSX } from "react";

import { ToastItem } from "./ToastItem";
import type { NotificationToastProps } from "./types";
import { useNotificationToast } from "./useNotificationToast";

/**
 * Renders a queue of notification toasts with configurable positioning and behavior.
 *
 * Features:
 * - Multiple severity levels (success, error, warning, info)
 * - Auto-dismiss with configurable duration
 * - Manual dismiss option
 * - Action buttons
 * - Position control
 * - Queue management with max visible limit
 * - Smooth slide-in animations
 *
 * @param props - Component properties.
 * @returns Notification toast container or null if no notifications.
 */
export function NotificationToast({
  notifications,
  position = "top-right",
  maxVisible = 3,
  onDismiss,
  testId = "notification-toast",
}: NotificationToastProps): JSX.Element | null {
  const { visibleNotifications, positionStyles, handleDismiss } =
    useNotificationToast({
      notifications,
      position,
      maxVisible,
      onDismiss,
    });

  if (visibleNotifications.length === 0) {
    return null;
  }

  return (
    <Box
      data-testid={testId}
      sx={{
        position: "fixed",
        zIndex: (theme) => theme.zIndex.snackbar,
        pointerEvents: "none",
        ...positionStyles,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          pointerEvents: "auto",
        }}
      >
        {visibleNotifications.map((notification, index) => (
          <ToastItem
            key={notification.id}
            notification={notification}
            onDismiss={handleDismiss}
            index={index}
          />
        ))}
      </Box>
    </Box>
  );
}
