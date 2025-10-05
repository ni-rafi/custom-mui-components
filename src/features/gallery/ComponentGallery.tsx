/**
 * Component Gallery - Visual showcase of all common components.
 * DEV ONLY - Not for production use.
 */

import CategoryIcon from "@mui/icons-material/Category";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DashboardIcon from "@mui/icons-material/Dashboard";
import EditNoteIcon from "@mui/icons-material/EditNote";
import FeedbackIcon from "@mui/icons-material/Feedback";
import MenuIcon from "@mui/icons-material/Menu";
import TableChartIcon from "@mui/icons-material/TableChart";
import {
  Box,
  Container,
  Divider,
  Paper,
  Tab,
  Tabs,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";

import { ComponentCard } from "./components/ComponentCard";
import { commonExamples } from "./data/commonExamples";
import { dataExamples } from "./data/dataExamples";
import { feedbackExamples } from "./data/feedbackExamples";
import { formsExamples } from "./data/formsExamples";
import { interactiveExamples } from "./data/interactiveExamples";
import { navigationExamples } from "./data/navigationExamples";
import type { ComponentCategory } from "./types";

/**
 * Main component gallery page displaying all common components organized by category.
 *
 * @returns Component gallery page.
 */
export function ComponentGallery() {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState(0);

  const categories: ComponentCategory[] = [
    {
      id: "interactive",
      name: "Interactive",
      description: "Components with live prop controls",
      icon: <DashboardIcon />,
      examples: interactiveExamples,
    },
    {
      id: "feedback",
      name: "Feedback",
      description: "Status indicators, notifications, loading states",
      icon: <FeedbackIcon />,
      examples: feedbackExamples,
    },
    {
      id: "common",
      name: "Common",
      description: "Shared UI elements",
      icon: <CategoryIcon />,
      examples: commonExamples,
    },
    {
      id: "forms",
      name: "Forms",
      description: "Form inputs and layouts",
      icon: <EditNoteIcon />,
      examples: formsExamples,
    },
    {
      id: "navigation",
      name: "Navigation",
      description: "Navigation and layout components",
      icon: <MenuIcon />,
      examples: navigationExamples,
    },
    {
      id: "data",
      name: "Data",
      description: "Tables and data display",
      icon: <TableChartIcon />,
      examples: dataExamples,
    },
  ];

  const activeCategory = categories[activeTab];

  return (
    <Box
      sx={{ minHeight: "100vh", backgroundColor: "background.default", py: 4 }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Paper
          elevation={0}
          sx={{
            p: 4,
            mb: 4,
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: "white",
            borderRadius: 3,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
            <DashboardIcon sx={{ fontSize: 40 }} />
            <Typography variant="h3" component="h1" fontWeight="bold">
              Component Gallery
            </Typography>
          </Box>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            Visual showcase of all common components • DEV ONLY
          </Typography>
          <Box sx={{ display: "flex", gap: 3, mt: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CheckCircleIcon />
              <Typography variant="body2">20+ Interactive Examples</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CheckCircleIcon />
              <Typography variant="body2">6 Categories</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CheckCircleIcon />
              <Typography variant="body2">28 Components</Typography>
            </Box>
          </Box>
        </Paper>

        {/* Category Tabs */}
        <Paper elevation={2} sx={{ mb: 4, borderRadius: 2 }}>
          <Tabs
            value={activeTab}
            onChange={(_, newValue) => setActiveTab(newValue as number)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              borderBottom: 1,
              borderColor: "divider",
              "& .MuiTab-root": {
                minHeight: 72,
                textTransform: "none",
                fontSize: "1rem",
              },
            }}
          >
            {categories.map((category, index) => (
              <Tab
                key={category.id}
                label={
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    {category.icon}
                    <Box sx={{ textAlign: "left" }}>
                      <Typography variant="body1" fontWeight="medium">
                        {category.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {category.examples.length} components
                      </Typography>
                    </Box>
                  </Box>
                }
                value={index}
              />
            ))}
          </Tabs>
        </Paper>

        {/* Category Info */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom fontWeight="bold">
            {activeCategory.name} Components
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            {activeCategory.description}
          </Typography>
          <Divider sx={{ mt: 2 }} />
        </Box>

        {/* Component Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: 3,
          }}
        >
          {activeCategory.examples.map((example) => (
            <Box key={example.id}>
              <ComponentCard example={example} />
            </Box>
          ))}
        </Box>

        {/* Footer */}
        <Box sx={{ mt: 6, textAlign: "center" }}>
          <Divider sx={{ mb: 3 }} />
          <Typography variant="body2" color="text.secondary">
            Component Gallery • Built with React + TypeScript + MUI • DEV ONLY
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
