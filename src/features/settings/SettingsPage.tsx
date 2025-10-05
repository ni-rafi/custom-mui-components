import { Box, Typography } from "@mui/material";
import type { JSX } from "react";

/**
 * Placeholder settings page demonstrating where privileged configuration UI will live.
 *
 * @returns Layout scaffold for future administrative settings.
 */
export default function SettingsPage(): JSX.Element {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        bgcolor: "background.default",
        px: 3,
      }}
    >
      <Typography
        variant="h4"
        component="h1"
        fontWeight={600}
        textAlign="center"
      >
        Settings (Admin)
      </Typography>
      <Typography variant="body1" color="text.secondary" textAlign="center">
        Configure application-wide preferences and administrative controls.
      </Typography>
    </Box>
  );
}
