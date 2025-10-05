/**
 * Modern, customizable loading spinner component with multiple variants.
 */

import { Box, Fade, Typography } from "@mui/material";
import type { JSX } from "react";

import type { LoadingSpinnerProps } from "./types";
import { useLoadingSpinner } from "./useLoadingSpinner";
import {
  BarsSpinner,
  CircularSpinner,
  DotsSpinner,
  PulseSpinner,
} from "./variants";

/**
 * Renders a loading spinner with various visual styles and configurations.
 *
 * Features:
 * - Multiple variants (circular, dots, pulse, bars)
 * - Configurable size and color
 * - Optional overlay mode for full-screen loading
 * - Smooth fade-in/out transitions
 * - Accessible with proper ARIA attributes
 *
 * @param props - Component properties.
 * @returns Loading spinner element or null if not visible.
 */
export function LoadingSpinner({
  variant = "circular",
  size = "medium",
  color,
  label,
  overlay = false,
  visible = true,
  className,
  testId = "loading-spinner",
}: LoadingSpinnerProps): JSX.Element | null {
  const { spinnerColor, spinnerSize, animationDuration, shouldRender } =
    useLoadingSpinner({
      variant,
      size,
      color,
      visible,
    });

  if (!shouldRender) {
    return null;
  }

  const screenReaderLabel = label && label.length > 0 ? label : "Loading...";

  const renderSpinner = (): JSX.Element => {
    const commonProps = {
      size: spinnerSize,
      color: spinnerColor,
      duration: animationDuration,
    };

    switch (variant) {
      case "dots":
        return <DotsSpinner {...commonProps} />;
      case "pulse":
        return <PulseSpinner {...commonProps} />;
      case "bars":
        return <BarsSpinner {...commonProps} />;
      case "circular":
      default:
        return <CircularSpinner {...commonProps} />;
    }
  };

  const content = (
    <Box
      role="status"
      aria-live="polite"
      aria-busy="true"
      data-testid={testId}
      className={className}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
      }}
    >
      {renderSpinner()}
      {label && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            fontWeight: 500,
            textAlign: "center",
            maxWidth: "80%",
          }}
        >
          {label}
        </Typography>
      )}
      <Box
        component="span"
        sx={{ position: "absolute", width: 1, height: 1, overflow: "hidden" }}
      >
        {screenReaderLabel}
      </Box>
    </Box>
  );

  if (overlay) {
    return (
      <Fade in={visible} timeout={300}>
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(4px)",
            zIndex: (theme) => theme.zIndex.modal + 1,
          }}
        >
          <Box
            sx={{
              backgroundColor: "background.paper",
              borderRadius: 3,
              padding: 4,
              boxShadow: 6,
              minWidth: 200,
            }}
          >
            {content}
          </Box>
        </Box>
      </Fade>
    );
  }

  return (
    <Fade in={visible} timeout={300}>
      {content}
    </Fade>
  );
}
