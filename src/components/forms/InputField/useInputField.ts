/**
 * Custom hook for InputField component logic.
 */

import type React from "react";
import { useCallback, useMemo, useState } from "react";

interface UseInputFieldProps {
  value?: string;
  defaultValue?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  success?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
}

interface UseInputFieldReturn {
  internalValue: string;
  hasError: boolean;
  hasSuccess: boolean;
  isInteractive: boolean;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleFocus: () => void;
  handleBlur: () => void;
  isFocused: boolean;
}

/**
 * Hook to manage input field state and interactions.
 *
 * @param props - Input field configuration.
 * @returns Input field state and handlers.
 */
export function useInputField({
  value,
  defaultValue = "",
  onChange,
  error,
  success = false,
  disabled = false,
  readOnly = false,
}: UseInputFieldProps): UseInputFieldReturn {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [isFocused, setIsFocused] = useState(false);

  // Determine if controlled or uncontrolled
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  // Determine validation state
  const hasError = useMemo(() => !!error, [error]);
  const hasSuccess = useMemo(() => !hasError && success, [hasError, success]);

  // Determine if field is interactive
  const isInteractive = useMemo(
    () => !disabled && !readOnly,
    [disabled, readOnly],
  );

  // Handle value change
  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (!isInteractive) return;

      if (!isControlled) {
        setInternalValue(event.target.value);
      }

      onChange?.(event);
    },
    [isControlled, isInteractive, onChange],
  );

  // Handle focus
  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  // Handle blur
  const handleBlur = useCallback(() => {
    setIsFocused(false);
  }, []);

  return {
    internalValue: currentValue,
    hasError,
    hasSuccess,
    isInteractive,
    handleChange,
    handleFocus,
    handleBlur,
    isFocused,
  };
}
