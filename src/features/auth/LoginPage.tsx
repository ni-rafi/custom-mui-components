import {
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import type { JSX } from "react";
import { useState } from "react";

/**
 * Basic login page placeholder demonstrating the upcoming auth UI structure.
 *
 * @returns Minimal form capturing email and password.
 */
export default function LoginPage(): JSX.Element {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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
      <Paper elevation={3} sx={{ p: 4, maxWidth: 360, width: "100%" }}>
        <Stack spacing={3} component="form">
          <Stack spacing={0.5}>
            <Typography variant="h5" component="h1" fontWeight={600}>
              Sign in
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Access your OBE workspace
            </Typography>
          </Stack>
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            fullWidth
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            fullWidth
          />
          <Button type="submit" variant="contained" color="primary">
            Continue
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
