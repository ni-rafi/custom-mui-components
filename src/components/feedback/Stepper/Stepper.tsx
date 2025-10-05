/**
 * Stepper component for multi-step workflows.
 */

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import {
  Box,
  Step,
  StepConnector,
  stepConnectorClasses,
  StepContent,
  StepLabel,
  Stepper as MuiStepper,
  styled,
  Typography,
} from "@mui/material";
import type React from "react";

import type { StepperProps } from "./types";
import { useStepper } from "./useStepper";

// Styled connector for custom appearance
const CustomConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22,
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.primary.main,
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.success.main,
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor:
      theme.palette.mode === "dark"
        ? theme.palette.grey[800]
        : theme.palette.grey[300],
    borderTopWidth: 2,
    borderRadius: 1,
  },
}));

// Styled step icon root
const StepIconRoot = styled("div")<{
  ownerState: { completed?: boolean; active?: boolean; error?: boolean };
}>(({ theme, ownerState }) => ({
  backgroundColor:
    theme.palette.mode === "dark"
      ? theme.palette.grey[700]
      : theme.palette.grey[300],
  zIndex: 1,
  color: "#fff",
  width: 40,
  height: 40,
  display: "flex",
  borderRadius: "50%",
  justifyContent: "center",
  alignItems: "center",
  fontSize: "0.875rem",
  fontWeight: 600,
  transition: theme.transitions.create(["background-color", "transform"], {
    duration: theme.transitions.duration.short,
  }),
  ...(ownerState.active && {
    backgroundColor: theme.palette.primary.main,
    boxShadow: theme.shadows[2],
    transform: "scale(1.1)",
  }),
  ...(ownerState.completed && {
    backgroundColor: theme.palette.success.main,
  }),
  ...(ownerState.error && {
    backgroundColor: theme.palette.error.main,
  }),
}));

/**
 * Custom step icon component.
 */
function StepIcon({
  active,
  completed,
  error,
  icon,
  customIcon,
  showStepNumbers,
}: {
  active: boolean;
  completed: boolean;
  error: boolean;
  icon: React.ReactNode;
  customIcon?: React.ReactNode;
  showStepNumbers: boolean;
}) {
  if (customIcon) {
    return (
      <Box sx={{ display: "flex", alignItems: "center" }}>{customIcon}</Box>
    );
  }

  return (
    <StepIconRoot ownerState={{ completed, active, error }}>
      {error ? (
        <ErrorIcon sx={{ fontSize: 24 }} />
      ) : completed ? (
        <CheckCircleIcon sx={{ fontSize: 24 }} />
      ) : showStepNumbers ? (
        icon
      ) : null}
    </StepIconRoot>
  );
}

/**
 * Stepper component for displaying multi-step workflows.
 *
 * @param props - Stepper configuration.
 * @returns Rendered stepper component.
 */
export function Stepper({
  steps,
  activeStep = 0,
  orientation = "horizontal",
  nonLinear = false,
  onStepClick,
  completedSteps = [],
  errorSteps = [],
  showStepNumbers = true,
  showConnectors = true,
  className,
  testId = "stepper",
}: StepperProps) {
  const { getStepStatus, isStepClickable, handleStepClick } = useStepper({
    steps,
    activeStep,
    completedSteps,
    errorSteps,
    nonLinear,
    onStepClick,
  });

  return (
    <Box className={className} data-testid={testId}>
      <MuiStepper
        activeStep={activeStep}
        orientation={orientation}
        connector={showConnectors ? <CustomConnector /> : null}
        alternativeLabel={orientation === "horizontal"}
      >
        {steps.map((step, index) => {
          const status = getStepStatus(index);
          const clickable = isStepClickable(index);
          const isActive = status === "active";
          const isCompleted = status === "completed";
          const isError = status === "error";

          return (
            <Step key={step.id} completed={isCompleted}>
              <StepLabel
                optional={
                  step.optional ? (
                    <Typography variant="caption" color="text.secondary">
                      Optional
                    </Typography>
                  ) : step.description && orientation === "horizontal" ? (
                    <Typography variant="caption" color="text.secondary">
                      {step.description}
                    </Typography>
                  ) : null
                }
                error={isError}
                StepIconComponent={(props) => (
                  <StepIcon
                    {...props}
                    active={isActive}
                    completed={isCompleted}
                    error={isError}
                    customIcon={step.icon}
                    showStepNumbers={showStepNumbers}
                  />
                )}
                sx={{
                  cursor: clickable ? "pointer" : "default",
                  "&:hover": clickable
                    ? {
                        "& .MuiStepLabel-label": {
                          color: "primary.main",
                        },
                      }
                    : {},
                }}
                onClick={() => handleStepClick(index)}
              >
                {step.label}
              </StepLabel>
              {orientation === "vertical" && step.description && (
                <StepContent>
                  <Typography variant="body2" color="text.secondary">
                    {step.description}
                  </Typography>
                </StepContent>
              )}
            </Step>
          );
        })}
      </MuiStepper>
    </Box>
  );
}
