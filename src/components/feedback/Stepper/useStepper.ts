/**
 * Custom hook for Stepper component logic.
 */

import { useCallback, useMemo } from "react";

import type { Step, StepStatus } from "./types";

interface UseStepperProps {
  steps: Step[];
  activeStep?: number;
  completedSteps?: number[];
  errorSteps?: number[];
  nonLinear?: boolean;
  onStepClick?: (stepIndex: number) => void;
}

interface UseStepperReturn {
  getStepStatus: (stepIndex: number) => StepStatus;
  isStepClickable: (stepIndex: number) => boolean;
  handleStepClick: (stepIndex: number) => void;
  totalSteps: number;
  progressPercentage: number;
}

/**
 * Hook to manage stepper state and interactions.
 *
 * @param props - Stepper configuration.
 * @returns Step status helpers and event handlers.
 */
export function useStepper({
  steps,
  activeStep = 0,
  completedSteps = [],
  errorSteps = [],
  nonLinear = false,
  onStepClick,
}: UseStepperProps): UseStepperReturn {
  // Calculate total steps
  const totalSteps = useMemo(() => steps.length, [steps.length]);

  // Calculate progress percentage
  const progressPercentage = useMemo(() => {
    if (totalSteps === 0) return 0;
    return Math.round((completedSteps.length / totalSteps) * 100);
  }, [completedSteps.length, totalSteps]);

  // Get status for a specific step
  const getStepStatus = useCallback(
    (stepIndex: number): StepStatus => {
      if (errorSteps.includes(stepIndex)) return "error";
      if (completedSteps.includes(stepIndex)) return "completed";
      if (stepIndex === activeStep) return "active";
      return "pending";
    },
    [activeStep, completedSteps, errorSteps],
  );

  // Check if a step is clickable
  const isStepClickable = useCallback(
    (stepIndex: number): boolean => {
      const step = steps[stepIndex];
      if (!step || step.disabled) return false;
      if (!nonLinear) return false;
      return true;
    },
    [steps, nonLinear],
  );

  // Handle step click
  const handleStepClick = useCallback(
    (stepIndex: number) => {
      if (isStepClickable(stepIndex) && onStepClick) {
        onStepClick(stepIndex);
      }
    },
    [isStepClickable, onStepClick],
  );

  return {
    getStepStatus,
    isStepClickable,
    handleStepClick,
    totalSteps,
    progressPercentage,
  };
}
