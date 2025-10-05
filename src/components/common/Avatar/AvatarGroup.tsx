/**
 * AvatarGroup component for displaying multiple avatars in a stack.
 */

import { Box, styled } from "@mui/material";
import { useMemo } from "react";

import { Tooltip } from "../Tooltip";
import { Avatar } from "./Avatar";
import type { AvatarGroupProps } from "./types";

// Container for avatar group
const GroupContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
});

// Wrapper for individual avatars with overlap
const AvatarWrapper = styled(Box, {
  shouldForwardProp: (prop) => prop !== "spacing",
})<{ spacing: number }>(({ spacing }) => ({
  marginLeft: spacing,
  "&:first-of-type": {
    marginLeft: 0,
  },
}));

// Overflow avatar showing count
const OverflowAvatar = styled(Avatar)(({ theme }) => ({
  backgroundColor: theme.palette.grey[400],
  color: theme.palette.text.primary,
  fontWeight: 600,
}));

/**
 * AvatarGroup component for displaying multiple avatars with overflow handling.
 *
 * @param props - AvatarGroup configuration.
 * @returns Rendered avatar group component.
 */
export function AvatarGroup({
  avatars,
  max = 3,
  size = "medium",
  variant = "circular",
  spacing = -8,
  onOverflowClick,
  showTooltip = false,
  tooltipTitle,
  className,
  testId = "avatar-group",
}: AvatarGroupProps) {
  const visibleAvatars = avatars.slice(0, max);
  const overflowCount = Math.max(0, avatars.length - max);

  // Generate tooltip content
  const tooltipContent = useMemo(() => {
    if (tooltipTitle) return tooltipTitle;

    // Build member list
    const memberNames = avatars
      .map(
        (avatar) =>
          avatar.name ?? avatar.initials ?? avatar.shortName ?? "Unknown",
      )
      .filter(Boolean);

    if (memberNames.length === 0) return "Members";

    return (
      <Box sx={{ maxWidth: 250 }}>
        <Box sx={{ fontWeight: 600, mb: 0.5 }}>Members ({avatars.length})</Box>
        {memberNames.map((name, idx) => (
          <Box key={idx} sx={{ fontSize: "0.875rem", py: 0.25 }}>
            {name}
          </Box>
        ))}
      </Box>
    );
  }, [avatars, tooltipTitle]);

  const avatarGroupContent = (
    <GroupContainer className={className} data-testid={testId}>
      {visibleAvatars.map((avatar, index) => (
        <AvatarWrapper key={index} spacing={index === 0 ? 0 : spacing}>
          <Avatar
            {...avatar}
            size={size}
            variant={variant}
            testId={`${testId}-avatar-${index}`}
          />
        </AvatarWrapper>
      ))}
      {overflowCount > 0 && (
        <AvatarWrapper spacing={spacing}>
          <OverflowAvatar
            initials={`+${overflowCount}`}
            size={size}
            variant={variant}
            onClick={onOverflowClick}
            testId={`${testId}-overflow`}
          />
        </AvatarWrapper>
      )}
    </GroupContainer>
  );

  // Wrap with tooltip if enabled
  if (showTooltip) {
    return (
      <Tooltip title={tooltipContent} placement="top" maxWidth={300}>
        {avatarGroupContent}
      </Tooltip>
    );
  }

  return avatarGroupContent;
}
