import { Box, Button, Container, Typography } from "@mui/material";
import type { ReactElement } from "react";
import { Link as RouterLink } from "react-router-dom";

import { PATHS } from "@/routes/paths";

/**
 * Fallback screen displayed for unmatched client routes.
 *
 * @returns Minimal not found message with a navigation affordance.
 */
export function NotFoundScreen(): ReactElement {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
        px: 3,
      }}
    >
      <Container maxWidth="sm" sx={{ textAlign: "center", py: 10 }}>
        <Typography variant="h3" component="h1" fontWeight={600} gutterBottom>
          Page not found
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          The page you are looking for no longer exists or has moved.
        </Typography>
        <Button
          component={RouterLink}
          to={PATHS.root}
          variant="contained"
          color="primary"
        >
          Go back home
        </Button>
      </Container>
    </Box>
  );
}
