/**
 * Circular spinner variant with smooth rotation animation.
 */

import { Box } from "@mui/material";
import { keyframes } from "@mui/system";
import type { JSX } from "react";

interface CircularSpinnerProps {
  size: number;
  color: string;
  duration: number;
}

const rotate = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

/**
 * Renders a circular spinner with a rotating arc.
 *
 * @param props - Component properties.
 * @returns Circular spinner element.
 */
export function CircularSpinner({
  size,
  color,
  duration,
}: CircularSpinnerProps): JSX.Element {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: `${Math.max(2, size / 16)}px solid`,
        borderColor: `${color}20`,
        borderTopColor: color,
        animation: `${rotate} ${duration}s linear infinite`,
      }}
    />
  );
}
