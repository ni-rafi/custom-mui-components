/**
 * Tests for ErrorState component.
 */

import BugReportIcon from "@mui/icons-material/BugReport";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ErrorState } from "@/components/feedback/ErrorState/ErrorState";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("ErrorState", () => {
  describe("Rendering", () => {
    it("renders with title", () => {
      renderWithProviders(<ErrorState title="Something went wrong" />);
      expect(screen.getByText("Something went wrong")).toBeInTheDocument();
    });

    it("renders with title and message", () => {
      renderWithProviders(
        <ErrorState
          title="Error"
          message="Unable to load data. Please try again."
        />,
      );
      expect(screen.getByText("Error")).toBeInTheDocument();
      expect(
        screen.getByText("Unable to load data. Please try again."),
      ).toBeInTheDocument();
    });

    it("renders without message", () => {
      renderWithProviders(<ErrorState title="Error occurred" />);
      expect(screen.getByText("Error occurred")).toBeInTheDocument();
    });

    it("renders error code when provided", () => {
      renderWithProviders(<ErrorState title="Error" errorCode="ERR_500" />);
      expect(screen.getByText("Error Code: ERR_500")).toBeInTheDocument();
    });
  });

  describe("Severity levels", () => {
    it("renders error severity by default", () => {
      renderWithProviders(<ErrorState title="Error" />);
      expect(screen.getByTestId("ErrorOutlineIcon")).toBeInTheDocument();
    });

    it("renders warning severity", () => {
      renderWithProviders(<ErrorState title="Warning" severity="warning" />);
      expect(screen.getByTestId("WarningAmberIcon")).toBeInTheDocument();
    });

    it("renders custom icon when provided", () => {
      renderWithProviders(
        <ErrorState
          title="Error"
          icon={<BugReportIcon data-testid="custom-icon" />}
        />,
      );
      expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
      expect(screen.queryByTestId("ErrorOutlineIcon")).not.toBeInTheDocument();
    });
  });

  describe("Retry functionality", () => {
    it("does not show retry button by default", () => {
      renderWithProviders(<ErrorState title="Error" />);
      expect(
        screen.queryByRole("button", { name: /try again/i }),
      ).not.toBeInTheDocument();
    });

    it("shows retry button when showRetry is true", () => {
      renderWithProviders(
        <ErrorState title="Error" showRetry onRetry={vi.fn()} />,
      );
      expect(
        screen.getByRole("button", { name: "Try Again" }),
      ).toBeInTheDocument();
    });

    it("calls onRetry when retry button is clicked", async () => {
      const user = userEvent.setup();
      const onRetry = vi.fn();
      renderWithProviders(
        <ErrorState title="Error" showRetry onRetry={onRetry} />,
      );

      await user.click(screen.getByRole("button", { name: "Try Again" }));
      expect(onRetry).toHaveBeenCalledTimes(1);
    });

    it("shows loading state when retryLoading is true", () => {
      renderWithProviders(
        <ErrorState title="Error" showRetry onRetry={vi.fn()} retryLoading />,
      );
      expect(
        screen.getByRole("button", { name: "Retrying..." }),
      ).toBeDisabled();
      expect(screen.getByRole("progressbar")).toBeInTheDocument();
    });

    it("uses custom retry label", () => {
      renderWithProviders(
        <ErrorState
          title="Error"
          showRetry
          onRetry={vi.fn()}
          retryLabel="Reload"
        />,
      );
      expect(
        screen.getByRole("button", { name: "Reload" }),
      ).toBeInTheDocument();
    });
  });

  describe("Secondary action", () => {
    it("renders secondary action button", () => {
      const onClick = vi.fn();
      renderWithProviders(
        <ErrorState
          title="Error"
          secondaryAction={{ label: "Go Home", onClick }}
        />,
      );
      expect(
        screen.getByRole("button", { name: "Go Home" }),
      ).toBeInTheDocument();
    });

    it("calls onClick when secondary action is clicked", async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      renderWithProviders(
        <ErrorState
          title="Error"
          secondaryAction={{ label: "Contact Support", onClick }}
        />,
      );

      await user.click(screen.getByRole("button", { name: "Contact Support" }));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("renders both retry and secondary action", () => {
      renderWithProviders(
        <ErrorState
          title="Error"
          showRetry
          onRetry={vi.fn()}
          secondaryAction={{ label: "Help", onClick: vi.fn() }}
        />,
      );
      expect(
        screen.getByRole("button", { name: "Try Again" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Help" })).toBeInTheDocument();
    });
  });

  describe("Technical details", () => {
    it("does not show details toggle by default", () => {
      renderWithProviders(<ErrorState title="Error" />);
      expect(screen.queryByText(/technical details/i)).not.toBeInTheDocument();
    });

    it("shows details toggle when showDetails is true", () => {
      renderWithProviders(
        <ErrorState title="Error" showDetails details="Stack trace here" />,
      );
      expect(screen.getByText("Show Technical Details")).toBeInTheDocument();
    });

    it("expands details when toggle is clicked", async () => {
      const user = userEvent.setup();
      renderWithProviders(
        <ErrorState
          title="Error"
          showDetails
          details="Error: Network timeout"
        />,
      );

      expect(screen.queryByText("Error: Network timeout")).not.toBeVisible();

      await user.click(screen.getByText("Show Technical Details"));

      await waitFor(() => {
        expect(screen.getByText("Error: Network timeout")).toBeVisible();
      });
      expect(screen.getByText("Hide Technical Details")).toBeInTheDocument();
    });

    it("collapses details when toggle is clicked again", async () => {
      const user = userEvent.setup();
      renderWithProviders(
        <ErrorState title="Error" showDetails details="Stack trace" />,
      );

      await user.click(screen.getByText("Show Technical Details"));
      await waitFor(() => {
        expect(screen.getByText("Stack trace")).toBeVisible();
      });

      await user.click(screen.getByText("Hide Technical Details"));
      await waitFor(() => {
        expect(screen.queryByText("Stack trace")).not.toBeVisible();
      });
    });

    it("does not show details section when details prop is missing", () => {
      renderWithProviders(<ErrorState title="Error" showDetails />);
      expect(screen.queryByText(/technical details/i)).not.toBeInTheDocument();
    });
  });

  describe("Custom styling", () => {
    it("applies custom className", () => {
      renderWithProviders(
        <ErrorState title="Error" className="custom-error" />,
      );
      const container = screen.getByTestId("error-state");
      expect(container).toHaveClass("custom-error");
    });

    it("applies custom testId", () => {
      renderWithProviders(<ErrorState title="Error" testId="my-error" />);
      expect(screen.getByTestId("my-error")).toBeInTheDocument();
    });
  });

  describe("Edge cases", () => {
    it("handles very long titles", () => {
      const longTitle =
        "This is a very long error title that should wrap properly";
      renderWithProviders(<ErrorState title={longTitle} />);
      expect(screen.getByText(longTitle)).toBeInTheDocument();
    });

    it("handles very long messages", () => {
      const longMessage =
        "This is a very long error message with detailed information about what went wrong";
      renderWithProviders(<ErrorState title="Error" message={longMessage} />);
      expect(screen.getByText(longMessage)).toBeInTheDocument();
    });

    it("handles very long technical details", () => {
      const longDetails = "Error: ".repeat(100);
      renderWithProviders(
        <ErrorState title="Error" showDetails details={longDetails} />,
      );
      expect(screen.getByText("Show Technical Details")).toBeInTheDocument();
    });

    it("handles multiple rapid retry clicks", async () => {
      const user = userEvent.setup();
      const onRetry = vi.fn();
      renderWithProviders(
        <ErrorState title="Error" showRetry onRetry={onRetry} />,
      );

      const button = screen.getByRole("button", { name: "Try Again" });
      await user.click(button);
      await user.click(button);
      await user.click(button);

      expect(onRetry).toHaveBeenCalledTimes(3);
    });
  });

  describe("Accessibility", () => {
    it("uses proper heading for title", () => {
      renderWithProviders(<ErrorState title="Error Occurred" />);
      expect(
        screen.getByRole("heading", { name: "Error Occurred" }),
      ).toBeInTheDocument();
    });

    it("has proper semantic structure", () => {
      renderWithProviders(
        <ErrorState
          title="Error"
          message="Something went wrong"
          showRetry
          onRetry={vi.fn()}
        />,
      );
      expect(screen.getByRole("heading")).toBeInTheDocument();
      expect(screen.getByRole("button")).toBeInTheDocument();
    });
  });
});
