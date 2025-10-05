/**
 * Custom hook for RadioGroup component logic.
 */

import type React from "react";
import { useCallback, useMemo, useState } from "react";

interface UseRadioGroupProps {
  value?: string;
  defaultValue?: string;
  onChange?: (
    event: React.ChangeEvent<HTMLInputElement>,
    value: string,
  ) => void;
  disabled?: boolean;
}

interface UseRadioGroupReturn {
  internalValue: string;
  isInteractive: boolean;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

/**
 * Hook to manage radio group state and interactions.
 *
 * @param props - RadioGroup configuration.
 * @returns RadioGroup state and handlers.
 */
export function useRadioGroup({
  value,
  defaultValue = "",
  onChange,
  disabled = false,
}: UseRadioGroupProps): UseRadioGroupReturn {
  const [internalValue, setInternalValue] = useState(defaultValue);

  // Determine if controlled or uncontrolled
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  // Determine if field is interactive
  const isInteractive = useMemo(() => !disabled, [disabled]);

  // Handle change
  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (!isInteractive) return;

      const newValue = event.target.value;

      if (!isControlled) {
        setInternalValue(newValue);
      }

      onChange?.(event, newValue);
    },
    [isControlled, isInteractive, onChange],
  );

  return {
    internalValue: currentValue,
    isInteractive,
    handleChange,
  };
}
