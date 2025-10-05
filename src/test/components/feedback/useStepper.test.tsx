/**
 * Tests for useStepper hook.
 */

import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { Step } from "@/components/feedback/Stepper/types";
import { useStepper } from "@/components/feedback/Stepper/useStepper";

const mockSteps: Step[] = [
  { id: "step1", label: "Step 1" },
  { id: "step2", label: "Step 2" },
  { id: "step3", label: "Step 3" },
];

describe("useStepper", () => {
  describe("Total steps calculation", () => {
    it("calculates total steps correctly", () => {
      const { result } = renderHook(() => useStepper({ steps: mockSteps }));
      expect(result.current.totalSteps).toBe(3);
    });

    it("handles empty steps array", () => {
      const { result } = renderHook(() => useStepper({ steps: [] }));
      expect(result.current.totalSteps).toBe(0);
    });

    it("handles single step", () => {
      const { result } = renderHook(() =>
        useStepper({ steps: [mockSteps[0]] }),
      );
      expect(result.current.totalSteps).toBe(1);
    });
  });

  describe("Progress percentage calculation", () => {
    it("calculates 0% when no steps completed", () => {
      const { result } = renderHook(() =>
        useStepper({ steps: mockSteps, completedSteps: [] }),
      );
      expect(result.current.progressPercentage).toBe(0);
    });

    it("calculates percentage for partially completed steps", () => {
      const { result } = renderHook(() =>
        useStepper({ steps: mockSteps, completedSteps: [0] }),
      );
      expect(result.current.progressPercentage).toBe(33);
    });

    it("calculates 100% when all steps completed", () => {
      const { result } = renderHook(() =>
        useStepper({ steps: mockSteps, completedSteps: [0, 1, 2] }),
      );
      expect(result.current.progressPercentage).toBe(100);
    });

    it("handles empty steps array", () => {
      const { result } = renderHook(() =>
        useStepper({ steps: [], completedSteps: [] }),
      );
      expect(result.current.progressPercentage).toBe(0);
    });
  });

  describe("Step status", () => {
    it("returns pending for uncompleted, non-active steps", () => {
      const { result } = renderHook(() =>
        useStepper({ steps: mockSteps, activeStep: 0 }),
      );
      expect(result.current.getStepStatus(1)).toBe("pending");
    });

    it("returns active for the current step", () => {
      const { result } = renderHook(() =>
        useStepper({ steps: mockSteps, activeStep: 1 }),
      );
      expect(result.current.getStepStatus(1)).toBe("active");
    });

    it("returns completed for completed steps", () => {
      const { result } = renderHook(() =>
        useStepper({ steps: mockSteps, completedSteps: [0], activeStep: 1 }),
      );
      expect(result.current.getStepStatus(0)).toBe("completed");
    });

    it("returns error for error steps", () => {
      const { result } = renderHook(() =>
        useStepper({ steps: mockSteps, errorSteps: [1], activeStep: 2 }),
      );
      expect(result.current.getStepStatus(1)).toBe("error");
    });

    it("prioritizes error over completed", () => {
      const { result } = renderHook(() =>
        useStepper({
          steps: mockSteps,
          completedSteps: [1],
          errorSteps: [1],
          activeStep: 2,
        }),
      );
      expect(result.current.getStepStatus(1)).toBe("error");
    });

    it("prioritizes error over active", () => {
      const { result } = renderHook(() =>
        useStepper({ steps: mockSteps, errorSteps: [1], activeStep: 1 }),
      );
      expect(result.current.getStepStatus(1)).toBe("error");
    });
  });

  describe("Step clickability", () => {
    it("returns false when nonLinear is false", () => {
      const { result } = renderHook(() =>
        useStepper({ steps: mockSteps, nonLinear: false }),
      );
      expect(result.current.isStepClickable(1)).toBe(false);
    });

    it("returns true when nonLinear is true", () => {
      const { result } = renderHook(() =>
        useStepper({ steps: mockSteps, nonLinear: true }),
      );
      expect(result.current.isStepClickable(1)).toBe(true);
    });

    it("returns false for disabled steps even when nonLinear", () => {
      const stepsWithDisabled: Step[] = [
        mockSteps[0],
        { ...mockSteps[1], disabled: true },
        mockSteps[2],
      ];

      const { result } = renderHook(() =>
        useStepper({ steps: stepsWithDisabled, nonLinear: true }),
      );
      expect(result.current.isStepClickable(1)).toBe(false);
    });

    it("returns false for out of bounds step index", () => {
      const { result } = renderHook(() =>
        useStepper({ steps: mockSteps, nonLinear: true }),
      );
      expect(result.current.isStepClickable(10)).toBe(false);
    });
  });

  describe("Step click handling", () => {
    it("calls onStepClick when step is clickable", () => {
      const handleClick = vi.fn();
      const { result } = renderHook(() =>
        useStepper({
          steps: mockSteps,
          nonLinear: true,
          onStepClick: handleClick,
        }),
      );

      result.current.handleStepClick(1);
      expect(handleClick).toHaveBeenCalledWith(1);
    });

    it("does not call onStepClick when step is not clickable", () => {
      const handleClick = vi.fn();
      const { result } = renderHook(() =>
        useStepper({
          steps: mockSteps,
          nonLinear: false,
          onStepClick: handleClick,
        }),
      );

      result.current.handleStepClick(1);
      expect(handleClick).not.toHaveBeenCalled();
    });

    it("does not call onStepClick for disabled steps", () => {
      const handleClick = vi.fn();
      const stepsWithDisabled: Step[] = [
        mockSteps[0],
        { ...mockSteps[1], disabled: true },
        mockSteps[2],
      ];

      const { result } = renderHook(() =>
        useStepper({
          steps: stepsWithDisabled,
          nonLinear: true,
          onStepClick: handleClick,
        }),
      );

      result.current.handleStepClick(1);
      expect(handleClick).not.toHaveBeenCalled();
    });

    it("does not throw when onStepClick is undefined", () => {
      const { result } = renderHook(() =>
        useStepper({ steps: mockSteps, nonLinear: true }),
      );

      expect(() => result.current.handleStepClick(1)).not.toThrow();
    });
  });

  describe("Memoization", () => {
    it("returns consistent results with same inputs", () => {
      const { result, rerender } = renderHook(
        ({ activeStep, completedSteps }) =>
          useStepper({ steps: mockSteps, activeStep, completedSteps }),
        {
          initialProps: { activeStep: 0, completedSteps: [] },
        },
      );

      const firstStatus = result.current.getStepStatus(0);
      const firstTotal = result.current.totalSteps;

      rerender({ activeStep: 0, completedSteps: [] });

      expect(result.current.getStepStatus(0)).toBe(firstStatus);
      expect(result.current.totalSteps).toBe(firstTotal);
    });

    it("updates when activeStep changes", () => {
      const { result, rerender } = renderHook(
        ({ activeStep }: { activeStep: number }) =>
          useStepper({ steps: mockSteps, activeStep }),
        {
          initialProps: { activeStep: 0 },
        },
      );

      expect(result.current.getStepStatus(0)).toBe("active");

      rerender({ activeStep: 1 });

      expect(result.current.getStepStatus(0)).toBe("pending");
      expect(result.current.getStepStatus(1)).toBe("active");
    });

    it("updates when completedSteps changes", () => {
      const { result, rerender } = renderHook(
        ({ completedSteps }: { completedSteps: number[] }) =>
          useStepper({ steps: mockSteps, completedSteps, activeStep: 2 }),
        {
          initialProps: { completedSteps: [] as number[] },
        },
      );

      expect(result.current.progressPercentage).toBe(0);

      rerender({ completedSteps: [0, 1] });

      expect(result.current.progressPercentage).toBe(67);
    });
  });
});
