/**
 * Custom hook for TopBar component logic.
 */

import type React from "react";
import { useCallback, useMemo, useState } from "react";

import type { TopBarNotification } from "../types";

interface UseTopBarProps {
  notifications?: TopBarNotification[];
  onNotificationClick?: (notification: TopBarNotification) => void;
  onMarkAllRead?: () => void;
  onUserMenuClick?: (action: string) => void;
  onLogout?: () => void;
}

interface UseTopBarReturn {
  unreadCount: number;
  notificationsAnchor: HTMLElement | null;
  userMenuAnchor: HTMLElement | null;
  handleNotificationsOpen: (event: React.MouseEvent<HTMLElement>) => void;
  handleNotificationsClose: () => void;
  handleUserMenuOpen: (event: React.MouseEvent<HTMLElement>) => void;
  handleUserMenuClose: () => void;
  handleNotificationClick: (notification: TopBarNotification) => void;
  handleMarkAllRead: () => void;
  handleUserMenuItemClick: (action: string) => void;
  handleLogout: () => void;
}

/**
 * Hook to manage TopBar state and interactions.
 *
 * @param props - TopBar configuration.
 * @returns TopBar state and handlers.
 */
export function useTopBar({
  notifications = [],
  onNotificationClick,
  onMarkAllRead,
  onUserMenuClick,
  onLogout,
}: UseTopBarProps): UseTopBarReturn {
  const [notificationsAnchor, setNotificationsAnchor] =
    useState<HTMLElement | null>(null);
  const [userMenuAnchor, setUserMenuAnchor] = useState<HTMLElement | null>(
    null,
  );

  // Calculate unread notification count
  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  /**
   * Open notifications popover.
   */
  const handleNotificationsOpen = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      setNotificationsAnchor(event.currentTarget);
    },
    [],
  );

  /**
   * Close notifications popover.
   */
  const handleNotificationsClose = useCallback(() => {
    setNotificationsAnchor(null);
  }, []);

  /**
   * Open user menu popover.
   */
  const handleUserMenuOpen = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      setUserMenuAnchor(event.currentTarget);
    },
    [],
  );

  /**
   * Close user menu popover.
   */
  const handleUserMenuClose = useCallback(() => {
    setUserMenuAnchor(null);
  }, []);

  /**
   * Handle notification click.
   */
  const handleNotificationClick = useCallback(
    (notification: TopBarNotification) => {
      onNotificationClick?.(notification);
      handleNotificationsClose();
    },
    [onNotificationClick, handleNotificationsClose],
  );

  /**
   * Mark all notifications as read.
   */
  const handleMarkAllRead = useCallback(() => {
    onMarkAllRead?.();
  }, [onMarkAllRead]);

  /**
   * Handle user menu item click.
   */
  const handleUserMenuItemClick = useCallback(
    (action: string) => {
      onUserMenuClick?.(action);
      handleUserMenuClose();
    },
    [onUserMenuClick, handleUserMenuClose],
  );

  /**
   * Handle logout action.
   */
  const handleLogout = useCallback(() => {
    onLogout?.();
    handleUserMenuClose();
  }, [onLogout, handleUserMenuClose]);

  return {
    unreadCount,
    notificationsAnchor,
    userMenuAnchor,
    handleNotificationsOpen,
    handleNotificationsClose,
    handleUserMenuOpen,
    handleUserMenuClose,
    handleNotificationClick,
    handleMarkAllRead,
    handleUserMenuItemClick,
    handleLogout,
  };
}
