/**
 * TextArea component for multi-line text input.
 */

import { Box, FormControl, TextField, Typography } from "@mui/material";

import type { TextAreaProps } from "./types";
import { useTextArea } from "./useTextArea";

/**
 * TextArea component for multi-line text input with validation.
 *
 * @param props - TextArea configuration.
 * @returns Rendered textarea component.
 */
export function TextArea({
  label,
  value,
  defaultValue,
  placeholder,
  name,
  id,
  helperText,
  error,
  required = false,
  disabled = false,
  readOnly = false,
  size = "medium",
  variant = "outlined",
  fullWidth = true,
  rows = 4,
  minRows,
  maxRows,
  maxLength,
  showCharCount = false,
  onChange,
  onBlur,
  onFocus,
  className,
  testId = "textarea",
}: TextAreaProps) {
  const { internalValue, hasError, charCount, handleChange } = useTextArea({
    value,
    defaultValue,
    onChange,
    error,
    disabled,
    readOnly,
    maxLength,
  });

  // Determine helper text to display
  const displayHelperText = error ?? helperText;

  // Build input props
  const inputProps: Record<string, unknown> = {
    maxLength,
    readOnly,
    "data-testid": `${testId}-input`,
  };

  const multilineProps: {
    rows?: number;
    minRows?: number;
    maxRows?: number;
  } = {};

  if (
    typeof rows === "number" &&
    minRows === undefined &&
    maxRows === undefined
  ) {
    multilineProps.rows = rows;
  }

  if (minRows !== undefined) {
    multilineProps.minRows = minRows;
  }

  if (maxRows !== undefined) {
    multilineProps.maxRows = maxRows;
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
        variant={variant}
        size={size}
        required={required}
        disabled={disabled}
        error={hasError}
        fullWidth={fullWidth}
        multiline
        {...multilineProps}
        onChange={handleChange}
        onFocus={onFocus}
        onBlur={onBlur}
        inputProps={inputProps}
        helperText={displayHelperText}
      />
      {showCharCount && maxLength && (
        <Box mt={0.5} display="flex" justifyContent="flex-end">
          <Typography
            variant="caption"
            color={charCount > maxLength ? "error" : "text.secondary"}
            data-testid={`${testId}-char-count`}
          >
            {charCount} / {maxLength}
          </Typography>
        </Box>
      )}
    </FormControl>
  );
}
