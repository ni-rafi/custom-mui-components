import type { JSX } from "react";
import { useNavigate } from "react-router-dom";

import { PATHS } from "@/routes/paths";

import { RouteErrorScreen } from "./RouteErrorScreen";
import { useRouteErrorDetails } from "./useRouteErrorDetails";

/**
 * Root-level fallback when routed content throws during data loading or rendering.
 *
 * @returns Structured error presentation with navigation affordances.
 */
export function AppErrorBoundary(): JSX.Element {
  const navigate = useNavigate();

  const { statusCode, description, category } = useRouteErrorDetails(
    "AppErrorBoundary",
    "Something went wrong while loading this page.",
  );

  return (
    <RouteErrorScreen
      title="We hit a snag"
      description={description}
      statusCode={statusCode}
      category={category}
      primaryAction={{
        label: "Try again",
        onClick: () => {
          void navigate(0);
        },
      }}
      secondaryAction={{
        label: "Go home",
        onClick: () => {
          void navigate(PATHS.root);
        },
      }}
    />
  );
}
