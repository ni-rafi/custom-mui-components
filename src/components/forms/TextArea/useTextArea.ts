/**
 * Custom hook for TextArea component logic.
 */

import type React from "react";
import { useCallback, useMemo, useState } from "react";

interface UseTextAreaProps {
  value?: string;
  defaultValue?: string;
  onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  error?: string;
  disabled?: boolean;
  readOnly?: boolean;
  maxLength?: number;
}

interface UseTextAreaReturn {
  internalValue: string;
  hasError: boolean;
  isInteractive: boolean;
  charCount: number;
  handleChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

/**
 * Hook to manage textarea state and interactions.
 *
 * @param props - TextArea configuration.
 * @returns TextArea state and handlers.
 */
export function useTextArea({
  value,
  defaultValue = "",
  onChange,
  error,
  disabled = false,
  readOnly = false,
  maxLength,
}: UseTextAreaProps): UseTextAreaReturn {
  const [internalValue, setInternalValue] = useState(defaultValue);

  // Determine if controlled or uncontrolled
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  // Determine validation state
  const hasError = useMemo(() => !!error, [error]);

  // Determine if field is interactive
  const isInteractive = useMemo(
    () => !disabled && !readOnly,
    [disabled, readOnly],
  );

  // Calculate character count
  const charCount = useMemo(() => currentValue.length, [currentValue]);

  // Handle value change
  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (!isInteractive) return;

      const newValue = event.target.value;

      // Enforce maxLength if specified
      if (maxLength && newValue.length > maxLength) {
        return;
      }

      if (!isControlled) {
        setInternalValue(newValue);
      }

      onChange?.(event);
    },
    [isControlled, isInteractive, maxLength, onChange],
  );

  return {
    internalValue: currentValue,
    hasError,
    isInteractive,
    charCount,
    handleChange,
  };
}
