/**
 * Custom hook for Checkbox component logic.
 */

import type React from "react";
import { useCallback, useMemo, useState } from "react";

interface UseCheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (
    event: React.ChangeEvent<HTMLInputElement>,
    checked: boolean,
  ) => void;
  disabled?: boolean;
}

interface UseCheckboxReturn {
  internalChecked: boolean;
  isInteractive: boolean;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

/**
 * Hook to manage checkbox state and interactions.
 *
 * @param props - Checkbox configuration.
 * @returns Checkbox state and handlers.
 */
export function useCheckbox({
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
}: UseCheckboxProps): UseCheckboxReturn {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  // Determine if controlled or uncontrolled
  const isControlled = checked !== undefined;
  const currentChecked = isControlled ? checked : internalChecked;

  // Determine if field is interactive
  const isInteractive = useMemo(() => !disabled, [disabled]);

  // Handle change
  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (!isInteractive) return;

      const newChecked = event.target.checked;

      if (!isControlled) {
        setInternalChecked(newChecked);
      }

      onChange?.(event, newChecked);
    },
    [isControlled, isInteractive, onChange],
  );

  return {
    internalChecked: currentChecked,
    isInteractive,
    handleChange,
  };
}
