import { Box, Container, Typography } from "@mui/material";
import type { JSX } from "react";

/**
 * Home landing page presented to all visitors.
 *
 * @returns Introductory marketing content for the OBE client.
 */
export default function HomePage(): JSX.Element {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        bgcolor: "background.default",
      }}
    >
      <Container maxWidth="sm" sx={{ textAlign: "center" }}>
        <Typography variant="h3" component="h1" fontWeight={700} gutterBottom>
          OBE Client
        </Typography>
        <Typography color="text.secondary">
          Vite + React + TypeScript + MUI
        </Typography>
      </Container>
    </Box>
  );
}
