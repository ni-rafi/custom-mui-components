/**
 * TopBar notifications popover component.
 */

import CheckIcon from "@mui/icons-material/Check";
import {
  alpha,
  Box,
  Button,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  Popover,
  Typography,
  useTheme,
} from "@mui/material";
import { formatDistanceToNow } from "date-fns";

import type { TopBarNotification } from "./types";

interface TopBarNotificationsProps {
  notifications: TopBarNotification[];
  unreadCount?: number;
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onNotificationClick?: (notification: TopBarNotification) => void;
  onMarkAllRead?: () => void;
}

/**
 * Notifications popover for the TopBar.
 */
export function TopBarNotifications({
  notifications,
  unreadCount = 0,
  anchorEl,
  onClose,
  onNotificationClick,
  onMarkAllRead,
}: TopBarNotificationsProps) {
  const theme = useTheme();
  const open = Boolean(anchorEl);

  const handleNotificationClick = (notification: TopBarNotification) => {
    onNotificationClick?.(notification);
  };

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      slotProps={{
        paper: {
          sx: {
            width: 360,
            maxHeight: 480,
            mt: 1,
            borderRadius: 2,
            boxShadow: theme.shadows[8],
          },
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Notifications
          {unreadCount > 0 && (
            <Typography
              component="span"
              sx={{
                ml: 1,
                px: 1,
                py: 0.25,
                borderRadius: 1,
                backgroundColor: alpha(theme.palette.error.main, 0.1),
                color: "error.main",
                fontSize: "0.75rem",
                fontWeight: 600,
              }}
            >
              {unreadCount}
            </Typography>
          )}
        </Typography>
        {unreadCount > 0 && (
          <Button
            size="small"
            startIcon={<CheckIcon />}
            onClick={onMarkAllRead}
            sx={{ textTransform: "none" }}
          >
            Mark all read
          </Button>
        )}
      </Box>

      <Divider />

      {/* Notifications List */}
      {notifications.length === 0 ? (
        <Box sx={{ p: 4, textAlign: "center" }}>
          <Typography variant="body2" color="text.secondary">
            No notifications
          </Typography>
        </Box>
      ) : (
        <List sx={{ p: 0, maxHeight: 380, overflowY: "auto" }}>
          {notifications.map((notification) => (
            <ListItemButton
              key={notification.id}
              onClick={() => handleNotificationClick(notification)}
              sx={{
                py: 1.5,
                px: 2,
                borderLeft: notification.read
                  ? "none"
                  : `3px solid ${theme.palette.primary.main}`,
                backgroundColor: notification.read
                  ? "transparent"
                  : alpha(theme.palette.primary.main, 0.05),
                "&:hover": {
                  backgroundColor: alpha(theme.palette.text.primary, 0.05),
                },
              }}
            >
              <ListItemText
                primary={notification.title}
                primaryTypographyProps={{
                  variant: "body2",
                  component: "span",
                  sx: {
                    fontWeight: notification.read ? 400 : 600,
                    color: notification.read
                      ? "text.secondary"
                      : "text.primary",
                  },
                }}
                secondary={
                  <Box component="span" sx={{ display: "block" }}>
                    <Typography
                      component="span"
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.5, display: "block" }}
                    >
                      {notification.message}
                    </Typography>
                    <Typography
                      component="span"
                      variant="caption"
                      color="text.disabled"
                      sx={{ mt: 0.5, display: "block" }}
                    >
                      {formatDistanceToNow(notification.timestamp, {
                        addSuffix: true,
                      })}
                    </Typography>
                  </Box>
                }
                secondaryTypographyProps={{ component: "span" }}
              />
            </ListItemButton>
          ))}
        </List>
      )}
    </Popover>
  );
}
