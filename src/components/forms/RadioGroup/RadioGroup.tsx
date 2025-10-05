/**
 * RadioGroup component with custom square box design.
 */

import CheckIcon from "@mui/icons-material/Check";
import {
  Box,
  FormControl,
  FormHelperText,
  FormLabel,
  Paper,
  Stack,
  styled,
  Typography,
} from "@mui/material";
import type React from "react";

import type { RadioGroupProps, RadioOption } from "./types";
import { useRadioGroup } from "./useRadioGroup";

// Styled radio option box with square design and rounded corners
const RadioOptionBox = styled(Paper, {
  shouldForwardProp: (prop) =>
    !["selected", "disabled", "hasError"].includes(prop as string),
})<{ selected: boolean; disabled: boolean; hasError: boolean }>(
  ({ theme, selected, disabled, hasError }) => ({
    padding: theme.spacing(2),
    borderRadius: theme.spacing(1), // Small rounded corners
    border: `2px solid ${
      hasError
        ? theme.palette.error.main
        : selected
          ? theme.palette.primary.main
          : theme.palette.divider
    }`,
    backgroundColor: selected
      ? theme.palette.mode === "dark"
        ? theme.palette.primary.dark
        : theme.palette.primary.light + "20"
      : theme.palette.background.paper,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.6 : 1,
    transition: theme.transitions.create(
      ["border-color", "background-color", "box-shadow"],
      {
        duration: theme.transitions.duration.short,
      },
    ),
    position: "relative",
    "&:hover": disabled
      ? {}
      : {
          borderColor: selected
            ? theme.palette.primary.dark
            : theme.palette.primary.light,
          boxShadow: theme.shadows[2],
        },
  }),
);

// Check icon for selected state
const CheckIconWrapper = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: theme.spacing(1),
  right: theme.spacing(1),
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 24,
  height: 24,
  borderRadius: "50%",
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
}));

// Hidden native radio input for accessibility
const HiddenRadioInput = styled("input")({
  position: "absolute",
  opacity: 0,
  width: 0,
  height: 0,
});

/**
 * RadioGroup component with custom square box design.
 *
 * @param props - RadioGroup configuration.
 * @returns Rendered radio group component.
 */
export function RadioGroup({
  label,
  value,
  defaultValue,
  options,
  name,
  helperText,
  error,
  required = false,
  disabled = false,
  direction = "column",
  onChange,
  className,
  testId = "radio-group",
}: RadioGroupProps) {
  const { internalValue, handleChange } = useRadioGroup({
    value,
    defaultValue,
    onChange,
    disabled,
  });

  const hasError = !!error;
  const displayHelperText = error ?? helperText;

  const handleOptionClick = (optionValue: string, optionDisabled?: boolean) => {
    if (disabled || optionDisabled) return;

    const syntheticEvent = {
      target: { value: optionValue },
    } as React.ChangeEvent<HTMLInputElement>;

    handleChange(syntheticEvent);
  };

  return (
    <FormControl
      component="fieldset"
      error={hasError}
      required={required}
      disabled={disabled}
      className={className}
      data-testid={testId}
    >
      {label && (
        <FormLabel component="legend" sx={{ mb: 2 }}>
          {label}
        </FormLabel>
      )}
      <Stack spacing={2} direction={direction}>
        {options.map((option: RadioOption) => {
          const isSelected = internalValue === option.value;
          const isDisabled = disabled || option.disabled;

          return (
            <Box key={option.value} position="relative">
              <HiddenRadioInput
                type="radio"
                name={name}
                value={option.value}
                checked={isSelected}
                onChange={handleChange}
                disabled={isDisabled}
                data-testid={`${testId}-input-${option.value}`}
              />
              <RadioOptionBox
                selected={isSelected}
                disabled={!!isDisabled}
                hasError={hasError}
                onClick={() => handleOptionClick(option.value, option.disabled)}
                elevation={isSelected ? 2 : 0}
                data-testid={`${testId}-option-${option.value}`}
              >
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  {option.icon && <Box>{option.icon}</Box>}
                  <Box flex={1}>
                    <Typography
                      variant="body1"
                      fontWeight={isSelected ? 600 : 400}
                      color={isDisabled ? "text.disabled" : "text.primary"}
                    >
                      {option.label}
                    </Typography>
                    {option.description && (
                      <Typography
                        variant="body2"
                        color={isDisabled ? "text.disabled" : "text.secondary"}
                        mt={0.5}
                      >
                        {option.description}
                      </Typography>
                    )}
                  </Box>
                </Stack>
                {isSelected && (
                  <CheckIconWrapper>
                    <CheckIcon fontSize="small" />
                  </CheckIconWrapper>
                )}
              </RadioOptionBox>
            </Box>
          );
        })}
      </Stack>
      {displayHelperText && (
        <FormHelperText data-testid={`${testId}-helper-text`}>
          {displayHelperText}
        </FormHelperText>
      )}
    </FormControl>
  );
}
