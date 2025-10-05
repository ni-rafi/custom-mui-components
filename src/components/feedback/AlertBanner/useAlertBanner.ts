/**
 * Custom hook for AlertBanner component logic.
 */

import { useCallback, useState } from "react";

import type { AlertSeverity } from "./types";

/**
 * Hook parameters.
 */
interface UseAlertBannerParams {
  dismissible: boolean;
  onDismiss?: () => void;
  severity: AlertSeverity;
}

/**
 * Hook return value.
 */
interface UseAlertBannerReturn {
  /**
   * Whether the alert is currently visible.
   */
  isVisible: boolean;

  /**
   * Handler to dismiss the alert.
   */
  handleDismiss: () => void;

  /**
   * ARIA role based on severity.
   */
  ariaRole: "alert" | "status";
}

/**
 * Encapsulates business logic for the AlertBanner component.
 *
 * Features:
 * - Visibility state management
 * - Dismiss handling with callback
 * - Appropriate ARIA role selection
 *
 * @param params - Hook configuration parameters.
 * @returns Computed values and handlers for rendering the alert.
 */
export function useAlertBanner({
  dismissible: _dismissible,
  onDismiss,
  severity,
}: UseAlertBannerParams): UseAlertBannerReturn {
  const [isVisible, setIsVisible] = useState(true);

  const handleDismiss = useCallback(() => {
    setIsVisible(false);
    if (onDismiss) {
      // Delay callback to allow exit animation
      setTimeout(onDismiss, 300);
    }
  }, [onDismiss]);

  // Use 'alert' for errors/warnings (assertive), 'status' for info/success (polite)
  const ariaRole =
    severity === "error" || severity === "warning" ? "alert" : "status";

  return {
    isVisible,
    handleDismiss,
    ariaRole,
  };
}
