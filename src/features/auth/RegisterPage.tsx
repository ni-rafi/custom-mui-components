import {
  Box,
  Button,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import type { JSX } from "react";

/**
 * Registration form placeholder for onboarding new members.
 *
 * @returns Minimal form capturing name, email, and password.
 */
export default function RegisterPage(): JSX.Element {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
      }}
    >
      <Paper elevation={3} sx={{ p: 4, maxWidth: 420, width: "100%" }}>
        <Stack spacing={3} component="form">
          <Stack spacing={0.5}>
            <Typography variant="h5" component="h1" fontWeight={600}>
              Get started
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Create your OBE workspace account.
            </Typography>
          </Stack>
          <TextField label="Full name" required fullWidth autoComplete="name" />
          <TextField
            label="Email"
            type="email"
            required
            fullWidth
            autoComplete="email"
          />
          <TextField
            label="Password"
            type="password"
            required
            fullWidth
            autoComplete="new-password"
          />
          <Button type="submit" variant="contained" color="primary">
            Create account
          </Button>
          <Typography variant="body2" color="text.secondary">
            Already have an account? <Link href="/auth/login">Sign in</Link>
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
}
