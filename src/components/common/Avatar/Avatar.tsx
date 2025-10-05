/**
 * Avatar component for user profile images, initials, or icons.
 */

import PersonIcon from "@mui/icons-material/Person";
import { Avatar as MuiAvatar, Badge, styled } from "@mui/material";

import type { AvatarProps, AvatarSize, AvatarStatus } from "./types";
import { useAvatar } from "./useAvatar";

// Styled avatar with custom sizing
const StyledAvatar = styled(MuiAvatar, {
  shouldForwardProp: (prop) =>
    !["avatarSize", "clickable", "avatarColor", "hasLongText"].includes(
      prop as string,
    ),
})<{
  avatarSize: AvatarSize;
  clickable?: boolean;
  avatarColor?: string;
  hasLongText?: boolean;
}>(({ theme, avatarSize, clickable, avatarColor, hasLongText }) => {
  const sizeMap = {
    small: {
      width: 32,
      height: 32,
      fontSize: "0.875rem",
      longTextFontSize: "0.625rem",
    },
    medium: {
      width: 40,
      height: 40,
      fontSize: "1rem",
      longTextFontSize: "0.75rem",
    },
    large: {
      width: 56,
      height: 56,
      fontSize: "1.25rem",
      longTextFontSize: "0.875rem",
    },
    xlarge: {
      width: 80,
      height: 80,
      fontSize: "1.75rem",
      longTextFontSize: "1.125rem",
    },
  };

  const sizes = sizeMap[avatarSize];

  return {
    width: sizes.width,
    height: sizes.height,
    fontSize: hasLongText ? sizes.longTextFontSize : sizes.fontSize,
    fontWeight: 600,
    backgroundColor: avatarColor ?? theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    cursor: clickable ? "pointer" : "default",
    transition: theme.transitions.create(["transform", "box-shadow"], {
      duration: theme.transitions.duration.short,
    }),
    ...(clickable && {
      "&:hover": {
        transform: "scale(1.05)",
        boxShadow: theme.shadows[4],
      },
    }),
  };
});

// Status badge
const StatusBadge = styled(Badge, {
  shouldForwardProp: (prop) =>
    !["status", "avatarSize"].includes(prop as string),
})<{ status: AvatarStatus; avatarSize: AvatarSize }>(({
  theme,
  status,
  avatarSize,
}) => {
  const statusColors = {
    online: theme.palette.success.main,
    offline: theme.palette.grey[400],
    away: theme.palette.warning.main,
    busy: theme.palette.error.main,
  };

  const sizeMap = {
    small: 8,
    medium: 10,
    large: 12,
    xlarge: 16,
  };

  return {
    "& .MuiBadge-badge": {
      backgroundColor: statusColors[status],
      color: statusColors[status],
      boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
      width: sizeMap[avatarSize],
      height: sizeMap[avatarSize],
      borderRadius: "50%",
      "&::after": {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        borderRadius: "50%",
        animation:
          status === "online" ? "ripple 1.2s infinite ease-in-out" : "none",
        border: "1px solid currentColor",
        content: '""',
      },
    },
    "@keyframes ripple": {
      "0%": {
        transform: "scale(.8)",
        opacity: 1,
      },
      "100%": {
        transform: "scale(2.4)",
        opacity: 0,
      },
    },
  };
});

/**
 * Avatar component for displaying user profile images, initials, or icons.
 *
 * @param props - Avatar configuration.
 * @returns Rendered avatar component.
 */
export function Avatar({
  src,
  alt,
  shortName,
  initials,
  name,
  icon,
  size = "medium",
  variant = "circular",
  status,
  color,
  onClick,
  className,
  testId = "avatar",
}: AvatarProps) {
  const { displayInitials, displayAlt, hasImage, hasIcon, hasInitials } =
    useAvatar({
      src,
      shortName,
      initials,
      name,
      icon,
    });

  // Determine if we need smaller font for longer text (3-4 characters)
  const hasLongText = displayInitials.length > 2;

  const avatarContent = (
    <StyledAvatar
      src={hasImage ? src : undefined}
      alt={alt ?? displayAlt}
      avatarSize={size}
      variant={variant}
      clickable={!!onClick}
      avatarColor={color}
      hasLongText={hasLongText}
      onClick={onClick}
      className={className}
      data-testid={testId}
    >
      {hasIcon ? icon : hasInitials ? displayInitials : <PersonIcon />}
    </StyledAvatar>
  );

  // Wrap with status badge if status is provided
  if (status) {
    return (
      <StatusBadge
        overlap="circular"
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        variant="dot"
        status={status}
        avatarSize={size}
      >
        {avatarContent}
      </StatusBadge>
    );
  }

  return avatarContent;
}
