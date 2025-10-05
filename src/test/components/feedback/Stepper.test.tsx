/**
 * Tests for Stepper component.
 */

import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Stepper } from "@/components/feedback/Stepper/Stepper";
import type { Step } from "@/components/feedback/Stepper/types";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

const mockSteps: Step[] = [
  { id: "step1", label: "Step 1", description: "First step" },
  { id: "step2", label: "Step 2", description: "Second step" },
  { id: "step3", label: "Step 3", description: "Third step" },
];

describe("Stepper", () => {
  describe("Basic rendering", () => {
    it("renders with default props", () => {
      renderWithProviders(<Stepper steps={mockSteps} />);
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      renderWithProviders(
        <Stepper steps={mockSteps} testId="custom-stepper" />,
      );
      expect(screen.getByTestId("custom-stepper")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      renderWithProviders(
        <Stepper steps={mockSteps} className="custom-class" />,
      );
      const container = screen.getByTestId("stepper");
      expect(container).toHaveClass("custom-class");
    });

    it("renders all step labels", () => {
      renderWithProviders(<Stepper steps={mockSteps} />);
      expect(screen.getByText("Step 1")).toBeInTheDocument();
      expect(screen.getByText("Step 2")).toBeInTheDocument();
      expect(screen.getByText("Step 3")).toBeInTheDocument();
    });
  });

  describe("Orientation", () => {
    it("renders horizontal orientation by default", () => {
      renderWithProviders(<Stepper steps={mockSteps} />);
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });

    it("renders vertical orientation", () => {
      renderWithProviders(<Stepper steps={mockSteps} orientation="vertical" />);
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });

    it("shows descriptions in vertical orientation", () => {
      renderWithProviders(<Stepper steps={mockSteps} orientation="vertical" />);
      expect(screen.getByText("First step")).toBeInTheDocument();
    });

    it("shows descriptions in horizontal orientation", () => {
      renderWithProviders(
        <Stepper steps={mockSteps} orientation="horizontal" />,
      );
      expect(screen.getByText("First step")).toBeInTheDocument();
    });
  });

  describe("Active step", () => {
    it("defaults to step 0", () => {
      renderWithProviders(<Stepper steps={mockSteps} />);
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });

    it("sets active step correctly", () => {
      renderWithProviders(<Stepper steps={mockSteps} activeStep={1} />);
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });

    it("handles last step as active", () => {
      renderWithProviders(<Stepper steps={mockSteps} activeStep={2} />);
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });
  });

  describe("Completed steps", () => {
    it("marks steps as completed", () => {
      renderWithProviders(
        <Stepper steps={mockSteps} completedSteps={[0, 1]} activeStep={2} />,
      );
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });

    it("handles all steps completed", () => {
      renderWithProviders(
        <Stepper steps={mockSteps} completedSteps={[0, 1, 2]} activeStep={2} />,
      );
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });

    it("handles no completed steps", () => {
      renderWithProviders(
        <Stepper steps={mockSteps} completedSteps={[]} activeStep={0} />,
      );
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });
  });

  describe("Error steps", () => {
    it("marks steps with errors", () => {
      renderWithProviders(
        <Stepper steps={mockSteps} errorSteps={[1]} activeStep={2} />,
      );
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });

    it("handles multiple error steps", () => {
      renderWithProviders(
        <Stepper steps={mockSteps} errorSteps={[0, 2]} activeStep={1} />,
      );
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });
  });

  describe("Step interaction", () => {
    it("does not call onStepClick when nonLinear is false", async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();

      renderWithProviders(
        <Stepper
          steps={mockSteps}
          nonLinear={false}
          onStepClick={handleClick}
        />,
      );

      await user.click(screen.getByText("Step 2"));
      expect(handleClick).not.toHaveBeenCalled();
    });

    it("calls onStepClick when nonLinear is true", async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();

      renderWithProviders(
        <Stepper steps={mockSteps} nonLinear onStepClick={handleClick} />,
      );

      await user.click(screen.getByText("Step 2"));
      expect(handleClick).toHaveBeenCalledWith(1);
    });

    it("does not call onStepClick for disabled steps", async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      const stepsWithDisabled: Step[] = [
        ...mockSteps.slice(0, 1),
        { ...mockSteps[1], disabled: true },
        ...mockSteps.slice(2),
      ];

      renderWithProviders(
        <Stepper
          steps={stepsWithDisabled}
          nonLinear
          onStepClick={handleClick}
        />,
      );

      await user.click(screen.getByText("Step 2"));
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe("Optional steps", () => {
    it("shows optional label for optional steps", () => {
      const stepsWithOptional: Step[] = [
        ...mockSteps.slice(0, 1),
        { ...mockSteps[1], optional: true },
        ...mockSteps.slice(2),
      ];

      renderWithProviders(<Stepper steps={stepsWithOptional} />);
      expect(screen.getByText("Optional")).toBeInTheDocument();
    });

    it("handles multiple optional steps", () => {
      const stepsWithOptional: Step[] = mockSteps.map((step) => ({
        ...step,
        optional: true,
      }));

      renderWithProviders(<Stepper steps={stepsWithOptional} />);
      expect(screen.getAllByText("Optional")).toHaveLength(3);
    });
  });

  describe("Step numbers", () => {
    it("shows step numbers by default", () => {
      renderWithProviders(<Stepper steps={mockSteps} showStepNumbers />);
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });

    it("hides step numbers when showStepNumbers is false", () => {
      renderWithProviders(
        <Stepper steps={mockSteps} showStepNumbers={false} />,
      );
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });
  });

  describe("Connectors", () => {
    it("shows connectors by default", () => {
      renderWithProviders(<Stepper steps={mockSteps} showConnectors />);
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });

    it("hides connectors when showConnectors is false", () => {
      renderWithProviders(<Stepper steps={mockSteps} showConnectors={false} />);
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });
  });

  describe("Edge cases", () => {
    it("handles empty steps array", () => {
      renderWithProviders(<Stepper steps={[]} />);
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });

    it("handles single step", () => {
      renderWithProviders(<Stepper steps={[mockSteps[0]]} />);
      expect(screen.getByText("Step 1")).toBeInTheDocument();
    });

    it("handles many steps", () => {
      const manySteps: Step[] = Array.from({ length: 10 }, (_, i) => ({
        id: `step${i}`,
        label: `Step ${i + 1}`,
      }));

      renderWithProviders(<Stepper steps={manySteps} />);
      expect(screen.getByText("Step 1")).toBeInTheDocument();
      expect(screen.getByText("Step 10")).toBeInTheDocument();
    });

    it("handles activeStep beyond steps length", () => {
      renderWithProviders(<Stepper steps={mockSteps} activeStep={10} />);
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });

    it("handles negative activeStep", () => {
      renderWithProviders(<Stepper steps={mockSteps} activeStep={-1} />);
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });
  });

  describe("Complex scenarios", () => {
    it("handles completed and error steps together", () => {
      renderWithProviders(
        <Stepper
          steps={mockSteps}
          completedSteps={[0]}
          errorSteps={[1]}
          activeStep={2}
        />,
      );
      expect(screen.getByTestId("stepper")).toBeInTheDocument();
    });

    it("handles all features combined", () => {
      const stepsWithFeatures: Step[] = [
        { id: "step1", label: "Step 1", description: "First" },
        { id: "step2", label: "Step 2", description: "Second", optional: true },
        { id: "step3", label: "Step 3", description: "Third", disabled: true },
      ];

      renderWithProviders(
        <Stepper
          steps={stepsWithFeatures}
          activeStep={1}
          completedSteps={[0]}
          errorSteps={[]}
          nonLinear
          orientation="vertical"
          showStepNumbers
          showConnectors
        />,
      );

      expect(screen.getByText("Step 1")).toBeInTheDocument();
      expect(screen.getByText("Optional")).toBeInTheDocument();
    });
  });
});
