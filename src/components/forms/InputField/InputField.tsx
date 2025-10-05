/**
 * InputField component for text input with validation states.
 */

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { FormControl, InputAdornment, TextField } from "@mui/material";
import type React from "react";

import type { InputFieldProps } from "./types";
import { useInputField } from "./useInputField";

/**
 * InputField component for consistent text input with validation.
 *
 * @param props - Input field configuration.
 * @returns Rendered input field component.
 */
export function InputField({
  label,
  value,
  defaultValue,
  placeholder,
  type = "text",
  name,
  id,
  helperText,
  error,
  required = false,
  disabled = false,
  readOnly = false,
  success = false,
  size = "medium",
  variant = "outlined",
  fullWidth = true,
  maxLength,
  minLength,
  pattern,
  autoComplete,
  autoFocus = false,
  startAdornment,
  endAdornment,
  onChange,
  onBlur,
  onFocus,
  onKeyPress,
  className,
  testId = "input-field",
}: InputFieldProps) {
  const {
    internalValue,
    hasError,
    hasSuccess,
    handleChange,
    handleFocus,
    handleBlur,
  } = useInputField({
    value,
    defaultValue,
    onChange,
    error,
    success,
    disabled,
    readOnly,
  });

  // Combine focus handlers
  const handleFocusEvent = (event: React.FocusEvent<HTMLInputElement>) => {
    handleFocus();
    onFocus?.(event);
  };

  const handleBlurEvent = (event: React.FocusEvent<HTMLInputElement>) => {
    handleBlur();
    onBlur?.(event);
  };

  // Determine helper text to display
  const displayHelperText = error ?? helperText;

  // Build input props
  const inputProps: Record<string, unknown> = {
    maxLength,
    minLength,
    pattern,
    readOnly,
    "data-testid": `${testId}-input`,
  };

  // Build InputProps for adornments
  const InputProps: Record<string, unknown> = {};

  if (startAdornment) {
    InputProps.startAdornment = (
      <InputAdornment position="start">{startAdornment}</InputAdornment>
    );
  }

  if (endAdornment || hasSuccess) {
    InputProps.endAdornment = (
      <InputAdornment position="end">
        {hasSuccess && <CheckCircleIcon color="success" fontSize="small" />}
        {endAdornment}
      </InputAdornment>
    );
  }

  return (
    <FormControl
      fullWidth={fullWidth}
      error={hasError}
      className={className}
      data-testid={testId}
    >
      <TextField
        id={id}
        name={name}
        label={label}
        value={internalValue}
        placeholder={placeholder}
        type={type}
        variant={variant}
        size={size}
        required={required}
        disabled={disabled}
        error={hasError}
        fullWidth={fullWidth}
        autoComplete={autoComplete}
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus={autoFocus}
        onChange={handleChange}
        onFocus={handleFocusEvent}
        onBlur={handleBlurEvent}
        onKeyPress={onKeyPress}
        inputProps={inputProps}
        InputProps={InputProps}
        helperText={displayHelperText}
      />
    </FormControl>
  );
}
