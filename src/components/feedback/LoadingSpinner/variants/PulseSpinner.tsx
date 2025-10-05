/**
 * Pulse spinner variant with expanding ring animation.
 */

import { Box } from "@mui/material";
import { keyframes } from "@mui/system";
import type { JSX } from "react";

interface PulseSpinnerProps {
  size: number;
  color: string;
  duration: number;
}

const pulse = keyframes`
  0% {
    transform: scale(0);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 0;
  }
`;

/**
 * Renders a pulsing ring that expands and fades.
 *
 * @param props - Component properties.
 * @returns Pulse spinner element.
 */
export function PulseSpinner({
  size,
  color,
  duration,
}: PulseSpinnerProps): JSX.Element {
  return (
    <Box
      sx={{
        position: "relative",
        width: size,
        height: size,
      }}
    >
      {[0, 1].map((index) => (
        <Box
          key={index}
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            border: `${Math.max(2, size / 20)}px solid ${color}`,
            animation: `${pulse} ${duration}s cubic-bezier(0, 0.2, 0.8, 1) infinite`,
            animationDelay: `${index * (duration / 2)}s`,
          }}
        />
      ))}
    </Box>
  );
}
