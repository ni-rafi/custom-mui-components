/**
 * Custom hook for Avatar component logic.
 */

import type React from "react";
import { useMemo } from "react";

interface UseAvatarProps {
  src?: string;
  shortName?: string;
  initials?: string;
  name?: string;
  icon?: React.ReactNode;
}

interface UseAvatarReturn {
  displayInitials: string;
  displayAlt: string;
  hasImage: boolean;
  hasIcon: boolean;
  hasInitials: boolean;
}

/**
 * Generates initials from a name.
 *
 * @param name - Full name to generate initials from.
 * @returns Initials (max 2 characters).
 */
function generateInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Hook to manage avatar display logic.
 *
 * @param props - Avatar configuration.
 * @returns Computed avatar properties.
 */
export function useAvatar({
  src,
  shortName,
  initials,
  name,
  icon,
}: UseAvatarProps): UseAvatarReturn {
  // Determine display initials
  const displayInitials = useMemo(() => {
    if (shortName) return shortName.substring(0, 4).toUpperCase();
    if (initials) return initials.substring(0, 2).toUpperCase();
    if (name) return generateInitials(name);
    return "";
  }, [shortName, initials, name]);

  // Determine alt text
  const displayAlt = useMemo(() => {
    if (name) return name;
    if (initials) return initials;
    return "Avatar";
  }, [name, initials]);

  // Determine what to display
  const hasImage = useMemo(() => !!src, [src]);
  const hasIcon = useMemo(() => !!icon, [icon]);
  const hasInitials = useMemo(
    () => !hasImage && !hasIcon && !!displayInitials,
    [hasImage, hasIcon, displayInitials],
  );

  return {
    displayInitials,
    displayAlt,
    hasImage,
    hasIcon,
    hasInitials,
  };
}
