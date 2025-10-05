/**
 * Tests for useTopBar hook.
 */

import { renderHook } from "@testing-library/react";
import type React from "react";
import { act } from "react";
import { describe, expect, it, vi } from "vitest";

import { useTopBar } from "@/components/navigation/TopBar/hooks";
import type { TopBarNotification } from "@/components/navigation/TopBar/types";

const mockNotifications: TopBarNotification[] = [
  {
    id: "1",
    title: "New Message",
    message: "You have a new message",
    timestamp: new Date("2024-01-01T10:00:00"),
    read: false,
  },
  {
    id: "2",
    title: "System Update",
    message: "System will be updated",
    timestamp: new Date("2024-01-01T09:00:00"),
    read: true,
  },
  {
    id: "3",
    title: "Task Assigned",
    message: "New task assigned to you",
    timestamp: new Date("2024-01-01T08:00:00"),
    read: false,
  },
];

describe("useTopBar", () => {
  describe("Initialization", () => {
    it("initializes with closed popovers", () => {
      const { result } = renderHook(() => useTopBar({}));

      expect(result.current.notificationsAnchor).toBeNull();
      expect(result.current.userMenuAnchor).toBeNull();
    });

    it("calculates unread count correctly", () => {
      const { result } = renderHook(() =>
        useTopBar({
          notifications: mockNotifications,
        }),
      );

      expect(result.current.unreadCount).toBe(2);
    });

    it("returns zero unread count for empty notifications", () => {
      const { result } = renderHook(() =>
        useTopBar({
          notifications: [],
        }),
      );

      expect(result.current.unreadCount).toBe(0);
    });

    it("returns zero unread count when notifications undefined", () => {
      const { result } = renderHook(() => useTopBar({}));

      expect(result.current.unreadCount).toBe(0);
    });
  });

  describe("Notifications Popover", () => {
    it("opens notifications popover", () => {
      const { result } = renderHook(() => useTopBar({}));

      const element = document.createElement("button");
      const mockEvent = {
        currentTarget: element,
      } as unknown as React.MouseEvent<HTMLElement>;

      act(() => {
        result.current.handleNotificationsOpen(mockEvent);
      });

      expect(result.current.notificationsAnchor).toBe(element);
    });

    it("closes notifications popover", () => {
      const { result } = renderHook(() => useTopBar({}));

      const element = document.createElement("button");
      const mockEvent = {
        currentTarget: element,
      } as unknown as React.MouseEvent<HTMLElement>;

      act(() => {
        result.current.handleNotificationsOpen(mockEvent);
      });

      expect(result.current.notificationsAnchor).not.toBeNull();

      act(() => {
        result.current.handleNotificationsClose();
      });

      expect(result.current.notificationsAnchor).toBeNull();
    });
  });

  describe("User Menu Popover", () => {
    it("opens user menu popover", () => {
      const { result } = renderHook(() => useTopBar({}));

      const element = document.createElement("button");
      const mockEvent = {
        currentTarget: element,
      } as unknown as React.MouseEvent<HTMLElement>;

      act(() => {
        result.current.handleUserMenuOpen(mockEvent);
      });

      expect(result.current.userMenuAnchor).toBe(element);
    });

    it("closes user menu popover", () => {
      const { result } = renderHook(() => useTopBar({}));

      const element = document.createElement("button");
      const mockEvent = {
        currentTarget: element,
      } as unknown as React.MouseEvent<HTMLElement>;

      act(() => {
        result.current.handleUserMenuOpen(mockEvent);
      });

      expect(result.current.userMenuAnchor).not.toBeNull();

      act(() => {
        result.current.handleUserMenuClose();
      });

      expect(result.current.userMenuAnchor).toBeNull();
    });
  });

  describe("Notification Actions", () => {
    it("calls onNotificationClick and closes popover", () => {
      const onNotificationClick = vi.fn();
      const { result } = renderHook(() =>
        useTopBar({
          notifications: mockNotifications,
          onNotificationClick,
        }),
      );

      const element = document.createElement("button");
      const mockEvent = {
        currentTarget: element,
      } as unknown as React.MouseEvent<HTMLElement>;

      act(() => {
        result.current.handleNotificationsOpen(mockEvent);
      });

      expect(result.current.notificationsAnchor).not.toBeNull();

      act(() => {
        result.current.handleNotificationClick(mockNotifications[0]);
      });

      expect(onNotificationClick).toHaveBeenCalledWith(mockNotifications[0]);
      expect(result.current.notificationsAnchor).toBeNull();
    });

    it("calls onMarkAllRead", () => {
      const onMarkAllRead = vi.fn();
      const { result } = renderHook(() =>
        useTopBar({
          notifications: mockNotifications,
          onMarkAllRead,
        }),
      );

      act(() => {
        result.current.handleMarkAllRead();
      });

      expect(onMarkAllRead).toHaveBeenCalled();
    });
  });

  describe("User Menu Actions", () => {
    it("calls onUserMenuClick and closes menu", () => {
      const onUserMenuClick = vi.fn();
      const { result } = renderHook(() =>
        useTopBar({
          onUserMenuClick,
        }),
      );

      const element = document.createElement("button");
      const mockEvent = {
        currentTarget: element,
      } as unknown as React.MouseEvent<HTMLElement>;

      act(() => {
        result.current.handleUserMenuOpen(mockEvent);
      });

      expect(result.current.userMenuAnchor).not.toBeNull();

      act(() => {
        result.current.handleUserMenuItemClick("profile");
      });

      expect(onUserMenuClick).toHaveBeenCalledWith("profile");
      expect(result.current.userMenuAnchor).toBeNull();
    });

    it("calls onLogout and closes menu", () => {
      const onLogout = vi.fn();
      const { result } = renderHook(() =>
        useTopBar({
          onLogout,
        }),
      );

      const element = document.createElement("button");
      const mockEvent = {
        currentTarget: element,
      } as unknown as React.MouseEvent<HTMLElement>;

      act(() => {
        result.current.handleUserMenuOpen(mockEvent);
      });

      expect(result.current.userMenuAnchor).not.toBeNull();

      act(() => {
        result.current.handleLogout();
      });

      expect(onLogout).toHaveBeenCalled();
      expect(result.current.userMenuAnchor).toBeNull();
    });
  });

  describe("Unread Count Calculation", () => {
    it("updates unread count when notifications change", () => {
      const { result, rerender } = renderHook(
        ({ notifications }) => useTopBar({ notifications }),
        {
          initialProps: { notifications: mockNotifications },
        },
      );

      expect(result.current.unreadCount).toBe(2);

      const allReadNotifications = mockNotifications.map((n) => ({
        ...n,
        read: true,
      }));
      rerender({ notifications: allReadNotifications });

      expect(result.current.unreadCount).toBe(0);
    });

    it("handles all unread notifications", () => {
      const allUnread = mockNotifications.map((n) => ({ ...n, read: false }));
      const { result } = renderHook(() =>
        useTopBar({
          notifications: allUnread,
        }),
      );

      expect(result.current.unreadCount).toBe(3);
    });

    it("handles all read notifications", () => {
      const allRead = mockNotifications.map((n) => ({ ...n, read: true }));
      const { result } = renderHook(() =>
        useTopBar({
          notifications: allRead,
        }),
      );

      expect(result.current.unreadCount).toBe(0);
    });
  });
});
