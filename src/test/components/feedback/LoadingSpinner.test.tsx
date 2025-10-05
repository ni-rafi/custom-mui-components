/**
 * Tests for LoadingSpinner component.
 */

import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LoadingSpinner } from "@/components/feedback/LoadingSpinner/LoadingSpinner";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("LoadingSpinner", () => {
  describe("Rendering", () => {
    it("renders with default props", () => {
      renderWithProviders(<LoadingSpinner />);
      expect(screen.getByRole("status")).toBeInTheDocument();
      expect(screen.getByText("Loading...")).toBeInTheDocument();
    });

    it("renders with custom label", () => {
      renderWithProviders(<LoadingSpinner label="Please wait..." />);
      const labels = screen.getAllByText("Please wait...");
      expect(labels.length).toBeGreaterThan(0);
    });

    it("renders with custom test ID", () => {
      renderWithProviders(<LoadingSpinner testId="custom-spinner" />);
      expect(screen.getByTestId("custom-spinner")).toBeInTheDocument();
    });

    it("does not render when visible is false", () => {
      renderWithProviders(<LoadingSpinner visible={false} />);
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });
  });

  describe("Variants", () => {
    it("renders circular variant", () => {
      renderWithProviders(<LoadingSpinner variant="circular" />);
      expect(screen.getByRole("status")).toBeInTheDocument();
    });

    it("renders dots variant", () => {
      renderWithProviders(<LoadingSpinner variant="dots" />);
      expect(screen.getByRole("status")).toBeInTheDocument();
    });

    it("renders pulse variant", () => {
      renderWithProviders(<LoadingSpinner variant="pulse" />);
      expect(screen.getByRole("status")).toBeInTheDocument();
    });

    it("renders bars variant", () => {
      renderWithProviders(<LoadingSpinner variant="bars" />);
      expect(screen.getByRole("status")).toBeInTheDocument();
    });
  });

  describe("Sizes", () => {
    it("renders small size", () => {
      renderWithProviders(<LoadingSpinner size="small" />);
      expect(screen.getByRole("status")).toBeInTheDocument();
    });

    it("renders medium size", () => {
      renderWithProviders(<LoadingSpinner size="medium" />);
      expect(screen.getByRole("status")).toBeInTheDocument();
    });

    it("renders large size", () => {
      renderWithProviders(<LoadingSpinner size="large" />);
      expect(screen.getByRole("status")).toBeInTheDocument();
    });
  });

  describe("Overlay mode", () => {
    it("renders as overlay when overlay prop is true", () => {
      renderWithProviders(<LoadingSpinner overlay />);
      const status = screen.getByRole("status");
      expect(status).toBeInTheDocument();
      // Check if parent has fixed positioning (overlay container)
      const overlayContainer = status.parentElement?.parentElement;
      expect(overlayContainer).toHaveStyle({ position: "fixed" });
    });

    it("renders inline when overlay prop is false", () => {
      renderWithProviders(<LoadingSpinner overlay={false} />);
      const status = screen.getByRole("status");
      expect(status).toBeInTheDocument();
      // Should not have fixed positioning
      expect(status.parentElement).not.toHaveStyle({ position: "fixed" });
    });
  });

  describe("Accessibility", () => {
    it("has proper ARIA attributes", () => {
      renderWithProviders(<LoadingSpinner label="Loading data" />);
      const spinner = screen.getByRole("status");
      expect(spinner).toHaveAttribute("aria-live", "polite");
      expect(spinner).toHaveAttribute("aria-busy", "true");
    });

    it("provides screen reader text", () => {
      renderWithProviders(<LoadingSpinner />);
      expect(screen.getByText("Loading...")).toBeInTheDocument();
    });

    it("uses custom label for screen readers", () => {
      renderWithProviders(<LoadingSpinner label="Processing your request" />);
      const labels = screen.getAllByText("Processing your request");
      expect(labels.length).toBeGreaterThan(0);
    });
  });

  describe("Custom styling", () => {
    it("applies custom className", () => {
      renderWithProviders(<LoadingSpinner className="custom-class" />);
      const spinner = screen.getByRole("status");
      expect(spinner).toHaveClass("custom-class");
    });

    it("accepts custom color prop", () => {
      renderWithProviders(<LoadingSpinner color="#FF0000" />);
      expect(screen.getByRole("status")).toBeInTheDocument();
    });
  });

  describe("Edge cases", () => {
    it("handles empty label gracefully", () => {
      renderWithProviders(<LoadingSpinner label="" />);
      expect(screen.getByRole("status")).toBeInTheDocument();
      expect(screen.getByText("Loading...")).toBeInTheDocument();
    });

    it("handles very long labels", () => {
      const longLabel =
        "This is a very long loading message that should be handled gracefully";
      renderWithProviders(<LoadingSpinner label={longLabel} />);
      const labels = screen.getAllByText(longLabel);
      expect(labels.length).toBeGreaterThan(0);
    });

    it("handles rapid visibility toggles", () => {
      const { rerender } = renderWithProviders(
        <LoadingSpinner visible={true} />,
      );
      expect(screen.getByRole("status")).toBeInTheDocument();

      rerender(<LoadingSpinner visible={false} />);
      expect(screen.queryByRole("status")).not.toBeInTheDocument();

      rerender(<LoadingSpinner visible={true} />);
      expect(screen.getByRole("status")).toBeInTheDocument();
    });
  });
});
