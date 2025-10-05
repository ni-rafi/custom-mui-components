/**
 * Type definitions for AlertBanner component.
 */

/**
 * Severity levels for alerts.
 */
export type AlertSeverity = "success" | "error" | "warning" | "info";

/**
 * Visual variants for the banner.
 */
export type AlertVariant = "filled" | "outlined" | "standard";

/**
 * Props for the AlertBanner component.
 */
export interface AlertBannerProps {
  /**
   * Alert message text.
   */
  message: string;

  /**
   * Severity level affecting color and icon.
   * @default 'info'
   */
  severity?: AlertSeverity;

  /**
   * Visual variant style.
   * @default 'standard'
   */
  variant?: AlertVariant;

  /**
   * Optional title displayed above the message.
   */
  title?: string;

  /**
   * Whether the alert can be dismissed.
   * @default false
   */
  dismissible?: boolean;

  /**
   * Callback when alert is dismissed.
   */
  onDismiss?: () => void;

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
   * Whether to show the alert icon.
   * @default true
   */
  showIcon?: boolean;

  /**
   * Whether the banner spans full width.
   * @default false
   */
  fullWidth?: boolean;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
