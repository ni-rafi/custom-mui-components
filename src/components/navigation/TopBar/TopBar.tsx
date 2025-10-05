/**
 * TopBar navigation component.
 *
 * Features:
 * - Notification icon with badge
 * - Theme toggle button
 * - User profile avatar with menu
 * - Minimal, clean design
 * - Matches Sidebar aesthetics
 */

import NotificationsIcon from "@mui/icons-material/Notifications";
import {
  alpha,
  AppBar,
  Badge,
  Box,
  IconButton,
  Toolbar,
  useTheme,
} from "@mui/material";

import { ThemeModeToggle } from "@/components/theme/ThemeModeToggle";

import { useTopBar } from "./hooks";
import { TopBarNotifications } from "./TopBarNotifications";
import { TopBarUserMenu } from "./TopBarUserMenu";
import type { TopBarProps } from "./types";

/**
 * TopBar component - minimal header with notifications, theme toggle, and user menu.
 */
export function TopBar({
  user,
  notifications = [],
  unreadCount: providedUnreadCount,
  onNotificationClick,
  onMarkAllRead,
  onUserMenuClick,
  onLogout,
  className,
  testId = "top-bar",
}: TopBarProps) {
  const theme = useTheme();

  const {
    unreadCount: calculatedUnreadCount,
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
  } = useTopBar({
    notifications,
    onNotificationClick,
    onMarkAllRead,
    onUserMenuClick,
    onLogout,
  });

  const unreadCount = providedUnreadCount ?? calculatedUnreadCount;

  return (
    <AppBar
      position="fixed"
      className={className}
      data-testid={testId}
      sx={{
        zIndex: theme.zIndex.drawer + 1,
        backgroundColor:
          theme.palette.mode === "dark"
            ? alpha(theme.palette.background.paper, 0.8)
            : alpha(theme.palette.background.paper, 0.95),
        backdropFilter: "blur(8px)",
        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.12)}`,
        boxShadow: "none",
      }}
    >
      <Toolbar
        sx={{
          minHeight: { xs: 56, sm: 64 },
          px: { xs: 2, sm: 3 },
          justifyContent: "flex-end",
        }}
      >
        {/* Right side actions */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {/* Notifications */}
          <IconButton
            color="inherit"
            onClick={handleNotificationsOpen}
            aria-label={`${unreadCount} unread notifications`}
            sx={{
              color: "text.secondary",
              "&:hover": {
                backgroundColor: alpha(theme.palette.text.primary, 0.05),
              },
            }}
          >
            <Badge badgeContent={unreadCount} color="error" max={99}>
              <NotificationsIcon />
            </Badge>
          </IconButton>

          {/* Theme Toggle */}
          <ThemeModeToggle />

          {/* User Menu */}
          {user && (
            <TopBarUserMenu
              user={user}
              anchorEl={userMenuAnchor}
              onOpen={handleUserMenuOpen}
              onClose={handleUserMenuClose}
              onMenuClick={handleUserMenuItemClick}
              onLogout={handleLogout}
            />
          )}
        </Box>

        {/* Notifications Popover */}
        <TopBarNotifications
          notifications={notifications}
          unreadCount={unreadCount}
          anchorEl={notificationsAnchor}
          onClose={handleNotificationsClose}
          onNotificationClick={handleNotificationClick}
          onMarkAllRead={handleMarkAllRead}
        />
      </Toolbar>
    </AppBar>
  );
}
