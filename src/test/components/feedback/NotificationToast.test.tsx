/**
 * Tests for NotificationToast component.
 */

import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NotificationToast } from "@/components/feedback/NotificationToast/NotificationToast";
import type { Notification } from "@/components/feedback/NotificationToast/types";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("NotificationToast", () => {
  const mockDismiss = vi.fn();

  const createNotification = (
    overrides?: Partial<Notification>,
  ): Notification => ({
    id: "1",
    message: "Test notification",
    severity: "info",
    ...overrides,
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe("Rendering", () => {
    it("renders nothing when notifications array is empty", () => {
      renderWithProviders(
        <NotificationToast notifications={[]} onDismiss={mockDismiss} />,
      );
      expect(
        screen.queryByTestId("notification-toast"),
      ).not.toBeInTheDocument();
    });

    it("renders a single notification", () => {
      const notification = createNotification();
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );
      expect(screen.getByText("Test notification")).toBeInTheDocument();
    });

    it("renders multiple notifications", () => {
      const notifications: Notification[] = [
        createNotification({ id: "1", message: "First" }),
        createNotification({ id: "2", message: "Second" }),
        createNotification({ id: "3", message: "Third" }),
      ];
      renderWithProviders(
        <NotificationToast
          notifications={notifications}
          onDismiss={mockDismiss}
        />,
      );
      expect(screen.getByText("First")).toBeInTheDocument();
      expect(screen.getByText("Second")).toBeInTheDocument();
      expect(screen.getByText("Third")).toBeInTheDocument();
    });

    it("respects maxVisible limit", () => {
      const notifications: Notification[] = [
        createNotification({ id: "1", message: "First" }),
        createNotification({ id: "2", message: "Second" }),
        createNotification({ id: "3", message: "Third" }),
        createNotification({ id: "4", message: "Fourth" }),
      ];
      renderWithProviders(
        <NotificationToast
          notifications={notifications}
          maxVisible={2}
          onDismiss={mockDismiss}
        />,
      );
      expect(screen.getByText("First")).toBeInTheDocument();
      expect(screen.getByText("Second")).toBeInTheDocument();
      expect(screen.queryByText("Third")).not.toBeInTheDocument();
      expect(screen.queryByText("Fourth")).not.toBeInTheDocument();
    });
  });

  describe("Severity levels", () => {
    it("renders success notification", () => {
      const notification = createNotification({ severity: "success" });
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );
      expect(screen.getByRole("alert")).toHaveClass("MuiAlert-standardSuccess");
    });

    it("renders error notification", () => {
      const notification = createNotification({ severity: "error" });
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );
      expect(screen.getByRole("alert")).toHaveClass("MuiAlert-standardError");
    });

    it("renders warning notification", () => {
      const notification = createNotification({ severity: "warning" });
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );
      expect(screen.getByRole("alert")).toHaveClass("MuiAlert-standardWarning");
    });

    it("renders info notification", () => {
      const notification = createNotification({ severity: "info" });
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );
      expect(screen.getByRole("alert")).toHaveClass("MuiAlert-standardInfo");
    });
  });

  describe("Title and message", () => {
    it("renders notification with title", () => {
      const notification = createNotification({
        title: "Important",
        message: "Read this",
      });
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );
      expect(screen.getByText("Important")).toBeInTheDocument();
      expect(screen.getByText("Read this")).toBeInTheDocument();
    });

    it("renders notification without title", () => {
      const notification = createNotification({ message: "Just a message" });
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );
      expect(screen.getByText("Just a message")).toBeInTheDocument();
    });
  });

  describe("Dismissal", () => {
    it("calls onDismiss when close button is clicked", async () => {
      const user = userEvent.setup();
      const notification = createNotification({ id: "test-1" });
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );

      const closeButton = screen.getByLabelText("Close notification");
      await user.click(closeButton);

      expect(mockDismiss).toHaveBeenCalledWith("test-1");
    });

    it("does not show close button when dismissible is false", () => {
      const notification = createNotification({ dismissible: false });
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );
      expect(
        screen.queryByLabelText("Close notification"),
      ).not.toBeInTheDocument();
    });

    it("auto-dismisses after duration", async () => {
      const notification = createNotification({ id: "auto-1", duration: 100 });
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );

      expect(mockDismiss).not.toHaveBeenCalled();

      await waitFor(
        () => {
          expect(mockDismiss).toHaveBeenCalledWith("auto-1");
        },
        { timeout: 200 },
      );
    });

    it("does not auto-dismiss when duration is 0", async () => {
      const notification = createNotification({ duration: 0 });
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );

      // Wait a bit to ensure no auto-dismiss
      await new Promise((resolve) => setTimeout(resolve, 100));
      expect(mockDismiss).not.toHaveBeenCalled();
    });
  });

  describe("Action button", () => {
    it("renders action button when provided", () => {
      const action = { label: "Undo", onClick: vi.fn() };
      const notification = createNotification({ action });
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );
      expect(screen.getByRole("button", { name: "Undo" })).toBeInTheDocument();
    });

    it("calls action onClick and dismisses when action button is clicked", async () => {
      const user = userEvent.setup();
      const actionClick = vi.fn();
      const action = { label: "Retry", onClick: actionClick };
      const notification = createNotification({ id: "action-1", action });
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );

      const actionButton = screen.getByRole("button", { name: "Retry" });
      await user.click(actionButton);

      expect(actionClick).toHaveBeenCalled();
      expect(mockDismiss).toHaveBeenCalledWith("action-1");
    });
  });

  describe("Positioning", () => {
    it("applies top-right position by default", () => {
      const notification = createNotification();
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );
      const container = screen.getByTestId("notification-toast");
      expect(container).toHaveStyle({ top: "16px", right: "16px" });
    });

    it("applies top-left position", () => {
      const notification = createNotification();
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          position="top-left"
          onDismiss={mockDismiss}
        />,
      );
      const container = screen.getByTestId("notification-toast");
      expect(container).toHaveStyle({ top: "16px", left: "16px" });
    });

    it("applies bottom-center position", () => {
      const notification = createNotification();
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          position="bottom-center"
          onDismiss={mockDismiss}
        />,
      );
      const container = screen.getByTestId("notification-toast");
      expect(container).toHaveStyle({ bottom: "16px" });
    });
  });

  describe("Edge cases", () => {
    it("handles rapid notification additions", () => {
      const { rerender } = renderWithProviders(
        <NotificationToast notifications={[]} onDismiss={mockDismiss} />,
      );

      const firstNotifications: Notification[] = [
        createNotification({ id: "1", message: "First" }),
      ];
      rerender(
        <NotificationToast
          notifications={firstNotifications}
          onDismiss={mockDismiss}
        />,
      );
      expect(screen.getByText("First")).toBeInTheDocument();

      const secondNotifications: Notification[] = [
        createNotification({ id: "1", message: "First" }),
        createNotification({ id: "2", message: "Second" }),
      ];
      rerender(
        <NotificationToast
          notifications={secondNotifications}
          onDismiss={mockDismiss}
        />,
      );
      expect(screen.getByText("Second")).toBeInTheDocument();

      const thirdNotifications: Notification[] = [
        createNotification({ id: "1", message: "First" }),
        createNotification({ id: "2", message: "Second" }),
        createNotification({ id: "3", message: "Third" }),
      ];
      rerender(
        <NotificationToast
          notifications={thirdNotifications}
          onDismiss={mockDismiss}
        />,
      );
      expect(screen.getByText("Third")).toBeInTheDocument();
    });

    it("calls onDismiss callback when provided", async () => {
      const user = userEvent.setup();
      const onDismissCallback = vi.fn();
      const notification = createNotification({
        id: "callback-1",
        onDismiss: onDismissCallback,
      });
      renderWithProviders(
        <NotificationToast
          notifications={[notification]}
          onDismiss={mockDismiss}
        />,
      );

      const closeButton = screen.getByLabelText("Close notification");
      await user.click(closeButton);

      expect(onDismissCallback).toHaveBeenCalled();
      expect(mockDismiss).toHaveBeenCalledWith("callback-1");
    });
  });
});
