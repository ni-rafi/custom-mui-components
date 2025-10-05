/**
 * Tests for AlertBanner component.
 */

import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { AlertBanner } from "@/components/feedback/AlertBanner/AlertBanner";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("AlertBanner", () => {
  describe("Rendering", () => {
    it("renders with message", () => {
      renderWithProviders(<AlertBanner message="Test message" />);
      expect(screen.getByText("Test message")).toBeInTheDocument();
    });

    it("renders with title and message", () => {
      renderWithProviders(
        <AlertBanner title="Important" message="Read this carefully" />,
      );
      expect(screen.getByText("Important")).toBeInTheDocument();
      expect(screen.getByText("Read this carefully")).toBeInTheDocument();
    });

    it("renders without title", () => {
      renderWithProviders(<AlertBanner message="Just a message" />);
      expect(screen.getByText("Just a message")).toBeInTheDocument();
      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    });
  });

  describe("Severity levels", () => {
    it("renders success alert", () => {
      renderWithProviders(<AlertBanner message="Success" severity="success" />);
      const alert = screen.getByRole("status");
      expect(alert).toHaveClass("MuiAlert-standardSuccess");
    });

    it("renders error alert", () => {
      renderWithProviders(<AlertBanner message="Error" severity="error" />);
      const alert = screen.getByRole("alert");
      expect(alert).toHaveClass("MuiAlert-standardError");
    });

    it("renders warning alert", () => {
      renderWithProviders(<AlertBanner message="Warning" severity="warning" />);
      const alert = screen.getByRole("alert");
      expect(alert).toHaveClass("MuiAlert-standardWarning");
    });

    it("renders info alert by default", () => {
      renderWithProviders(<AlertBanner message="Info" />);
      const alert = screen.getByRole("status");
      expect(alert).toHaveClass("MuiAlert-standardInfo");
    });
  });

  describe("Variants", () => {
    it("renders standard variant by default", () => {
      renderWithProviders(<AlertBanner message="Standard" />);
      const alert = screen.getByRole("status");
      expect(alert).toHaveClass("MuiAlert-standard");
    });

    it("renders filled variant", () => {
      renderWithProviders(<AlertBanner message="Filled" variant="filled" />);
      const alert = screen.getByRole("status");
      expect(alert).toHaveClass("MuiAlert-filled");
    });

    it("renders outlined variant", () => {
      renderWithProviders(
        <AlertBanner message="Outlined" variant="outlined" />,
      );
      const alert = screen.getByRole("status");
      expect(alert).toHaveClass("MuiAlert-outlined");
    });
  });

  describe("Icon display", () => {
    it("shows icon by default", () => {
      renderWithProviders(
        <AlertBanner message="With icon" severity="success" />,
      );
      expect(screen.getByTestId("SuccessOutlinedIcon")).toBeInTheDocument();
    });

    it("hides icon when showIcon is false", () => {
      renderWithProviders(
        <AlertBanner message="No icon" severity="success" showIcon={false} />,
      );
      expect(
        screen.queryByTestId("SuccessOutlinedIcon"),
      ).not.toBeInTheDocument();
    });
  });

  describe("Dismissal", () => {
    it("does not show dismiss button by default", () => {
      renderWithProviders(<AlertBanner message="Not dismissible" />);
      expect(screen.queryByLabelText("Dismiss alert")).not.toBeInTheDocument();
    });

    it("shows dismiss button when dismissible is true", () => {
      renderWithProviders(<AlertBanner message="Dismissible" dismissible />);
      expect(screen.getByLabelText("Dismiss alert")).toBeInTheDocument();
    });

    it("hides alert when dismiss button is clicked", async () => {
      const user = userEvent.setup();
      renderWithProviders(
        <AlertBanner message="Click to dismiss" dismissible />,
      );

      const dismissButton = screen.getByLabelText("Dismiss alert");
      await user.click(dismissButton);

      await waitFor(
        () => {
          const container = screen.queryByTestId("alert-banner");
          const collapseRoot =
            container?.parentElement?.parentElement?.parentElement;
          expect(collapseRoot).toHaveClass("MuiCollapse-hidden");
        },
        { timeout: 500 },
      );
    });

    it("calls onDismiss callback when dismissed", async () => {
      const user = userEvent.setup();
      const onDismiss = vi.fn();
      renderWithProviders(
        <AlertBanner
          message="With callback"
          dismissible
          onDismiss={onDismiss}
        />,
      );

      const dismissButton = screen.getByLabelText("Dismiss alert");
      await user.click(dismissButton);

      await waitFor(() => {
        expect(onDismiss).toHaveBeenCalled();
      });
    });
  });

  describe("Action button", () => {
    it("does not show action button when not provided", () => {
      renderWithProviders(<AlertBanner message="No action" />);
      expect(
        screen.queryByRole("button", { name: /action/i }),
      ).not.toBeInTheDocument();
    });

    it("renders action button when provided", () => {
      const action = { label: "Retry", onClick: vi.fn() };
      renderWithProviders(
        <AlertBanner message="With action" action={action} />,
      );
      expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
    });

    it("calls action onClick when clicked", async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      const action = { label: "Undo", onClick };
      renderWithProviders(
        <AlertBanner message="Action test" action={action} />,
      );

      const actionButton = screen.getByRole("button", { name: "Undo" });
      await user.click(actionButton);

      expect(onClick).toHaveBeenCalled();
    });

    it("shows both action and dismiss buttons", () => {
      const action = { label: "Retry", onClick: vi.fn() };
      renderWithProviders(
        <AlertBanner message="Both buttons" action={action} dismissible />,
      );

      expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
      expect(screen.getByLabelText("Dismiss alert")).toBeInTheDocument();
    });
  });

  describe("Full width", () => {
    it("does not span full width by default", () => {
      renderWithProviders(<AlertBanner message="Default width" />);
      const container = screen.getByTestId("alert-banner");
      expect(container).not.toHaveStyle({ width: "100%" });
    });

    it("spans full width when fullWidth is true", () => {
      renderWithProviders(<AlertBanner message="Full width" fullWidth />);
      const container = screen.getByTestId("alert-banner");
      expect(container).toHaveStyle({ width: "100%" });
    });
  });

  describe("Accessibility", () => {
    it("uses alert role for error severity", () => {
      renderWithProviders(<AlertBanner message="Error" severity="error" />);
      expect(screen.getByRole("alert")).toBeInTheDocument();
    });

    it("uses alert role for warning severity", () => {
      renderWithProviders(<AlertBanner message="Warning" severity="warning" />);
      expect(screen.getByRole("alert")).toBeInTheDocument();
    });

    it("uses status role for info severity", () => {
      renderWithProviders(<AlertBanner message="Info" severity="info" />);
      expect(screen.getByRole("status")).toBeInTheDocument();
    });

    it("uses status role for success severity", () => {
      renderWithProviders(<AlertBanner message="Success" severity="success" />);
      expect(screen.getByRole("status")).toBeInTheDocument();
    });
  });

  describe("Custom styling", () => {
    it("applies custom className", () => {
      renderWithProviders(
        <AlertBanner message="Custom class" className="custom-alert" />,
      );
      const container = screen.getByTestId("alert-banner");
      expect(container).toHaveClass("custom-alert");
    });

    it("applies custom testId", () => {
      renderWithProviders(
        <AlertBanner message="Custom test ID" testId="my-alert" />,
      );
      expect(screen.getByTestId("my-alert")).toBeInTheDocument();
    });
  });

  describe("Edge cases", () => {
    it("handles empty message gracefully", () => {
      renderWithProviders(<AlertBanner message="" />);
      expect(screen.getByRole("status")).toBeInTheDocument();
    });

    it("handles very long messages", () => {
      const longMessage =
        "This is a very long alert message that should wrap properly and maintain good readability across different screen sizes";
      renderWithProviders(<AlertBanner message={longMessage} />);
      expect(screen.getByText(longMessage)).toBeInTheDocument();
    });

    it("handles multiple actions correctly", async () => {
      const user = userEvent.setup();
      const action = { label: "Action", onClick: vi.fn() };
      const onDismiss = vi.fn();

      renderWithProviders(
        <AlertBanner
          message="Multiple actions"
          action={action}
          dismissible
          onDismiss={onDismiss}
        />,
      );

      // Click action button
      await user.click(screen.getByRole("button", { name: "Action" }));
      expect(action.onClick).toHaveBeenCalled();

      // Click dismiss button
      await user.click(screen.getByLabelText("Dismiss alert"));
      await waitFor(() => {
        expect(onDismiss).toHaveBeenCalled();
      });
    });
  });
});
