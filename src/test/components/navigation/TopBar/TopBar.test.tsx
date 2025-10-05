/**
 * Tests for TopBar component.
 */

import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { TopBar } from "@/components/navigation/TopBar";
import type {
  TopBarNotification,
  TopBarUser,
} from "@/components/navigation/TopBar/types";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

const mockUser: TopBarUser = {
  name: "John Doe",
  email: "john@example.com",
  role: "Administrator",
  initials: "JD",
};

const mockNotifications: TopBarNotification[] = [
  {
    id: "1",
    title: "New Message",
    message: "You have a new message from Jane",
    timestamp: new Date("2024-01-01T10:00:00"),
    read: false,
  },
  {
    id: "2",
    title: "System Update",
    message: "System will be updated tonight",
    timestamp: new Date("2024-01-01T09:00:00"),
    read: true,
  },
  {
    id: "3",
    title: "Task Assigned",
    message: "New task has been assigned to you",
    timestamp: new Date("2024-01-01T08:00:00"),
    read: false,
  },
];

describe("TopBar", () => {
  describe("Rendering", () => {
    it("renders with default props", () => {
      renderWithProviders(<TopBar />);
      expect(screen.getByTestId("top-bar")).toBeInTheDocument();
    });

    it("applies custom testId", () => {
      renderWithProviders(<TopBar testId="custom-topbar" />);
      expect(screen.getByTestId("custom-topbar")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      const { container } = renderWithProviders(
        <TopBar className="custom-class" />,
      );
      expect(container.querySelector(".custom-class")).toBeInTheDocument();
    });

    it("renders notification icon", () => {
      renderWithProviders(<TopBar />);
      expect(screen.getByLabelText(/notifications/i)).toBeInTheDocument();
    });

    it("renders theme toggle button", () => {
      renderWithProviders(<TopBar />);
      expect(screen.getByRole("switch")).toBeInTheDocument();
    });

    it("renders user avatar when user provided", () => {
      renderWithProviders(<TopBar user={mockUser} />);
      expect(screen.getByLabelText("user menu")).toBeInTheDocument();
    });

    it("does not render user avatar when user not provided", () => {
      renderWithProviders(<TopBar />);
      expect(screen.queryByLabelText("user menu")).not.toBeInTheDocument();
    });
  });

  describe("Notifications", () => {
    it("displays unread count badge", () => {
      renderWithProviders(<TopBar notifications={mockNotifications} />);
      expect(screen.getByText("2")).toBeInTheDocument(); // 2 unread
    });

    it("uses provided unreadCount over calculated", () => {
      renderWithProviders(
        <TopBar notifications={mockNotifications} unreadCount={5} />,
      );
      expect(screen.getByText("5")).toBeInTheDocument();
    });

    it("opens notifications popover on click", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TopBar notifications={mockNotifications} />);

      const notificationButton = screen.getByLabelText(/notifications/i);
      await user.click(notificationButton);

      expect(await screen.findByText("New Message")).toBeInTheDocument();
      expect(screen.getByText("System Update")).toBeInTheDocument();
    });

    it("calls onNotificationClick when notification clicked", async () => {
      const user = userEvent.setup();
      const onNotificationClick = vi.fn();
      renderWithProviders(
        <TopBar
          notifications={mockNotifications}
          onNotificationClick={onNotificationClick}
        />,
      );

      const notificationButton = screen.getByLabelText(/notifications/i);
      await user.click(notificationButton);

      const firstNotification = await screen.findByText("New Message");
      await user.click(firstNotification);

      expect(onNotificationClick).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "1",
          title: "New Message",
        }),
      );
    });

    it("calls onMarkAllRead when button clicked", async () => {
      const user = userEvent.setup();
      const onMarkAllRead = vi.fn();
      renderWithProviders(
        <TopBar
          notifications={mockNotifications}
          onMarkAllRead={onMarkAllRead}
        />,
      );

      const notificationButton = screen.getByLabelText(/notifications/i);
      await user.click(notificationButton);

      const markAllButton = await screen.findByText(/mark all read/i);
      await user.click(markAllButton);

      expect(onMarkAllRead).toHaveBeenCalled();
    });

    it("shows empty state when no notifications", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TopBar notifications={[]} />);

      const notificationButton = screen.getByLabelText(/notifications/i);
      await user.click(notificationButton);

      expect(await screen.findByText("No notifications")).toBeInTheDocument();
    });

    it("closes popover when clicking outside", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TopBar notifications={mockNotifications} />);

      const notificationButton = screen.getByLabelText(/notifications/i);
      await user.click(notificationButton);

      expect(await screen.findByText("New Message")).toBeInTheDocument();

      // Click outside (on the backdrop)
      await user.keyboard("{Escape}");

      expect(screen.queryByText("New Message")).not.toBeInTheDocument();
    });
  });

  describe("User Menu", () => {
    it("displays user avatar with initials", () => {
      renderWithProviders(<TopBar user={mockUser} />);
      expect(screen.getByText("JD")).toBeInTheDocument();
    });

    it("opens user menu on avatar click", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TopBar user={mockUser} />);

      const avatarButton = screen.getByLabelText("user menu");
      await user.click(avatarButton);

      expect(await screen.findByText("John Doe")).toBeInTheDocument();
      expect(screen.getByText("john@example.com")).toBeInTheDocument();
      expect(screen.getByText("Administrator")).toBeInTheDocument();
    });

    it("displays menu items", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TopBar user={mockUser} />);

      const avatarButton = screen.getByLabelText("user menu");
      await user.click(avatarButton);

      expect(await screen.findByText("Profile")).toBeInTheDocument();
      expect(screen.getByText("Settings")).toBeInTheDocument();
      expect(screen.getByText("Logout")).toBeInTheDocument();
    });

    it("calls onUserMenuClick when menu item clicked", async () => {
      const user = userEvent.setup();
      const onUserMenuClick = vi.fn();
      renderWithProviders(
        <TopBar user={mockUser} onUserMenuClick={onUserMenuClick} />,
      );

      const avatarButton = screen.getByLabelText("user menu");
      await user.click(avatarButton);

      const profileItem = await screen.findByText("Profile");
      await user.click(profileItem);

      expect(onUserMenuClick).toHaveBeenCalledWith("profile");
    });

    it("calls onLogout when logout clicked", async () => {
      const user = userEvent.setup();
      const onLogout = vi.fn();
      renderWithProviders(<TopBar user={mockUser} onLogout={onLogout} />);

      const avatarButton = screen.getByLabelText("user menu");
      await user.click(avatarButton);

      const logoutItem = await screen.findByText("Logout");
      await user.click(logoutItem);

      expect(onLogout).toHaveBeenCalled();
    });

    it("closes menu after menu item click", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TopBar user={mockUser} />);

      const avatarButton = screen.getByLabelText("user menu");
      await user.click(avatarButton);

      const profileItem = await screen.findByText("Profile");
      await user.click(profileItem);

      // Menu should be closed
      expect(screen.queryByText("john@example.com")).not.toBeInTheDocument();
    });
  });

  describe("Theme Toggle", () => {
    it("renders theme toggle button", () => {
      renderWithProviders(<TopBar />);
      expect(screen.getByRole("switch")).toBeInTheDocument();
    });

    it("theme toggle is clickable", async () => {
      const user = userEvent.setup();
      renderWithProviders(<TopBar />);

      const themeToggle = screen.getByRole("switch");
      await user.click(themeToggle);

      // Theme should toggle (tested in ThemeModeToggle tests)
      expect(themeToggle).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles user without role", async () => {
      const user = userEvent.setup();
      const userWithoutRole: TopBarUser = {
        name: "Jane Doe",
        email: "jane@example.com",
        initials: "JD",
      };

      renderWithProviders(<TopBar user={userWithoutRole} />);

      const avatarButton = screen.getByLabelText("user menu");
      await user.click(avatarButton);

      expect(await screen.findByText("Jane Doe")).toBeInTheDocument();
      expect(screen.getByText("jane@example.com")).toBeInTheDocument();
      expect(screen.queryByText("Administrator")).not.toBeInTheDocument();
    });

    it("handles user without initials", () => {
      const userWithoutInitials: TopBarUser = {
        name: "Test User",
        email: "test@example.com",
      };

      renderWithProviders(<TopBar user={userWithoutInitials} />);
      expect(screen.getByText("T")).toBeInTheDocument(); // First letter of name
    });

    it("handles zero unread notifications", () => {
      const allRead = mockNotifications.map((n) => ({ ...n, read: true }));
      renderWithProviders(<TopBar notifications={allRead} />);

      // Badge should show 0 or be hidden
      const notificationButton = screen.getByLabelText(
        /0 unread notifications/i,
      );
      expect(notificationButton).toBeInTheDocument();
    });

    it("handles large unread count", () => {
      renderWithProviders(<TopBar unreadCount={150} />);
      expect(screen.getByText("99+")).toBeInTheDocument(); // MUI Badge max={99}
    });
  });
});
