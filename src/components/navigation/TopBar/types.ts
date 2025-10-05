/**
 * Type definitions for TopBar components.
 */

/**
 * User information displayed in the TopBar.
 */
export interface TopBarUser {
  /** User's full name */
  name: string;
  /** User's email address */
  email: string;
  /** User's role or title */
  role?: string;
  /** URL to user's avatar image */
  avatarUrl?: string;
  /** User's initials (fallback for avatar) */
  initials?: string;
}

/**
 * Notification item in the TopBar.
 */
export interface TopBarNotification {
  /** Unique identifier */
  id: string;
  /** Notification title */
  title: string;
  /** Notification message */
  message: string;
  /** Timestamp of the notification */
  timestamp: Date;
  /** Whether the notification has been read */
  read: boolean;
  /** Action to perform when clicked */
  onClick?: () => void;
  /** Link to navigate to */
  link?: string;
}

/**
 * Props for the TopBar component.
 */
export interface TopBarProps {
  /** Current user information */
  user?: TopBarUser;
  /** Notifications list */
  notifications?: TopBarNotification[];
  /** Unread notification count */
  unreadCount?: number;
  /** Notification click handler */
  onNotificationClick?: (notification: TopBarNotification) => void;
  /** Mark all notifications as read */
  onMarkAllRead?: () => void;
  /** User menu item click handler */
  onUserMenuClick?: (action: string) => void;
  /** Logout handler */
  onLogout?: () => void;
  /** Additional CSS class name */
  className?: string;
  /** Test ID for testing */
  testId?: string;
}

/**
 * Props for TopBarNotifications component.
 */
export interface TopBarNotificationsProps {
  /** Notifications list */
  notifications: TopBarNotification[];
  /** Unread notification count */
  unreadCount?: number;
  /** Notification click handler */
  onNotificationClick?: (notification: TopBarNotification) => void;
  /** Mark all as read handler */
  onMarkAllRead?: () => void;
}

/**
 * Props for TopBarUserMenu component.
 */
export interface TopBarUserMenuProps {
  /** User information */
  user: TopBarUser;
  /** Menu item click handler */
  onMenuClick?: (action: string) => void;
  /** Logout handler */
  onLogout?: () => void;
}
