/**
 * Tests for EmptyState component.
 */

import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { EmptyState } from "@/components/feedback/EmptyState/EmptyState";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("EmptyState", () => {
  describe("Rendering", () => {
    it("renders with title", () => {
      renderWithProviders(<EmptyState title="No items found" />);
      expect(screen.getByText("No items found")).toBeInTheDocument();
    });

    it("renders with title and description", () => {
      renderWithProviders(
        <EmptyState
          title="No results"
          description="Try adjusting your search criteria"
        />,
      );
      expect(screen.getByText("No results")).toBeInTheDocument();
      expect(
        screen.getByText("Try adjusting your search criteria"),
      ).toBeInTheDocument();
    });

    it("renders without description", () => {
      renderWithProviders(<EmptyState title="Empty" />);
      expect(screen.getByText("Empty")).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { name: "Empty" }),
      ).toBeInTheDocument();
    });
  });

  describe("Icons and illustrations", () => {
    it("shows default icon when no icon or illustration provided", () => {
      renderWithProviders(<EmptyState title="Empty" />);
      expect(screen.getByTestId("InboxIcon")).toBeInTheDocument();
    });

    it("shows custom icon when provided", () => {
      renderWithProviders(
        <EmptyState
          title="Empty"
          icon={<SearchIcon data-testid="custom-icon" />}
        />,
      );
      expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
      expect(screen.queryByTestId("InboxIcon")).not.toBeInTheDocument();
    });

    it("shows illustration when provided", () => {
      renderWithProviders(
        <EmptyState title="Empty" illustration="/test-image.png" />,
      );
      const img = screen.getByAltText("");
      expect(img).toHaveAttribute("src", "/test-image.png");
    });

    it("hides default icon when showDefaultIcon is false", () => {
      renderWithProviders(<EmptyState title="Empty" showDefaultIcon={false} />);
      expect(screen.queryByTestId("InboxIcon")).not.toBeInTheDocument();
    });

    it("prioritizes illustration over icon", () => {
      renderWithProviders(
        <EmptyState
          title="Empty"
          icon={<SearchIcon data-testid="custom-icon" />}
          illustration="/test-image.png"
        />,
      );
      expect(screen.getByAltText("")).toBeInTheDocument();
      expect(screen.queryByTestId("custom-icon")).not.toBeInTheDocument();
    });
  });

  describe("Size variants", () => {
    it("renders small size", () => {
      renderWithProviders(<EmptyState title="Small" size="small" />);
      expect(screen.getByText("Small")).toBeInTheDocument();
    });

    it("renders medium size by default", () => {
      renderWithProviders(<EmptyState title="Medium" />);
      expect(screen.getByText("Medium")).toBeInTheDocument();
    });

    it("renders large size", () => {
      renderWithProviders(<EmptyState title="Large" size="large" />);
      expect(screen.getByText("Large")).toBeInTheDocument();
    });
  });

  describe("Actions", () => {
    it("renders primary action button", () => {
      const onClick = vi.fn();
      renderWithProviders(
        <EmptyState
          title="Empty"
          primaryAction={{ label: "Add Item", onClick }}
        />,
      );
      expect(
        screen.getByRole("button", { name: "Add Item" }),
      ).toBeInTheDocument();
    });

    it("calls onClick when primary action is clicked", async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      renderWithProviders(
        <EmptyState
          title="Empty"
          primaryAction={{ label: "Create", onClick }}
        />,
      );

      await user.click(screen.getByRole("button", { name: "Create" }));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("renders primary action with icon", () => {
      renderWithProviders(
        <EmptyState
          title="Empty"
          primaryAction={{ label: "Add", onClick: vi.fn(), icon: <AddIcon /> }}
        />,
      );
      expect(screen.getByRole("button", { name: "Add" })).toBeInTheDocument();
    });

    it("renders secondary action button", () => {
      const onClick = vi.fn();
      renderWithProviders(
        <EmptyState
          title="Empty"
          secondaryAction={{ label: "Learn More", onClick }}
        />,
      );
      expect(
        screen.getByRole("button", { name: "Learn More" }),
      ).toBeInTheDocument();
    });

    it("calls onClick when secondary action is clicked", async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      renderWithProviders(
        <EmptyState
          title="Empty"
          secondaryAction={{ label: "Help", onClick }}
        />,
      );

      await user.click(screen.getByRole("button", { name: "Help" }));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("renders both primary and secondary actions", () => {
      renderWithProviders(
        <EmptyState
          title="Empty"
          primaryAction={{ label: "Create", onClick: vi.fn() }}
          secondaryAction={{ label: "Import", onClick: vi.fn() }}
        />,
      );
      expect(
        screen.getByRole("button", { name: "Create" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Import" }),
      ).toBeInTheDocument();
    });

    it("does not render action buttons when not provided", () => {
      renderWithProviders(<EmptyState title="Empty" />);
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("Custom styling", () => {
    it("applies custom className", () => {
      renderWithProviders(
        <EmptyState title="Empty" className="custom-empty" />,
      );
      const container = screen.getByTestId("empty-state");
      expect(container).toHaveClass("custom-empty");
    });

    it("applies custom testId", () => {
      renderWithProviders(<EmptyState title="Empty" testId="my-empty-state" />);
      expect(screen.getByTestId("my-empty-state")).toBeInTheDocument();
    });
  });

  describe("Edge cases", () => {
    it("handles very long titles", () => {
      const longTitle =
        "This is a very long title that should wrap properly across multiple lines";
      renderWithProviders(<EmptyState title={longTitle} />);
      expect(screen.getByText(longTitle)).toBeInTheDocument();
    });

    it("handles very long descriptions", () => {
      const longDesc =
        "This is a very long description that provides detailed information about why there is no data and what the user can do about it";
      renderWithProviders(<EmptyState title="Empty" description={longDesc} />);
      expect(screen.getByText(longDesc)).toBeInTheDocument();
    });

    it("handles empty string description", () => {
      renderWithProviders(<EmptyState title="Empty" description="" />);
      expect(screen.getByText("Empty")).toBeInTheDocument();
    });

    it("handles multiple rapid button clicks", async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      renderWithProviders(
        <EmptyState
          title="Empty"
          primaryAction={{ label: "Click Me", onClick }}
        />,
      );

      const button = screen.getByRole("button", { name: "Click Me" });
      await user.click(button);
      await user.click(button);
      await user.click(button);

      expect(onClick).toHaveBeenCalledTimes(3);
    });
  });

  describe("Accessibility", () => {
    it("uses proper heading for title", () => {
      renderWithProviders(<EmptyState title="No Data" />);
      expect(
        screen.getByRole("heading", { name: "No Data" }),
      ).toBeInTheDocument();
    });

    it("has proper semantic structure", () => {
      renderWithProviders(
        <EmptyState
          title="Empty"
          description="No items"
          primaryAction={{ label: "Add", onClick: vi.fn() }}
        />,
      );
      expect(screen.getByRole("heading")).toBeInTheDocument();
      expect(screen.getByRole("button")).toBeInTheDocument();
    });
  });
});
