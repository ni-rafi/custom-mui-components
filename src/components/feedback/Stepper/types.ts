/**
 * Type definitions for Stepper component.
 */

import type React from "react";

/**
 * Stepper orientation.
 */
export type StepperOrientation = "horizontal" | "vertical";

/**
 * Step status.
 */
export type StepStatus = "pending" | "active" | "completed" | "error";

/**
 * Individual step configuration.
 */
export interface Step {
  /**
   * Unique identifier for the step.
   */
  id: string;

  /**
   * Step label text.
   */
  label: string;

  /**
   * Optional description text.
   */
  description?: string;

  /**
   * Optional custom icon.
   */
  icon?: React.ReactNode;

  /**
   * Whether the step is optional.
   */
  optional?: boolean;

  /**
   * Whether the step is disabled.
   */
  disabled?: boolean;
}

/**
 * Props for the Stepper component.
 */
export interface StepperProps {
  /**
   * Array of step configurations.
   */
  steps: Step[];

  /**
   * Current active step index (0-based).
   * @default 0
   */
  activeStep?: number;

  /**
   * Orientation of the stepper.
   * @default 'horizontal'
   */
  orientation?: StepperOrientation;

  /**
   * Whether steps are clickable for navigation.
   * @default false
   */
  nonLinear?: boolean;

  /**
   * Callback when a step is clicked (if nonLinear is true).
   */
  onStepClick?: (stepIndex: number) => void;

  /**
   * Array of completed step indices.
   */
  completedSteps?: number[];

  /**
   * Array of error step indices.
   */
  errorSteps?: number[];

  /**
   * Whether to show step numbers.
   * @default true
   */
  showStepNumbers?: boolean;

  /**
   * Whether to show connector lines between steps.
   * @default true
   */
  showConnectors?: boolean;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
