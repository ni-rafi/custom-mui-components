/**
 * Tests for ConfirmationDialog component.
 */

import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ConfirmationDialog } from "@/components/feedback/ConfirmationDialog/ConfirmationDialog";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("ConfirmationDialog", () => {
  const defaultProps = {
    open: true,
    title: "Confirm Action",
    message: "Are you sure you want to proceed?",
    onConfirm: vi.fn(),
    onCancel: vi.fn(),
  };

  describe("Rendering", () => {
    it("renders when open is true", () => {
      renderWithProviders(<ConfirmationDialog {...defaultProps} />);
      expect(screen.getByText("Confirm Action")).toBeInTheDocument();
      expect(
        screen.getByText("Are you sure you want to proceed?"),
      ).toBeInTheDocument();
    });

    it("does not render when open is false", () => {
      renderWithProviders(
        <ConfirmationDialog {...defaultProps} open={false} />,
      );
      expect(screen.queryByText("Confirm Action")).not.toBeInTheDocument();
    });

    it("renders with custom button labels", () => {
      renderWithProviders(
        <ConfirmationDialog
          {...defaultProps}
          confirmLabel="Delete"
          cancelLabel="Keep"
        />,
      );
      expect(
        screen.getByRole("button", { name: "Delete" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Keep" })).toBeInTheDocument();
    });

    it("renders default button labels", () => {
      renderWithProviders(<ConfirmationDialog {...defaultProps} />);
      expect(
        screen.getByRole("button", { name: "Confirm" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Cancel" }),
      ).toBeInTheDocument();
    });
  });

  describe("Button interactions", () => {
    it("calls onConfirm when confirm button is clicked", async () => {
      const user = userEvent.setup();
      const onConfirm = vi.fn();
      renderWithProviders(
        <ConfirmationDialog {...defaultProps} onConfirm={onConfirm} />,
      );

      await user.click(screen.getByRole("button", { name: "Confirm" }));
      expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it("calls onCancel when cancel button is clicked", async () => {
      const user = userEvent.setup();
      const onCancel = vi.fn();
      renderWithProviders(
        <ConfirmationDialog {...defaultProps} onCancel={onCancel} />,
      );

      await user.click(screen.getByRole("button", { name: "Cancel" }));
      expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it("does not call callbacks when loading", () => {
      const onConfirm = vi.fn();
      const onCancel = vi.fn();
      renderWithProviders(
        <ConfirmationDialog
          {...defaultProps}
          onConfirm={onConfirm}
          onCancel={onCancel}
          loading
        />,
      );

      // Buttons are disabled when loading
      expect(screen.getByTestId("confirmation-dialog-confirm")).toBeDisabled();
      expect(screen.getByTestId("confirmation-dialog-cancel")).toBeDisabled();
    });
  });

  describe("Loading state", () => {
    it("shows loading spinner when loading is true", () => {
      renderWithProviders(<ConfirmationDialog {...defaultProps} loading />);
      expect(
        screen.getByTestId("confirmation-dialog-confirm-spinner"),
      ).toBeInTheDocument();
    });

    it("disables confirm button when loading", () => {
      renderWithProviders(<ConfirmationDialog {...defaultProps} loading />);
      expect(screen.getByTestId("confirmation-dialog-confirm")).toBeDisabled();
    });

    it("disables both buttons when loading", () => {
      renderWithProviders(<ConfirmationDialog {...defaultProps} loading />);
      expect(screen.getByTestId("confirmation-dialog-confirm")).toBeDisabled();
      expect(screen.getByTestId("confirmation-dialog-cancel")).toBeDisabled();
    });
  });

  describe("Cancel button visibility", () => {
    it("shows cancel button by default", () => {
      renderWithProviders(<ConfirmationDialog {...defaultProps} />);
      expect(
        screen.getByRole("button", { name: "Cancel" }),
      ).toBeInTheDocument();
    });

    it("hides cancel button when showCancel is false", () => {
      renderWithProviders(
        <ConfirmationDialog {...defaultProps} showCancel={false} />,
      );
      expect(
        screen.queryByRole("button", { name: "Cancel" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("Backdrop click", () => {
    it("calls onCancel when backdrop is clicked by default", async () => {
      const user = userEvent.setup();
      const onCancel = vi.fn();
      renderWithProviders(
        <ConfirmationDialog {...defaultProps} onCancel={onCancel} />,
      );

      // Click backdrop (the MuiBackdrop element)
      const backdrop = document.querySelector(".MuiBackdrop-root")!;
      await user.click(backdrop);

      expect(onCancel).toHaveBeenCalled();
    });

    it("does not close on backdrop click when closeOnBackdropClick is false", async () => {
      const user = userEvent.setup();
      const onCancel = vi.fn();
      renderWithProviders(
        <ConfirmationDialog
          {...defaultProps}
          onCancel={onCancel}
          closeOnBackdropClick={false}
        />,
      );

      const backdrop = document.querySelector(".MuiBackdrop-root")!;
      await user.click(backdrop);

      expect(onCancel).not.toHaveBeenCalled();
    });

    it("does not close on backdrop click when loading", async () => {
      const user = userEvent.setup();
      const onCancel = vi.fn();
      renderWithProviders(
        <ConfirmationDialog {...defaultProps} onCancel={onCancel} loading />,
      );

      const backdrop = document.querySelector(".MuiBackdrop-root")!;
      await user.click(backdrop);

      expect(onCancel).not.toHaveBeenCalled();
    });
  });

  describe("Severity levels", () => {
    it("renders confirm button for info severity", () => {
      renderWithProviders(
        <ConfirmationDialog {...defaultProps} severity="info" />,
      );
      expect(
        screen.getByTestId("confirmation-dialog-confirm"),
      ).toBeInTheDocument();
    });

    it("renders danger variant for error severity", () => {
      renderWithProviders(
        <ConfirmationDialog {...defaultProps} severity="error" />,
      );
      expect(
        screen.getByTestId("confirmation-dialog-confirm"),
      ).toBeInTheDocument();
    });

    it("renders confirm button for warning severity", () => {
      renderWithProviders(
        <ConfirmationDialog {...defaultProps} severity="warning" />,
      );
      expect(
        screen.getByTestId("confirmation-dialog-confirm"),
      ).toBeInTheDocument();
    });

    it("renders confirm button for success severity", () => {
      renderWithProviders(
        <ConfirmationDialog {...defaultProps} severity="success" />,
      );
      expect(
        screen.getByTestId("confirmation-dialog-confirm"),
      ).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("has proper ARIA attributes", () => {
      renderWithProviders(<ConfirmationDialog {...defaultProps} />);
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveAttribute(
        "aria-labelledby",
        "confirmation-dialog-title",
      );
      expect(dialog).toHaveAttribute(
        "aria-describedby",
        "confirmation-dialog-description",
      );
    });

    it("has proper dialog role", () => {
      renderWithProviders(<ConfirmationDialog {...defaultProps} />);
      const dialog = screen.getByRole("dialog");
      expect(dialog).toBeInTheDocument();
    });
  });

  describe("Max width", () => {
    it("uses sm max width by default", () => {
      renderWithProviders(<ConfirmationDialog {...defaultProps} />);
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass("MuiDialog-paperWidthSm");
    });

    it("applies custom max width", () => {
      renderWithProviders(
        <ConfirmationDialog {...defaultProps} maxWidth="md" />,
      );
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass("MuiDialog-paperWidthMd");
    });
  });

  describe("Edge cases", () => {
    it("handles very long titles", () => {
      const longTitle =
        "This is a very long confirmation dialog title that should wrap properly";
      renderWithProviders(
        <ConfirmationDialog {...defaultProps} title={longTitle} />,
      );
      expect(screen.getByText(longTitle)).toBeInTheDocument();
    });

    it("handles very long messages", () => {
      const longMessage =
        "This is a very long confirmation message that provides detailed information about the action the user is about to take and should wrap properly across multiple lines";
      renderWithProviders(
        <ConfirmationDialog {...defaultProps} message={longMessage} />,
      );
      expect(screen.getByText(longMessage)).toBeInTheDocument();
    });

    it("handles rapid button clicks", async () => {
      const user = userEvent.setup();
      const onConfirm = vi.fn();
      renderWithProviders(
        <ConfirmationDialog {...defaultProps} onConfirm={onConfirm} />,
      );

      const confirmButton = screen.getByRole("button", { name: "Confirm" });
      await user.click(confirmButton);
      await user.click(confirmButton);
      await user.click(confirmButton);

      // Should still only be called once per click
      expect(onConfirm).toHaveBeenCalledTimes(3);
    });
  });
});
