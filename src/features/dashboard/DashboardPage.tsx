import { Container, Typography } from "@mui/material";
import type { JSX } from "react";

/**
 * Authenticated dashboard landing page placeholder.
 *
 * @returns Introductory dashboard summary for signed-in members.
 */
export default function DashboardPage(): JSX.Element {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h4" component="h1" fontWeight={600} gutterBottom>
        Dashboard
      </Typography>
      <Typography color="text.secondary">
        Welcome back! Replace this placeholder with analytics and quick actions.
      </Typography>
    </Container>
  );
}
