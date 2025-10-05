/**
 * Custom hook for NotificationToast component logic.
 */

import { useCallback, useEffect, useMemo, useRef } from "react";

import type { Notification, ToastPosition } from "./types";

/**
 * Hook parameters.
 */
interface UseNotificationToastParams {
  notifications: Notification[];
  position: ToastPosition;
  maxVisible: number;
  onDismiss: (id: string) => void;
}

/**
 * Hook return value.
 */
interface UseNotificationToastReturn {
  /**
   * Visible notifications (limited by maxVisible).
   */
  visibleNotifications: Notification[];

  /**
   * Computed position styles for the toast container.
   */
  positionStyles: Record<string, string | number>;

  /**
   * Handler to dismiss a notification.
   */
  handleDismiss: (id: string) => void;
}

/**
 * Position style mappings.
 */
const POSITION_STYLES: Record<
  ToastPosition,
  Record<string, string | number>
> = {
  "top-left": { top: 16, left: 16 },
  "top-center": { top: 16, left: "50%", transform: "translateX(-50%)" },
  "top-right": { top: 16, right: 16 },
  "bottom-left": { bottom: 16, left: 16 },
  "bottom-center": { bottom: 16, left: "50%", transform: "translateX(-50%)" },
  "bottom-right": { bottom: 16, right: 16 },
};

/**
 * Encapsulates business logic for the NotificationToast component.
 *
 * Features:
 * - Auto-dismiss timers for each notification
 * - Limits visible notifications
 * - Position-based styling
 * - Cleanup on unmount
 *
 * @param params - Hook configuration parameters.
 * @returns Computed values and handlers for rendering toasts.
 */
export function useNotificationToast({
  notifications,
  position,
  maxVisible,
  onDismiss,
}: UseNotificationToastParams): UseNotificationToastReturn {
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(
    new Map(),
  );

  // Limit visible notifications
  const visibleNotifications = useMemo(
    () => notifications.slice(0, maxVisible),
    [notifications, maxVisible],
  );

  // Get position styles
  const positionStyles = useMemo(() => POSITION_STYLES[position], [position]);

  // Handle dismiss
  const handleDismiss = useCallback(
    (id: string) => {
      const notification = notifications.find((n) => n.id === id);
      if (notification?.onDismiss) {
        notification.onDismiss();
      }
      onDismiss(id);

      // Clear timer if exists
      const timer = timersRef.current.get(id);
      if (timer) {
        clearTimeout(timer);
        timersRef.current.delete(id);
      }
    },
    [notifications, onDismiss],
  );

  // Setup auto-dismiss timers
  useEffect(() => {
    visibleNotifications.forEach((notification) => {
      const { id, duration = 5000 } = notification;

      // Skip if duration is 0 (manual dismiss only) or timer already exists
      if (duration === 0 || timersRef.current.has(id)) {
        return;
      }

      const timer = setTimeout(() => {
        handleDismiss(id);
      }, duration);

      timersRef.current.set(id, timer);
    });

    // Cleanup timers for notifications that are no longer visible
    const visibleIds = new Set(visibleNotifications.map((n) => n.id));
    timersRef.current.forEach((timer, id) => {
      if (!visibleIds.has(id)) {
        clearTimeout(timer);
        timersRef.current.delete(id);
      }
    });
  }, [visibleNotifications, handleDismiss]);

  // Cleanup all timers on unmount
  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  return {
    visibleNotifications,
    positionStyles,
    handleDismiss,
  };
}
