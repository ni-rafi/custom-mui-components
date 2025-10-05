/**
 * Custom hook for Select component logic.
 */

import type React from "react";
import { useCallback, useMemo, useState } from "react";

interface UseSelectProps {
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (event: React.ChangeEvent<{ value: unknown }>) => void;
  error?: string;
  disabled?: boolean;
}

interface UseSelectReturn {
  internalValue: string | number;
  hasError: boolean;
  isInteractive: boolean;
  handleChange: (event: React.ChangeEvent<{ value: unknown }>) => void;
}

/**
 * Hook to manage select state and interactions.
 *
 * @param props - Select configuration.
 * @returns Select state and handlers.
 */
export function useSelect({
  value,
  defaultValue = "",
  onChange,
  error,
  disabled = false,
}: UseSelectProps): UseSelectReturn {
  const [internalValue, setInternalValue] = useState<string | number>(
    defaultValue,
  );

  // Determine if controlled or uncontrolled
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  // Determine validation state
  const hasError = useMemo(() => !!error, [error]);

  // Determine if field is interactive
  const isInteractive = useMemo(() => !disabled, [disabled]);

  // Handle value change
  const handleChange = useCallback(
    (event: React.ChangeEvent<{ value: unknown }>) => {
      if (!isInteractive) return;

      const newValue = event.target.value as string | number;

      if (!isControlled) {
        setInternalValue(newValue);
      }

      onChange?.(event);
    },
    [isControlled, isInteractive, onChange],
  );

  return {
    internalValue: currentValue,
    hasError,
    isInteractive,
    handleChange,
  };
}
