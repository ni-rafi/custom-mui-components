import { createElement, lazy } from "react";
import { Navigate } from "react-router-dom";

import type { RouteConfig } from "@/routes/config/types";
import { AUTH_PATHS, ROUTE_SEGMENTS } from "@/routes/paths";

const HomePage = lazy(() => import("@/features/home/HomePage"));
const LoginPage = lazy(() => import("@/features/auth/LoginPage"));
const RegisterPage = lazy(() => import("@/features/auth/RegisterPage"));
const ComponentGallery = lazy(() =>
  import("@/features/gallery").then((module) => ({
    default: module.ComponentGallery,
  })),
);

export const sharedAnyRoutes: readonly RouteConfig[] = [
  {
    index: true,
    element: createElement(HomePage),
  },
  {
    path: ROUTE_SEGMENTS.auth.root,
    children: [
      {
        index: true,
        element: createElement(Navigate, {
          to: AUTH_PATHS.login,
          replace: true,
        }),
      },
      {
        path: ROUTE_SEGMENTS.auth.login,
        element: createElement(LoginPage),
      },
      {
        path: ROUTE_SEGMENTS.auth.register,
        element: createElement(RegisterPage),
      },
    ],
  },
  // DEV ONLY: Component Gallery
  ...(import.meta.env.DEV
    ? [
        {
          path: ROUTE_SEGMENTS.gallery,
          element: createElement(ComponentGallery),
        } as const,
      ]
    : []),
];
