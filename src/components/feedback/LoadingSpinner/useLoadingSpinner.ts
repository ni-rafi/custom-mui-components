/**
 * Custom hook for LoadingSpinner component logic.
 */

import { useTheme } from "@mui/material/styles";
import { useMemo } from "react";

import type { SpinnerSize, SpinnerVariant } from "./types";

/**
 * Hook parameters.
 */
interface UseLoadingSpinnerParams {
  variant: SpinnerVariant;
  size: SpinnerSize;
  color?: string;
  visible: boolean;
}

/**
 * Hook return value containing computed styles and properties.
 */
interface UseLoadingSpinnerReturn {
  /**
   * Computed color value from theme or custom prop.
   */
  spinnerColor: string;

  /**
   * Size in pixels based on size preset.
   */
  spinnerSize: number;

  /**
   * Animation duration in seconds based on variant.
   */
  animationDuration: number;

  /**
   * Whether the spinner should be rendered.
   */
  shouldRender: boolean;
}

/**
 * Size mapping in pixels.
 */
const SIZE_MAP: Record<SpinnerSize, number> = {
  small: 24,
  medium: 40,
  large: 64,
};

/**
 * Animation duration mapping in seconds.
 */
const DURATION_MAP: Record<SpinnerVariant, number> = {
  circular: 1.4,
  dots: 1.2,
  pulse: 1.5,
  bars: 1,
};

/**
 * Encapsulates business logic for the LoadingSpinner component.
 *
 * @param params - Hook configuration parameters.
 * @returns Computed values for rendering the spinner.
 */
export function useLoadingSpinner({
  variant,
  size,
  color,
  visible,
}: UseLoadingSpinnerParams): UseLoadingSpinnerReturn {
  const theme = useTheme();

  const spinnerColor = useMemo(
    () => color ?? theme.palette.primary.main,
    [color, theme.palette.primary.main],
  );

  const spinnerSize = useMemo(() => SIZE_MAP[size], [size]);

  const animationDuration = useMemo(() => DURATION_MAP[variant], [variant]);

  const shouldRender = useMemo(() => visible, [visible]);

  return {
    spinnerColor,
    spinnerSize,
    animationDuration,
    shouldRender,
  };
}
