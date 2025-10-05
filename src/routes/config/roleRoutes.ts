import { createElement, lazy } from "react";

import { DashboardErrorBoundary } from "@/components/errors/DashboardErrorBoundary";
import { SettingsErrorBoundary } from "@/components/errors/SettingsErrorBoundary";
import { createRolePolicy, createRoleSet, Role } from "@/core/roles";
import type { RouteConfig } from "@/routes/config/types";
import { AUTH_PATHS, ROUTE_SEGMENTS } from "@/routes/paths";

const DashboardPage = lazy(() => import("@/features/dashboard/DashboardPage"));
const SettingsPage = lazy(() => import("@/features/settings/SettingsPage"));

const memberAccessPolicy = createRolePolicy(
  createRoleSet(Role.STUDENT),
  createRoleSet(Role.TEACHER),
  createRoleSet(Role.ADMIN),
);

const adminAccessPolicy = createRolePolicy(
  createRoleSet(Role.ADMIN),
  createRoleSet(Role.CONTROLLER),
  createRoleSet(Role.VC),
  createRoleSet(Role.PRO_VC),
);

export const roleRoutes: readonly RouteConfig[] = [
  {
    path: ROUTE_SEGMENTS.dashboard,
    element: createElement(DashboardPage),
    errorElement: createElement(DashboardErrorBoundary),
    access: {
      kind: "roles",
      combinations: memberAccessPolicy.map((set) => Array.from(set)),
      fallback: AUTH_PATHS.login,
    },
  },
  {
    path: ROUTE_SEGMENTS.settings,
    element: createElement(SettingsPage),
    errorElement: createElement(SettingsErrorBoundary),
    access: {
      kind: "roles",
      combinations: adminAccessPolicy.map((set) => Array.from(set)),
      fallback: AUTH_PATHS.login,
    },
  },
];
