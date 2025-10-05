/**
 * Tests for useNotificationToast hook.
 */

import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { Notification } from "@/components/feedback/NotificationToast/types";
import { useNotificationToast } from "@/components/feedback/NotificationToast/useNotificationToast";

describe("useNotificationToast", () => {
  const mockDismiss = vi.fn();

  const createNotification = (
    overrides?: Partial<Notification>,
  ): Notification => ({
    id: "1",
    message: "Test",
    ...overrides,
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe("Visible notifications", () => {
    it("returns all notifications when under maxVisible", () => {
      const notifications = [
        createNotification({ id: "1" }),
        createNotification({ id: "2" }),
      ];

      const { result } = renderHook(() =>
        useNotificationToast({
          notifications,
          position: "top-right",
          maxVisible: 5,
          onDismiss: mockDismiss,
        }),
      );

      expect(result.current.visibleNotifications).toHaveLength(2);
    });

    it("limits notifications to maxVisible", () => {
      const notifications = [
        createNotification({ id: "1" }),
        createNotification({ id: "2" }),
        createNotification({ id: "3" }),
        createNotification({ id: "4" }),
      ];

      const { result } = renderHook(() =>
        useNotificationToast({
          notifications,
          position: "top-right",
          maxVisible: 2,
          onDismiss: mockDismiss,
        }),
      );

      expect(result.current.visibleNotifications).toHaveLength(2);
      expect(result.current.visibleNotifications[0].id).toBe("1");
      expect(result.current.visibleNotifications[1].id).toBe("2");
    });
  });

  describe("Position styles", () => {
    it("returns correct styles for top-right", () => {
      const { result } = renderHook(() =>
        useNotificationToast({
          notifications: [],
          position: "top-right",
          maxVisible: 3,
          onDismiss: mockDismiss,
        }),
      );

      expect(result.current.positionStyles).toEqual({ top: 16, right: 16 });
    });

    it("returns correct styles for bottom-center", () => {
      const { result } = renderHook(() =>
        useNotificationToast({
          notifications: [],
          position: "bottom-center",
          maxVisible: 3,
          onDismiss: mockDismiss,
        }),
      );

      expect(result.current.positionStyles).toEqual({
        bottom: 16,
        left: "50%",
        transform: "translateX(-50%)",
      });
    });

    it("returns correct styles for top-left", () => {
      const { result } = renderHook(() =>
        useNotificationToast({
          notifications: [],
          position: "top-left",
          maxVisible: 3,
          onDismiss: mockDismiss,
        }),
      );

      expect(result.current.positionStyles).toEqual({ top: 16, left: 16 });
    });
  });

  describe("Dismiss handler", () => {
    it("calls onDismiss with notification id", () => {
      const notifications = [createNotification({ id: "test-1" })];

      const { result } = renderHook(() =>
        useNotificationToast({
          notifications,
          position: "top-right",
          maxVisible: 3,
          onDismiss: mockDismiss,
        }),
      );

      result.current.handleDismiss("test-1");
      expect(mockDismiss).toHaveBeenCalledWith("test-1");
    });

    it("calls notification onDismiss callback if provided", () => {
      const onDismissCallback = vi.fn();
      const notifications = [
        createNotification({ id: "test-1", onDismiss: onDismissCallback }),
      ];

      const { result } = renderHook(() =>
        useNotificationToast({
          notifications,
          position: "top-right",
          maxVisible: 3,
          onDismiss: mockDismiss,
        }),
      );

      result.current.handleDismiss("test-1");
      expect(onDismissCallback).toHaveBeenCalled();
      expect(mockDismiss).toHaveBeenCalledWith("test-1");
    });
  });

  describe("Auto-dismiss timers", () => {
    it("sets up timer for notifications with duration", async () => {
      const notifications = [
        createNotification({ id: "auto-1", duration: 100 }),
      ];

      renderHook(() =>
        useNotificationToast({
          notifications,
          position: "top-right",
          maxVisible: 3,
          onDismiss: mockDismiss,
        }),
      );

      expect(mockDismiss).not.toHaveBeenCalled();

      await waitFor(
        () => {
          expect(mockDismiss).toHaveBeenCalledWith("auto-1");
        },
        { timeout: 200 },
      );
    });

    it("does not set timer when duration is 0", () => {
      vi.useFakeTimers();

      const notifications = [
        createNotification({ id: "manual-1", duration: 0 }),
      ];

      renderHook(() =>
        useNotificationToast({
          notifications,
          position: "top-right",
          maxVisible: 3,
          onDismiss: mockDismiss,
        }),
      );

      vi.advanceTimersByTime(10000);
      expect(mockDismiss).not.toHaveBeenCalled();

      vi.useRealTimers();
    });

    it("clears timers on unmount", () => {
      vi.useFakeTimers();

      const notifications = [
        createNotification({ id: "unmount-1", duration: 5000 }),
      ];

      const { unmount } = renderHook(() =>
        useNotificationToast({
          notifications,
          position: "top-right",
          maxVisible: 3,
          onDismiss: mockDismiss,
        }),
      );

      unmount();
      vi.advanceTimersByTime(5000);

      expect(mockDismiss).not.toHaveBeenCalled();

      vi.useRealTimers();
    });

    it("clears timer when notification is manually dismissed", () => {
      vi.useFakeTimers();

      const notifications = [
        createNotification({ id: "clear-1", duration: 5000 }),
      ];

      const { result } = renderHook(() =>
        useNotificationToast({
          notifications,
          position: "top-right",
          maxVisible: 3,
          onDismiss: mockDismiss,
        }),
      );

      // Manually dismiss before auto-dismiss
      result.current.handleDismiss("clear-1");

      vi.advanceTimersByTime(5000);

      // Should only be called once (from manual dismiss)
      expect(mockDismiss).toHaveBeenCalledTimes(1);

      vi.useRealTimers();
    });
  });

  describe("Dynamic notification updates", () => {
    it("handles notification additions", () => {
      const initialNotifications = [createNotification({ id: "1" })];

      const { result, rerender } = renderHook(
        ({ notifications }) =>
          useNotificationToast({
            notifications,
            position: "top-right",
            maxVisible: 3,
            onDismiss: mockDismiss,
          }),
        { initialProps: { notifications: initialNotifications } },
      );

      expect(result.current.visibleNotifications).toHaveLength(1);

      const updatedNotifications = [
        ...initialNotifications,
        createNotification({ id: "2" }),
      ];

      rerender({ notifications: updatedNotifications });

      expect(result.current.visibleNotifications).toHaveLength(2);
    });

    it("handles notification removals", () => {
      const initialNotifications = [
        createNotification({ id: "1" }),
        createNotification({ id: "2" }),
      ];

      const { result, rerender } = renderHook(
        ({ notifications }) =>
          useNotificationToast({
            notifications,
            position: "top-right",
            maxVisible: 3,
            onDismiss: mockDismiss,
          }),
        { initialProps: { notifications: initialNotifications } },
      );

      expect(result.current.visibleNotifications).toHaveLength(2);

      const updatedNotifications = [createNotification({ id: "1" })];

      rerender({ notifications: updatedNotifications });

      expect(result.current.visibleNotifications).toHaveLength(1);
      expect(result.current.visibleNotifications[0].id).toBe("1");
    });
  });
});
