import type { SvgIconComponent } from "@mui/icons-material";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import BuildCircleIcon from "@mui/icons-material/BuildCircle";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import HourglassBottomIcon from "@mui/icons-material/HourglassBottom";
import LockPersonIcon from "@mui/icons-material/LockPerson";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import RuleFolderIcon from "@mui/icons-material/RuleFolder";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import WifiOffIcon from "@mui/icons-material/WifiOff";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import { alpha, useTheme } from "@mui/material/styles";
import type { JSX, ReactNode } from "react";

import { RouteErrorCategory } from "./useRouteErrorDetails";

export interface RouteErrorAction {
  readonly label: string;
  readonly onClick: () => void;
}

type PaletteColorKey =
  | "primary"
  | "secondary"
  | "success"
  | "info"
  | "warning"
  | "error";

interface CategoryVisual {
  readonly icon: SvgIconComponent;
  readonly palette: PaletteColorKey;
}

const CATEGORY_VISUALS: Record<RouteErrorCategory, CategoryVisual> = {
  [RouteErrorCategory.NotFound]: {
    icon: SearchOffIcon,
    palette: "info",
  },
  [RouteErrorCategory.Unauthorized]: {
    icon: LockPersonIcon,
    palette: "warning",
  },
  [RouteErrorCategory.Forbidden]: {
    icon: AdminPanelSettingsIcon,
    palette: "error",
  },
  [RouteErrorCategory.RateLimited]: {
    icon: HourglassBottomIcon,
    palette: "warning",
  },
  [RouteErrorCategory.Validation]: {
    icon: RuleFolderIcon,
    palette: "info",
  },
  [RouteErrorCategory.Server]: {
    icon: ReportProblemIcon,
    palette: "error",
  },
  [RouteErrorCategory.Network]: {
    icon: WifiOffIcon,
    palette: "secondary",
  },
  [RouteErrorCategory.Maintenance]: {
    icon: BuildCircleIcon,
    palette: "info",
  },
  [RouteErrorCategory.MaxDepthExceeded]: {
    icon: AutoFixHighIcon,
    palette: "secondary",
  },
  [RouteErrorCategory.Unknown]: {
    icon: ErrorOutlineIcon,
    palette: "primary",
  },
};

export interface RouteErrorScreenProps {
  readonly title: string;
  readonly description?: string;
  readonly primaryAction: RouteErrorAction;
  readonly secondaryAction?: RouteErrorAction;
  readonly statusCode?: number;
  readonly details?: ReactNode;
  readonly sx?: SxProps<Theme>;
  readonly category?: RouteErrorCategory;
}

/**
 * Shared presentation component used by route-level error boundaries.
 *
 * @param props - Component props governing the displayed messaging and actions.
 * @returns A themed error surface consistent with application branding.
 */
export function RouteErrorScreen({
  title,
  description,
  primaryAction,
  secondaryAction,
  statusCode,
  details,
  sx,
  category = RouteErrorCategory.Unknown,
}: RouteErrorScreenProps): JSX.Element {
  const theme = useTheme();
  const { icon: IconComponent, palette } = CATEGORY_VISUALS[category];
  const paletteColor = theme.palette[palette];
  const primaryButtonStyles: SxProps<Theme> = {
    borderRadius: 2,
    py: 1,
    px: 3,
    textTransform: "none",
    fontWeight: 600,
    fontSize: "1rem",
    boxShadow: theme.shadows[6],
    bgcolor: paletteColor.main,
    color:
      palette === "secondary"
        ? theme.palette.getContrastText(paletteColor.main)
        : undefined,
    transition: theme.transitions.create(
      ["box-shadow", "transform", "background-color"],
      {
        duration: theme.transitions.duration.shorter,
      },
    ),
    ":hover": {
      transform: "translateY(-1px)",
      boxShadow: theme.shadows[8],
      bgcolor: paletteColor.dark,
    },
  };

  const secondaryButtonStyles: SxProps<Theme> = {
    borderRadius: 2,
    py: 1,
    px: 3,
    textTransform: "none",
    fontWeight: 600,
    fontSize: "1rem",
    borderWidth: 2,
    color: paletteColor.main,
    borderColor: alpha(paletteColor.main, 0.6),
    ":hover": {
      borderWidth: 2,
      borderColor: paletteColor.main,
    },
  };

  return (
    <Box
      component="section"
      sx={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        py: { xs: 8, sm: 12 },
        px: { xs: 2.5, sm: 4 },
        bgcolor: "background.default",
        ...sx,
      }}
    >
      <Container
        maxWidth="md"
        sx={{ display: "flex", justifyContent: "center" }}
      >
        <Card
          sx={{
            width: "100%",
            maxWidth: 640,
            boxShadow: 10,
            borderRadius: 5,
            border: `1px solid ${alpha(paletteColor.main, 0.08)}`,
          }}
        >
          <CardContent sx={{ px: { xs: 4, sm: 6 }, py: { xs: 5, sm: 6 } }}>
            <Stack spacing={4} alignItems="center" textAlign="center">
              <Avatar
                variant="rounded"
                sx={{
                  bgcolor: alpha(paletteColor.main, 0.14),
                  color: paletteColor.main,
                  width: 124,
                  height: 124,
                  borderRadius: 5,
                  border: `1px solid ${alpha(paletteColor.main, 0.28)}`,
                  boxShadow: `0 24px 60px ${alpha(paletteColor.main, 0.26)}`,
                  backdropFilter: "blur(6px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                data-testid="route-error-icon"
                data-category={category}
              >
                <IconComponent
                  sx={{ fontSize: 72 }}
                  titleAccess={`${category}-icon`}
                  data-testid="route-error-icon-svg"
                />
              </Avatar>
              {statusCode ? (
                <Typography
                  variant="overline"
                  sx={{ color: paletteColor.main, fontWeight: 700 }}
                >
                  Error {statusCode}
                </Typography>
              ) : null}
              <Stack spacing={1.25} alignItems="center">
                <Typography component="h1" variant="h3">
                  {title}
                </Typography>
                {description ? (
                  <Typography
                    color="text.secondary"
                    variant="body2"
                    sx={{ maxWidth: 520 }}
                  >
                    {description}
                  </Typography>
                ) : null}
              </Stack>
              {details ? <Box width="100%">{details}</Box> : null}
            </Stack>
          </CardContent>
          <CardActions
            sx={{
              justifyContent: "center",
              pb: { xs: 4, sm: 5 },
              px: { xs: 4, sm: 6 },
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              width="100%"
              alignItems={{ xs: "stretch", sm: "center" }}
            >
              <Button
                fullWidth
                variant="contained"
                color={palette}
                size="large"
                onClick={primaryAction.onClick}
                disableElevation
                sx={primaryButtonStyles}
              >
                {primaryAction.label}
              </Button>
              {secondaryAction ? (
                <Button
                  fullWidth
                  variant="outlined"
                  color={palette}
                  size="large"
                  onClick={secondaryAction.onClick}
                  sx={secondaryButtonStyles}
                >
                  {secondaryAction.label}
                </Button>
              ) : null}
            </Stack>
          </CardActions>
        </Card>
      </Container>
    </Box>
  );
}
