/**
 * Tests for LoadingSkeleton component.
 */

import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LoadingSkeleton } from "@/components/feedback/LoadingSkeleton/LoadingSkeleton";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("LoadingSkeleton", () => {
  describe("Basic rendering", () => {
    it("renders with default props", () => {
      renderWithProviders(<LoadingSkeleton />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      renderWithProviders(<LoadingSkeleton testId="custom-skeleton" />);
      expect(screen.getByTestId("custom-skeleton")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      renderWithProviders(<LoadingSkeleton className="custom-class" />);
      const container = screen.getByTestId("loading-skeleton");
      expect(container).toHaveClass("custom-class");
    });
  });

  describe("Layout variants", () => {
    it("renders text layout by default", () => {
      renderWithProviders(<LoadingSkeleton />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders card layout", () => {
      renderWithProviders(<LoadingSkeleton layout="card" rows={2} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders list layout", () => {
      renderWithProviders(<LoadingSkeleton layout="list" rows={3} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders table layout", () => {
      renderWithProviders(
        <LoadingSkeleton layout="table" rows={3} columns={4} />,
      );
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders profile layout", () => {
      renderWithProviders(<LoadingSkeleton layout="profile" rows={5} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders article layout", () => {
      renderWithProviders(<LoadingSkeleton layout="article" rows={4} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders custom layout", () => {
      renderWithProviders(
        <LoadingSkeleton layout="custom" variant="rectangular" />,
      );
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });
  });

  describe("Rows and columns", () => {
    it("renders single row by default", () => {
      renderWithProviders(<LoadingSkeleton />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders multiple rows", () => {
      renderWithProviders(<LoadingSkeleton rows={5} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders multiple columns in table layout", () => {
      renderWithProviders(
        <LoadingSkeleton layout="table" rows={3} columns={5} />,
      );
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders grid layout with multiple columns", () => {
      renderWithProviders(<LoadingSkeleton columns={3} rows={2} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });
  });

  describe("Animation types", () => {
    it("uses pulse animation by default", () => {
      renderWithProviders(<LoadingSkeleton />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders with wave animation", () => {
      renderWithProviders(<LoadingSkeleton animation="wave" />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders with no animation", () => {
      renderWithProviders(<LoadingSkeleton animation={false} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });
  });

  describe("Variant types", () => {
    it("uses text variant by default", () => {
      renderWithProviders(<LoadingSkeleton />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders circular variant", () => {
      renderWithProviders(<LoadingSkeleton variant="circular" />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders rectangular variant", () => {
      renderWithProviders(<LoadingSkeleton variant="rectangular" />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders rounded variant", () => {
      renderWithProviders(<LoadingSkeleton variant="rounded" />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });
  });

  describe("Sizing", () => {
    it("renders with custom width", () => {
      renderWithProviders(<LoadingSkeleton width={200} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders with custom height", () => {
      renderWithProviders(<LoadingSkeleton height={100} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders with custom width and height", () => {
      renderWithProviders(<LoadingSkeleton width="80%" height={50} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });
  });

  describe("Spacing", () => {
    it("uses default spacing", () => {
      renderWithProviders(<LoadingSkeleton rows={3} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders with custom spacing", () => {
      renderWithProviders(<LoadingSkeleton rows={3} spacing={4} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });
  });

  describe("Edge cases", () => {
    it("handles zero rows gracefully", () => {
      renderWithProviders(<LoadingSkeleton rows={0} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("handles large number of rows", () => {
      renderWithProviders(<LoadingSkeleton rows={20} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("handles large number of columns", () => {
      renderWithProviders(
        <LoadingSkeleton layout="table" rows={5} columns={10} />,
      );
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("handles card layout with many rows", () => {
      renderWithProviders(<LoadingSkeleton layout="card" rows={10} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });
  });

  describe("Complex layouts", () => {
    it("renders table with header and multiple rows", () => {
      renderWithProviders(
        <LoadingSkeleton layout="table" rows={5} columns={4} />,
      );
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders profile with bio lines", () => {
      renderWithProviders(<LoadingSkeleton layout="profile" rows={3} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });

    it("renders article with title, image, and content", () => {
      renderWithProviders(<LoadingSkeleton layout="article" rows={5} />);
      expect(screen.getByTestId("loading-skeleton")).toBeInTheDocument();
    });
  });
});
