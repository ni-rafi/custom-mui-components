/**
 * Type definitions for Avatar component.
 */

import type React from "react";

/**
 * Avatar size presets.
 */
export type AvatarSize = "small" | "medium" | "large" | "xlarge";

/**
 * Avatar variant styles.
 */
export type AvatarVariant = "circular" | "rounded" | "square";

/**
 * Avatar status indicator colors.
 */
export type AvatarStatus = "online" | "offline" | "away" | "busy";

/**
 * Props for the Avatar component.
 */
export interface AvatarProps {
  /**
   * Avatar image source URL.
   */
  src?: string;

  /**
   * Alt text for the avatar image.
   */
  alt?: string;

  /**
   * Short name to display (takes priority over initials/name).
   * If provided, this will be used directly for display (2-4 characters).
   */
  shortName?: string;

  /**
   * Initials to display when no image is provided.
   * Auto-generated from name if not provided.
   */
  initials?: string;

  /**
   * Full name for generating initials and alt text.
   */
  name?: string;

  /**
   * Icon to display instead of image/initials.
   */
  icon?: React.ReactNode;

  /**
   * Avatar size.
   * @default 'medium'
   */
  size?: AvatarSize;

  /**
   * Avatar shape variant.
   * @default 'circular'
   */
  variant?: AvatarVariant;

  /**
   * Status indicator.
   */
  status?: AvatarStatus;

  /**
   * Background color for initials/icon avatars.
   */
  color?: string;

  /**
   * Click handler.
   */
  onClick?: () => void;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}

/**
 * Props for the AvatarGroup component.
 */
export interface AvatarGroupProps {
  /**
   * Array of avatar configurations.
   */
  avatars: Omit<AvatarProps, "size" | "variant">[];

  /**
   * Maximum number of avatars to display before showing overflow.
   * @default 3
   */
  max?: number;

  /**
   * Size for all avatars in the group.
   * @default 'medium'
   */
  size?: AvatarSize;

  /**
   * Variant for all avatars in the group.
   * @default 'circular'
   */
  variant?: AvatarVariant;

  /**
   * Spacing between avatars (negative for overlap).
   * @default -8
   */
  spacing?: number;

  /**
   * Click handler for overflow indicator.
   */
  onOverflowClick?: () => void;

  /**
   * Show tooltip on hover with member list.
   * @default false
   */
  showTooltip?: boolean;

  /**
   * Custom tooltip title (overrides default member list).
   */
  tooltipTitle?: string;

  /**
   * Custom className for additional styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
