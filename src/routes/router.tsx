import type { RouteObject } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";

import App from "@/App";
import { AppErrorBoundary } from "@/components/errors/AppErrorBoundary";
import { NotFoundScreen } from "@/routes/components/NotFoundScreen";
import { buildRoutes } from "@/routes/config/builders";
import { roleRoutes } from "@/routes/config/roleRoutes";
import { sharedAnyRoutes } from "@/routes/config/sharedAnyRoutes";
import { sharedComboRoutes } from "@/routes/config/sharedComboRoutes";
import { PATHS } from "@/routes/paths";

export const appRoutes: RouteObject[] = [
  {
    path: PATHS.root,
    element: <App />,
    errorElement: <AppErrorBoundary />,
    children: [
      ...buildRoutes([
        ...sharedAnyRoutes,
        ...roleRoutes,
        ...sharedComboRoutes,
        { path: "*", element: <NotFoundScreen /> },
      ]),
    ],
  },
];

/**
 * Create a browser router wired with the application's feature routes.
 *
 * @returns Configured router instance.
 */
export function createAppRouter() {
  return createBrowserRouter(appRoutes);
}
