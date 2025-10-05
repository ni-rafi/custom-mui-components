import type { JSX } from "react";
import { useNavigate } from "react-router-dom";

import { AUTH_PATHS, PATHS } from "@/routes/paths";

import { RouteErrorScreen } from "./RouteErrorScreen";
import {
  RouteErrorCategory,
  useRouteErrorDetails,
} from "./useRouteErrorDetails";

/**
 * Error boundary fallback for administrator settings routes.
 *
 * @returns Settings-specific error interface with navigation affordances.
 */
export function SettingsErrorBoundary(): JSX.Element {
  const navigate = useNavigate();
  const { statusCode, description, category } = useRouteErrorDetails(
    "SettingsErrorBoundary",
    "We could not load the settings experience.",
  );

  const title = (() => {
    switch (category) {
      case RouteErrorCategory.Unauthorized:
        return "Sign in required";
      case RouteErrorCategory.Forbidden:
        return "Admins only";
      case RouteErrorCategory.RateLimited:
        return "Too many updates";
      default:
        return "Settings currently unavailable";
    }
  })();

  const primaryLabel = (() => {
    switch (category) {
      case RouteErrorCategory.Unauthorized:
        return "Go to login";
      case RouteErrorCategory.RateLimited:
        return "Try again later";
      default:
        return "Retry";
    }
  })();

  const primaryAction = () => {
    if (category === RouteErrorCategory.Unauthorized) {
      void navigate(AUTH_PATHS.login);
      return;
    }
    if (category === RouteErrorCategory.RateLimited) {
      void navigate(0);
      return;
    }
    void navigate(0);
  };

  const secondaryAction =
    category === RouteErrorCategory.Forbidden
      ? undefined
      : {
          label: "Go home",
          onClick: () => {
            void navigate(PATHS.root);
          },
        };

  return (
    <RouteErrorScreen
      title={title}
      description={description}
      statusCode={statusCode}
      category={category}
      primaryAction={{
        label: primaryLabel,
        onClick: primaryAction,
      }}
      secondaryAction={secondaryAction}
    />
  );
}
