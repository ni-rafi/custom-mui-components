/**
 * Error state component for displaying error messages with retry functionality.
 */

import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import RefreshIcon from "@mui/icons-material/Refresh";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import {
  Box,
  Button,
  CircularProgress,
  Collapse,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import type { JSX } from "react";

import type { ErrorStateProps } from "./types";
import { useErrorState } from "./useErrorState";

/**
 * Renders an error state with optional retry and technical details.
 *
 * Features:
 * - 2 severity levels (error, warning)
 * - Retry functionality with loading state
 * - Toggleable technical details
 * - Error code display
 * - Secondary action support
 * - Responsive and accessible
 *
 * @param props - Component properties.
 * @returns Error state element.
 */
export function ErrorState({
  title,
  message,
  severity = "error",
  errorCode,
  icon,
  showRetry = false,
  onRetry,
  retryLoading = false,
  retryLabel = "Try Again",
  showDetails = false,
  details,
  secondaryAction,
  className,
  testId = "error-state",
}: ErrorStateProps): JSX.Element {
  const { detailsExpanded, toggleDetails, handleRetry, iconColor } =
    useErrorState({
      severity,
      showDetails,
      onRetry,
    });

  const defaultIcon =
    severity === "error" ? <ErrorOutlineIcon /> : <WarningAmberIcon />;

  return (
    <Box
      data-testid={testId}
      className={className}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        py: 4,
        px: 2,
      }}
    >
      <Stack
        spacing={3}
        alignItems="center"
        sx={{ maxWidth: 600, width: "100%" }}
      >
        {/* Icon */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: `${iconColor}.main`,
            fontSize: 64,
          }}
        >
          {icon ?? defaultIcon}
        </Box>

        {/* Title and Error Code */}
        <Stack spacing={0.5} alignItems="center">
          <Typography
            variant="h5"
            component="h2"
            sx={{
              fontWeight: 600,
              color: "text.primary",
              textAlign: "center",
            }}
          >
            {title}
          </Typography>
          {errorCode && (
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                fontFamily: "monospace",
              }}
            >
              Error Code: {errorCode}
            </Typography>
          )}
        </Stack>

        {/* Message */}
        {message && (
          <Typography
            variant="body1"
            sx={{
              color: "text.secondary",
              textAlign: "center",
              maxWidth: "100%",
            }}
          >
            {message}
          </Typography>
        )}

        {/* Actions */}
        {(showRetry || secondaryAction) && (
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            {showRetry && (
              <Button
                variant="contained"
                color={iconColor}
                onClick={handleRetry}
                disabled={retryLoading}
                startIcon={
                  retryLoading ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : (
                    <RefreshIcon />
                  )
                }
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                {retryLoading ? "Retrying..." : retryLabel}
              </Button>
            )}
            {secondaryAction && (
              <Button
                variant="outlined"
                onClick={secondaryAction.onClick}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                {secondaryAction.label}
              </Button>
            )}
          </Stack>
        )}

        {/* Technical Details */}
        {showDetails && details && (
          <Box sx={{ width: "100%" }}>
            <Button
              variant="text"
              size="small"
              onClick={toggleDetails}
              endIcon={
                <ExpandMoreIcon
                  sx={{
                    transform: detailsExpanded
                      ? "rotate(180deg)"
                      : "rotate(0deg)",
                    transition: "transform 0.2s",
                  }}
                />
              }
              sx={{
                textTransform: "none",
                color: "text.secondary",
              }}
            >
              {detailsExpanded ? "Hide" : "Show"} Technical Details
            </Button>
            <Collapse in={detailsExpanded}>
              <Paper
                variant="outlined"
                sx={{
                  mt: 1,
                  p: 2,
                  bgcolor: "grey.50",
                  maxHeight: 200,
                  overflow: "auto",
                }}
              >
                <Typography
                  variant="caption"
                  component="pre"
                  sx={{
                    fontFamily: "monospace",
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                    margin: 0,
                  }}
                >
                  {details}
                </Typography>
              </Paper>
            </Collapse>
          </Box>
        )}
      </Stack>
    </Box>
  );
}
