import type { JSX } from "react";
import { useNavigate } from "react-router-dom";

import { AUTH_PATHS, PATHS } from "@/routes/paths";

import { RouteErrorScreen } from "./RouteErrorScreen";
import {
  RouteErrorCategory,
  useRouteErrorDetails,
} from "./useRouteErrorDetails";

/**
 * Error boundary fallback for the dashboard protected route segment.
 *
 * @returns Dashboard-specific error presentation with navigation affordances.
 */
export function DashboardErrorBoundary(): JSX.Element {
  const navigate = useNavigate();
  const { statusCode, description, category } = useRouteErrorDetails(
    "DashboardErrorBoundary",
    "We could not load your dashboard.",
  );

  const secondaryAction =
    category === RouteErrorCategory.Forbidden
      ? undefined
      : {
          label: "Go home",
          onClick: () => navigate(PATHS.root),
        };

  const title = (() => {
    switch (category) {
      case RouteErrorCategory.Unauthorized:
        return "Sign in required";
      case RouteErrorCategory.Forbidden:
        return "Insufficient permissions";
      default:
        return "Dashboard unavailable";
    }
  })();

  const handlePrimaryAction = () => {
    if (category === RouteErrorCategory.Unauthorized) {
      void navigate(AUTH_PATHS.login);
      return;
    }
    void navigate(0);
  };

  return (
    <RouteErrorScreen
      title={title}
      description={description}
      statusCode={statusCode}
      category={category}
      primaryAction={{
        label:
          category === RouteErrorCategory.Unauthorized
            ? "Go to login"
            : "Retry",
        onClick: handlePrimaryAction,
      }}
      secondaryAction={secondaryAction}
    />
  );
}
