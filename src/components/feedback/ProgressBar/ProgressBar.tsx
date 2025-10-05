/**
 * ProgressBar component for displaying progress indicators.
 */

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import {
  Box,
  CircularProgress,
  LinearProgress,
  Typography,
} from "@mui/material";

import type { ProgressBarProps } from "./types";
import { useProgressBar } from "./useProgressBar";

/**
 * ProgressBar component with linear and circular variants.
 *
 * @param props - ProgressBar configuration.
 * @returns Rendered progress indicator.
 */
export function ProgressBar({
  value = 0,
  variant = "linear",
  size = "medium",
  color = "primary",
  indeterminate = false,
  showLabel = false,
  label,
  buffer,
  className,
  testId = "progress-bar",
}: ProgressBarProps) {
  const { normalizedValue, normalizedBuffer, displayLabel, isIndeterminate } =
    useProgressBar({
      value,
      buffer,
      showLabel,
      label,
      indeterminate,
    });

  // Size mappings
  const sizeMap = {
    small: { height: 4, circular: 32 },
    medium: { height: 8, circular: 48 },
    large: { height: 12, circular: 64 },
  };

  const dimensions = sizeMap[size];

  // Render circular variant
  if (variant === "circular") {
    const isComplete = normalizedValue === 100 && !isIndeterminate;

    return (
      <Box
        className={className}
        data-testid={testId}
        sx={{
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Box sx={{ position: "relative", display: "inline-flex" }}>
          <CircularProgress
            variant={isIndeterminate ? "indeterminate" : "determinate"}
            value={normalizedValue}
            size={dimensions.circular}
            color={color}
            thickness={size === "small" ? 3 : size === "medium" ? 4 : 5}
          />
          {!isIndeterminate && (
            <Box
              sx={{
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                position: "absolute",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {isComplete ? (
                <CheckCircleIcon
                  color="success"
                  sx={{ fontSize: dimensions.circular * 0.5 }}
                />
              ) : (
                showLabel && (
                  <Typography
                    variant="caption"
                    component="div"
                    color="text.secondary"
                    sx={{ fontWeight: 600 }}
                  >
                    {`${Math.round(normalizedValue)}%`}
                  </Typography>
                )
              )}
            </Box>
          )}
        </Box>
        {displayLabel && (
          <Typography variant="body2" color="text.secondary">
            {displayLabel}
          </Typography>
        )}
      </Box>
    );
  }

  // Render linear variant
  return (
    <Box className={className} data-testid={testId} sx={{ width: "100%" }}>
      <LinearProgress
        variant={
          isIndeterminate
            ? "indeterminate"
            : buffer !== undefined
              ? "buffer"
              : "determinate"
        }
        value={normalizedValue}
        valueBuffer={normalizedBuffer}
        color={color}
        sx={{
          height: dimensions.height,
          borderRadius: 1,
          backgroundColor: (theme) =>
            theme.palette.mode === "light" ? "grey.200" : "grey.800",
        }}
      />
      {displayLabel && (
        <Box
          sx={{
            mt: 1,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            {displayLabel}
          </Typography>
          {normalizedValue === 100 && !isIndeterminate && (
            <CheckCircleIcon color="success" fontSize="small" />
          )}
        </Box>
      )}
    </Box>
  );
}
