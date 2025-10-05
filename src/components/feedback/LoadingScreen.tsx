import { Box, CircularProgress, Typography } from "@mui/material";
import type { JSX } from "react";

import { useSurfaceColor } from "@/theme";

/**
 * Render a full-screen progress indicator while lazy routes or data dependencies load.
 *
 * @returns A centered progress indicator and status label.
 */
export function LoadingScreen(): JSX.Element {
  const backgroundColor = useSurfaceColor("base");

  return (
    <Box
      role="status"
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        bgcolor: backgroundColor,
      }}
    >
      <CircularProgress color="primary" size={64} thickness={4} />
      <Typography color="text.secondary">Loading experience…</Typography>
    </Box>
  );
}
