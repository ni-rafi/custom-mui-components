/**
 * Checkbox component for boolean selection.
 */

import {
  Checkbox as MuiCheckbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
} from "@mui/material";

import type { CheckboxProps } from "./types";
import { useCheckbox } from "./useCheckbox";

/**
 * Checkbox component for boolean selection with validation.
 *
 * @param props - Checkbox configuration.
 * @returns Rendered checkbox component.
 */
export function Checkbox({
  label,
  checked,
  defaultChecked,
  name,
  id,
  helperText,
  error,
  required = false,
  disabled = false,
  indeterminate = false,
  size = "medium",
  color = "primary",
  onChange,
  className,
  testId = "checkbox",
}: CheckboxProps) {
  const { internalChecked, handleChange } = useCheckbox({
    checked,
    defaultChecked,
    onChange,
    disabled,
  });

  const hasError = !!error;
  const displayHelperText = error ?? helperText;

  const checkboxElement = (
    <MuiCheckbox
      id={id}
      name={name}
      checked={internalChecked}
      indeterminate={indeterminate}
      onChange={handleChange}
      disabled={disabled}
      required={required}
      size={size}
      color={color}
      data-testid={`${testId}-input`}
    />
  );

  return (
    <FormControl error={hasError} className={className} data-testid={testId}>
      {label ? (
        <FormControlLabel control={checkboxElement} label={label} />
      ) : (
        checkboxElement
      )}
      {displayHelperText && (
        <FormHelperText data-testid={`${testId}-helper-text`}>
          {displayHelperText}
        </FormHelperText>
      )}
    </FormControl>
  );
}
