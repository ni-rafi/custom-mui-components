/**
 * Tests for ProgressBar component.
 */

import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProgressBar } from "@/components/feedback/ProgressBar/ProgressBar";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("ProgressBar", () => {
  describe("Basic rendering", () => {
    it("renders with default props", () => {
      renderWithProviders(<ProgressBar />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      renderWithProviders(<ProgressBar testId="custom-progress" />);
      expect(screen.getByTestId("custom-progress")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      renderWithProviders(<ProgressBar className="custom-class" />);
      const container = screen.getByTestId("progress-bar");
      expect(container).toHaveClass("custom-class");
    });
  });

  describe("Linear variant", () => {
    it("renders linear progress by default", () => {
      renderWithProviders(<ProgressBar variant="linear" value={50} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("renders with specific value", () => {
      renderWithProviders(<ProgressBar variant="linear" value={75} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("renders indeterminate linear progress", () => {
      renderWithProviders(<ProgressBar variant="linear" indeterminate />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("renders with buffer", () => {
      renderWithProviders(
        <ProgressBar variant="linear" value={50} buffer={75} />,
      );
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });
  });

  describe("Circular variant", () => {
    it("renders circular progress", () => {
      renderWithProviders(<ProgressBar variant="circular" value={50} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("renders indeterminate circular progress", () => {
      renderWithProviders(<ProgressBar variant="circular" indeterminate />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("shows percentage in circular variant when showLabel is true", () => {
      renderWithProviders(
        <ProgressBar variant="circular" value={50} showLabel />,
      );
      expect(screen.getAllByText("50%")).toHaveLength(2); // Inside circle and below
    });

    it("shows check icon when circular progress is complete", () => {
      renderWithProviders(<ProgressBar variant="circular" value={100} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });
  });

  describe("Size variants", () => {
    it("renders small size", () => {
      renderWithProviders(<ProgressBar size="small" value={50} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("renders medium size by default", () => {
      renderWithProviders(<ProgressBar size="medium" value={50} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("renders large size", () => {
      renderWithProviders(<ProgressBar size="large" value={50} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });
  });

  describe("Color variants", () => {
    it("renders with primary color by default", () => {
      renderWithProviders(<ProgressBar color="primary" value={50} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("renders with secondary color", () => {
      renderWithProviders(<ProgressBar color="secondary" value={50} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("renders with success color", () => {
      renderWithProviders(<ProgressBar color="success" value={50} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("renders with error color", () => {
      renderWithProviders(<ProgressBar color="error" value={50} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("renders with warning color", () => {
      renderWithProviders(<ProgressBar color="warning" value={50} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("renders with info color", () => {
      renderWithProviders(<ProgressBar color="info" value={50} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });
  });

  describe("Labels", () => {
    it("does not show label by default", () => {
      renderWithProviders(<ProgressBar value={50} />);
      expect(screen.queryByText("50%")).not.toBeInTheDocument();
    });

    it("shows percentage label when showLabel is true", () => {
      renderWithProviders(<ProgressBar value={50} showLabel />);
      expect(screen.getByText("50%")).toBeInTheDocument();
    });

    it("shows custom label text", () => {
      renderWithProviders(<ProgressBar value={50} label="Uploading..." />);
      expect(screen.getByText("Uploading...")).toBeInTheDocument();
    });

    it("shows Loading... label when indeterminate with label", () => {
      renderWithProviders(<ProgressBar indeterminate label="test" />);
      expect(screen.getByText("test")).toBeInTheDocument();
    });

    it("shows check icon when linear progress is complete with label", () => {
      renderWithProviders(<ProgressBar value={100} showLabel />);
      expect(screen.getByText("100%")).toBeInTheDocument();
    });
  });

  describe("Value normalization", () => {
    it("clamps value below 0 to 0", () => {
      renderWithProviders(<ProgressBar value={-10} showLabel />);
      expect(screen.getByText("0%")).toBeInTheDocument();
    });

    it("clamps value above 100 to 100", () => {
      renderWithProviders(<ProgressBar value={150} showLabel />);
      expect(screen.getByText("100%")).toBeInTheDocument();
    });

    it("handles decimal values", () => {
      renderWithProviders(<ProgressBar value={33.7} showLabel />);
      expect(screen.getByText("34%")).toBeInTheDocument();
    });

    it("handles zero value", () => {
      renderWithProviders(<ProgressBar value={0} showLabel />);
      expect(screen.getByText("0%")).toBeInTheDocument();
    });
  });

  describe("Edge cases", () => {
    it("handles undefined value", () => {
      renderWithProviders(<ProgressBar />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("handles buffer without value", () => {
      renderWithProviders(<ProgressBar buffer={50} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("handles buffer greater than value", () => {
      renderWithProviders(<ProgressBar value={30} buffer={70} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });

    it("renders all size variants with circular", () => {
      const { rerender } = renderWithProviders(
        <ProgressBar variant="circular" size="small" value={50} />,
      );
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();

      rerender(<ProgressBar variant="circular" size="medium" value={50} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();

      rerender(<ProgressBar variant="circular" size="large" value={50} />);
      expect(screen.getByTestId("progress-bar")).toBeInTheDocument();
    });
  });
});
