/**
 * Bars spinner variant with wave animation.
 */

import { Box } from "@mui/material";
import { keyframes } from "@mui/system";
import type { JSX } from "react";

interface BarsSpinnerProps {
  size: number;
  color: string;
  duration: number;
}

const stretch = keyframes`
  0%, 40%, 100% {
    transform: scaleY(0.4);
  }
  20% {
    transform: scaleY(1);
  }
`;

/**
 * Renders vertical bars with staggered stretch animation.
 *
 * @param props - Component properties.
 * @returns Bars spinner element.
 */
export function BarsSpinner({
  size,
  color,
  duration,
}: BarsSpinnerProps): JSX.Element {
  const barWidth = size / 8;
  const gap = size / 12;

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
      {[0, 1, 2, 3, 4].map((index) => (
        <Box
          key={index}
          sx={{
            width: barWidth,
            height: size,
            backgroundColor: color,
            borderRadius: barWidth / 2,
            animation: `${stretch} ${duration}s infinite ease-in-out`,
            animationDelay: `${index * 0.1}s`,
          }}
        />
      ))}
    </Box>
  );
}
