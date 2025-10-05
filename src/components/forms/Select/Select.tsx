/**
 * Select component for dropdown selection.
 */

import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select as MuiSelect,
} from "@mui/material";

import type { SelectProps } from "./types";
import { useSelect } from "./useSelect";

/**
 * Select component for dropdown selection with validation.
 *
 * @param props - Select configuration.
 * @returns Rendered select component.
 */
export function Select({
  label,
  value,
  defaultValue,
  placeholder,
  options,
  name,
  id,
  helperText,
  error,
  required = false,
  disabled = false,
  multiple = false,
  size = "medium",
  variant = "outlined",
  fullWidth = true,
  onChange,
  onBlur,
  onFocus,
  className,
  testId = "select",
}: SelectProps) {
  const { internalValue, hasError, handleChange } = useSelect({
    value,
    defaultValue,
    onChange,
    error,
    disabled,
  });

  // Determine helper text to display
  const displayHelperText = error ?? helperText;

  // Generate unique ID for label association
  const labelId = id ? `${id}-label` : `${testId}-label`;

  return (
    <FormControl
      fullWidth={fullWidth}
      error={hasError}
      size={size}
      variant={variant}
      className={className}
      data-testid={testId}
      required={required}
      disabled={disabled}
    >
      {label && <InputLabel id={labelId}>{label}</InputLabel>}
      <MuiSelect
        labelId={label ? labelId : undefined}
        id={id}
        name={name}
        value={internalValue}
        label={label}
        multiple={multiple}
        onChange={handleChange as never}
        onBlur={onBlur as never}
        onFocus={onFocus as never}
        displayEmpty={!!placeholder}
        inputProps={{
          "data-testid": `${testId}-input`,
        }}
      >
        {placeholder && (
          <MenuItem value="" disabled>
            <em>{placeholder}</em>
          </MenuItem>
        )}
        {options.map((option) => (
          <MenuItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
            data-testid={`${testId}-option-${option.value}`}
          >
            {option.icon && (
              <span style={{ marginRight: 8 }}>{option.icon}</span>
            )}
            {option.label}
          </MenuItem>
        ))}
      </MuiSelect>
      {displayHelperText && (
        <FormHelperText data-testid={`${testId}-helper-text`}>
          {displayHelperText}
        </FormHelperText>
      )}
    </FormControl>
  );
}
