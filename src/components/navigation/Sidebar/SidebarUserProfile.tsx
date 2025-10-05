/**
 * User profile section for the sidebar.
 */

import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import {
  alpha,
  Avatar,
  Box,
  IconButton,
  Typography,
  useTheme,
} from "@mui/material";

import type { UserProfile } from "./types";

interface SidebarUserProfileProps {
  user: UserProfile;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

/**
 * Renders the user profile section at the top of the sidebar.
 */
export function SidebarUserProfile({
  user,
  collapsed,
  onToggleCollapse,
}: SidebarUserProfileProps) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        p: 2,
        pt: 3,
        display: "flex",
        flexDirection: "column",
        alignItems: collapsed ? "center" : "flex-start",
        gap: 1.5,
        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
        }}
      >
        <Avatar
          sx={{
            width: collapsed ? 40 : 48,
            height: collapsed ? 40 : 48,
            bgcolor: theme.palette.primary.main,
            fontSize: collapsed ? "1rem" : "1.25rem",
          }}
          src={user.avatarUrl}
        >
          {user.initials ?? user.name.charAt(0)}
        </Avatar>
        {!collapsed && (
          <IconButton
            onClick={onToggleCollapse}
            size="small"
            sx={{
              backgroundColor: alpha(theme.palette.text.primary, 0.05),
              "&:hover": {
                backgroundColor: alpha(theme.palette.text.primary, 0.1),
              },
            }}
          >
            <ChevronLeftIcon fontSize="small" />
          </IconButton>
        )}
      </Box>
      {!collapsed && (
        <Box>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 600,
              color: "text.primary",
              fontSize: "0.9375rem",
            }}
          >
            {user.name}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              fontSize: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {user.role}
          </Typography>
        </Box>
      )}
      {collapsed && (
        <IconButton
          onClick={onToggleCollapse}
          size="small"
          sx={{
            backgroundColor: alpha(theme.palette.text.primary, 0.05),
            "&:hover": {
              backgroundColor: alpha(theme.palette.text.primary, 0.1),
            },
          }}
        >
          <ChevronRightIcon fontSize="small" />
        </IconButton>
      )}
    </Box>
  );
}
