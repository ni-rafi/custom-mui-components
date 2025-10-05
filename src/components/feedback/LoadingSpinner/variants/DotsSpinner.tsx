/**
 * Dots spinner variant with bouncing animation.
 */

import { Box } from "@mui/material";
import { keyframes } from "@mui/system";
import type { JSX } from "react";

interface DotsSpinnerProps {
  size: number;
  color: string;
  duration: number;
}

const bounce = keyframes`
  0%, 80%, 100% {
    transform: scale(0);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
`;

/**
 * Renders three dots with staggered bounce animation.
 *
 * @param props - Component properties.
 * @returns Dots spinner element.
 */
export function DotsSpinner({
  size,
  color,
  duration,
}: DotsSpinnerProps): JSX.Element {
  const dotSize = size / 4;
  const gap = size / 8;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: `${gap}px`,
        height: size,
      }}
    >
      {[0, 1, 2].map((index) => (
        <Box
          key={index}
          sx={{
            width: dotSize,
            height: dotSize,
            borderRadius: "50%",
            backgroundColor: color,
            animation: `${bounce} ${duration}s infinite ease-in-out`,
            animationDelay: `${index * 0.16}s`,
          }}
        />
      ))}
    </Box>
  );
}
