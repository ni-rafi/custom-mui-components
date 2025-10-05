/**
 * TopBar user menu component.
 */

import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import SettingsIcon from "@mui/icons-material/Settings";
import {
  alpha,
  Avatar,
  Box,
  Divider,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Typography,
  useTheme,
} from "@mui/material";
import React from "react";

import type { TopBarUser } from "./types";

interface TopBarUserMenuProps {
  user: TopBarUser;
  anchorEl: HTMLElement | null;
  onOpen: (event: React.MouseEvent<HTMLElement>) => void;
  onClose: () => void;
  onMenuClick?: (action: string) => void;
  onLogout?: () => void;
}

/**
 * User menu for the TopBar.
 */
export function TopBarUserMenu({
  user,
  anchorEl,
  onOpen,
  onClose,
  onMenuClick,
  onLogout,
}: TopBarUserMenuProps) {
  const theme = useTheme();
  const open = Boolean(anchorEl);

  const handleMenuItemClick = (action: string) => {
    onMenuClick?.(action);
  };

  const handleLogout = () => {
    onLogout?.();
  };

  return (
    <>
      {/* Avatar Button */}
      <IconButton
        onClick={onOpen}
        size="small"
        aria-label="user menu"
        aria-controls={open ? "user-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        sx={{
          ml: 1,
          "&:hover": {
            backgroundColor: alpha(theme.palette.text.primary, 0.05),
          },
        }}
      >
        <Avatar
          src={user.avatarUrl}
          alt={user.name}
          sx={{
            width: 36,
            height: 36,
            bgcolor: theme.palette.primary.main,
            fontSize: "0.875rem",
          }}
        >
          {user.initials ?? user.name.charAt(0)}
        </Avatar>
      </IconButton>

      {/* User Menu */}
      <Menu
        id="user-menu"
        anchorEl={anchorEl}
        open={open}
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
              width: 240,
              mt: 1,
              borderRadius: 2,
              boxShadow: theme.shadows[8],
            },
          },
        }}
      >
        {/* User Info Header */}
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            {user.name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {user.email}
          </Typography>
          {user.role && (
            <Typography
              variant="caption"
              sx={{
                display: "block",
                mt: 0.5,
                px: 1,
                py: 0.25,
                borderRadius: 1,
                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                color: "primary.main",
                width: "fit-content",
              }}
            >
              {user.role}
            </Typography>
          )}
        </Box>

        <Divider />

        {/* Menu Items */}
        <MenuItem
          onClick={() => handleMenuItemClick("profile")}
          sx={{ py: 1.5 }}
        >
          <ListItemIcon>
            <AccountCircleIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Profile</ListItemText>
        </MenuItem>

        <MenuItem
          onClick={() => handleMenuItemClick("settings")}
          sx={{ py: 1.5 }}
        >
          <ListItemIcon>
            <SettingsIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Settings</ListItemText>
        </MenuItem>

        <Divider />

        <MenuItem onClick={handleLogout} sx={{ py: 1.5, color: "error.main" }}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Logout</ListItemText>
        </MenuItem>
      </Menu>
    </>
  );
}
