/**
 * Custom hook for ProgressBar component logic.
 */

import { useMemo } from "react";

interface UseProgressBarProps {
  value?: number;
  buffer?: number;
  showLabel?: boolean;
  label?: string;
  indeterminate?: boolean;
}

interface UseProgressBarReturn {
  normalizedValue: number;
  normalizedBuffer: number;
  displayLabel: string | null;
  isIndeterminate: boolean;
}

/**
 * Hook to manage progress bar state and calculations.
 *
 * @param props - Progress bar configuration.
 * @returns Normalized values and computed properties.
 */
export function useProgressBar({
  value = 0,
  buffer,
  showLabel = false,
  label,
  indeterminate = false,
}: UseProgressBarProps): UseProgressBarReturn {
  // Normalize progress value to 0-100 range
  const normalizedValue = useMemo(() => {
    if (indeterminate) return 0;
    return Math.min(Math.max(value, 0), 100);
  }, [value, indeterminate]);

  // Normalize buffer value to 0-100 range
  const normalizedBuffer = useMemo(() => {
    if (buffer === undefined) return 0;
    return Math.min(Math.max(buffer, 0), 100);
  }, [buffer]);

  // Compute display label
  const displayLabel = useMemo(() => {
    if (!showLabel && !label) return null;
    if (label) return label;
    if (indeterminate) return "Loading...";
    return `${Math.round(normalizedValue)}%`;
  }, [showLabel, label, indeterminate, normalizedValue]);

  // Determine if progress is indeterminate
  const isIndeterminate = useMemo(() => indeterminate, [indeterminate]);

  return {
    normalizedValue,
    normalizedBuffer,
    displayLabel,
    isIndeterminate,
  };
}
