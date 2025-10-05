/**
 * Custom hook for ErrorState component logic.
 */

import { useCallback, useState } from "react";

import type { ErrorSeverity } from "./types";

/**
 * Hook parameters.
 */
interface UseErrorStateParams {
  severity: ErrorSeverity;
  showDetails: boolean;
  onRetry?: () => void;
}

/**
 * Hook return value.
 */
interface UseErrorStateReturn {
  /**
   * Whether technical details are expanded.
   */
  detailsExpanded: boolean;

  /**
   * Toggle details expansion.
   */
  toggleDetails: () => void;

  /**
   * Handle retry button click.
   */
  handleRetry: () => void;

  /**
   * Icon color based on severity.
   */
  iconColor: "error" | "warning";
}

/**
 * Encapsulates business logic for the ErrorState component.
 *
 * Features:
 * - Details expansion toggle
 * - Retry handling
 * - Severity-based styling
 *
 * @param params - Hook configuration parameters.
 * @returns Computed values and handlers for the error state.
 */
export function useErrorState({
  severity,
  onRetry,
}: UseErrorStateParams): UseErrorStateReturn {
  const [detailsExpanded, setDetailsExpanded] = useState(false);

  const toggleDetails = useCallback(() => {
    setDetailsExpanded((prev) => !prev);
  }, []);

  const handleRetry = useCallback(() => {
    if (onRetry) {
      onRetry();
    }
  }, [onRetry]);

  const iconColor = severity === "error" ? "error" : "warning";

  return {
    detailsExpanded,
    toggleDetails,
    handleRetry,
    iconColor,
  };
}
