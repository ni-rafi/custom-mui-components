/**
 * Type definitions for NotificationToast component.
 */

/**
 * Severity levels for notifications.
 */
export type NotificationSeverity = "success" | "error" | "warning" | "info";

/**
 * Position of the toast on screen.
 */
export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

/**
 * Individual notification item.
 */
export interface Notification {
  /**
   * Unique identifier for the notification.
   */
  id: string;

  /**
   * Notification message text.
   */
  message: string;

  /**
   * Severity level affecting color and icon.
   * @default 'info'
   */
  severity?: NotificationSeverity;

  /**
   * Optional title displayed above the message.
   */
  title?: string;

  /**
   * Auto-dismiss duration in milliseconds. Set to 0 to disable.
   * @default 5000
   */
  duration?: number;

  /**
   * Whether the notification can be manually dismissed.
   * @default true
   */
  dismissible?: boolean;

  /**
   * Optional action button configuration.
   */
  action?: {
    /**
     * Action button label.
     */
    label: string;

    /**
     * Callback when action is clicked.
     */
    onClick: () => void;
  };

  /**
   * Callback when notification is dismissed.
   */
  onDismiss?: () => void;
}

/**
 * Props for the NotificationToast component.
 */
export interface NotificationToastProps {
  /**
   * Array of active notifications to display.
   */
  notifications: Notification[];

  /**
   * Position where toasts appear on screen.
   * @default 'top-right'
   */
  position?: ToastPosition;

  /**
   * Maximum number of visible notifications.
   * @default 3
   */
  maxVisible?: number;

  /**
   * Callback to remove a notification by ID.
   */
  onDismiss: (id: string) => void;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
