/**
 * Custom hook for EmptyState component logic.
 */

import { useMemo } from "react";

import type { EmptyStateSize } from "./types";

/**
 * Hook parameters.
 */
interface UseEmptyStateParams {
  size: EmptyStateSize;
  hasIllustration: boolean;
  hasIcon: boolean;
  showDefaultIcon: boolean;
}

/**
 * Hook return value.
 */
interface UseEmptyStateReturn {
  /**
   * Icon size in pixels based on size variant.
   */
  iconSize: number;

  /**
   * Whether to render an icon/illustration.
   */
  shouldShowVisual: boolean;

  /**
   * Spacing value for the container.
   */
  spacing: number;

  /**
   * Title typography variant.
   */
  titleVariant: "h4" | "h5" | "h6";

  /**
   * Description typography variant.
   */
  descriptionVariant: "body1" | "body2";
}

/**
 * Size-based configuration mapping.
 */
const SIZE_CONFIG = {
  small: {
    iconSize: 48,
    spacing: 2,
    titleVariant: "h6" as const,
    descriptionVariant: "body2" as const,
  },
  medium: {
    iconSize: 80,
    spacing: 3,
    titleVariant: "h5" as const,
    descriptionVariant: "body1" as const,
  },
  large: {
    iconSize: 120,
    spacing: 4,
    titleVariant: "h4" as const,
    descriptionVariant: "body1" as const,
  },
};

/**
 * Encapsulates business logic for the EmptyState component.
 *
 * Features:
 * - Size-based configuration
 * - Visual rendering logic
 * - Typography selection
 *
 * @param params - Hook configuration parameters.
 * @returns Computed values for rendering the empty state.
 */
export function useEmptyState({
  size,
  hasIllustration,
  hasIcon,
  showDefaultIcon,
}: UseEmptyStateParams): UseEmptyStateReturn {
  const config = useMemo(() => SIZE_CONFIG[size], [size]);

  const shouldShowVisual = useMemo(
    () => hasIllustration || hasIcon || showDefaultIcon,
    [hasIllustration, hasIcon, showDefaultIcon],
  );

  return {
    iconSize: config.iconSize,
    shouldShowVisual,
    spacing: config.spacing,
    titleVariant: config.titleVariant,
    descriptionVariant: config.descriptionVariant,
  };
}
