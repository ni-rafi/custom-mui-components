import { Box, Container } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import type { JSX } from "react";
import { Outlet } from "react-router-dom";

import type { UserProfile } from "@/components/navigation/Sidebar";
import { menuSections, Sidebar } from "@/components/navigation/Sidebar";
import { ThemeModeToggle } from "@/components/theme/ThemeModeToggle";
import { useSurfaceColor } from "@/theme";

// Mock user data - replace with actual auth context
const mockUser: UserProfile = {
  name: "Andrew Smith",
  role: "Product Designer",
  initials: "AS",
};

/**
 * Root application shell responsible for hosting routed pages.
 *
 * @returns Layout container with an outlet for child routes.
 */
export default function App(): JSX.Element {
  const theme = useTheme();
  const baseSurface = useSurfaceColor("base");
  const raisedSurface = useSurfaceColor("raised");

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        bgcolor: baseSurface,
      }}
    >
      {/* Sidebar Navigation */}
      <Sidebar sections={menuSections} user={mockUser} />

      {/* Main Content Area */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box
          component="header"
          sx={{
            py: 2,
            borderBottom: 1,
            borderColor: theme.palette.divider,
            bgcolor: raisedSurface,
          }}
        >
          <Container
            maxWidth="lg"
            sx={{ display: "flex", justifyContent: "flex-end" }}
          >
            <ThemeModeToggle />
          </Container>
        </Box>
        <Box component="main" sx={{ flex: 1 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
