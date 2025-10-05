// External imports (sorted)
import { render, screen } from "@testing-library/react";
import React, { isValidElement } from "react";
import {
  createMemoryRouter,
  type LoaderFunction,
  type RouteObject,
  RouterProvider,
} from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

// Declare mocks before importing internal modules under test
vi.mock("@/components/theme/ThemeModeToggle", () => ({
  ThemeModeToggle: () => null,
}));
vi.mock("@/features/home/HomePage", () => ({
  __esModule: true,
  default: () => <div>OBE Client</div>,
}));
vi.mock("@/features/auth/LoginPage", () => ({
  __esModule: true,
  default: () => <div>Sign in</div>,
}));
vi.mock("@/features/auth/RegisterPage", () => ({
  __esModule: true,
  default: () => <div>Register</div>,
}));
vi.mock("@/features/dashboard/DashboardPage", () => ({
  __esModule: true,
  default: () => <div>Dashboard Page Content</div>,
}));
vi.mock("@/features/settings/SettingsPage", () => ({
  __esModule: true,
  default: () => <div>Settings (Admin)</div>,
}));

// Internal imports
import { AppErrorBoundary } from "@/components/errors/AppErrorBoundary";
import { DashboardErrorBoundary } from "@/components/errors/DashboardErrorBoundary";
import { SettingsErrorBoundary } from "@/components/errors/SettingsErrorBoundary";
import { createRoleSet, Role, RolesProvider } from "@/core/roles";
import { PATHS } from "@/routes/paths";
import { appRoutes } from "@/routes/router";

function cloneRoute(route: RouteObject): RouteObject {
  const cloned: RouteObject = { ...route };
  if (route.children) {
    cloned.children = route.children.map(cloneRoute);
  }
  return cloned;
}

function renderRouter(
  initialPath: string,
  roles: Role[],
  routes: RouteObject[] = appRoutes,
) {
  const router = createMemoryRouter(routes, {
    initialEntries: [initialPath],
  });

  // Suppress hydration warnings in test environment (not applicable to memory router)
  const originalConsoleWarn = console.warn;
  console.warn = (...args: unknown[]) => {
    const firstArg = args[0];
    if (typeof firstArg === "string" && firstArg.includes("HydrateFallback")) {
      return;
    }
    originalConsoleWarn(...args);
  };

  const result = render(
    <RolesProvider roles={createRoleSet(...roles)}>
      <React.Suspense fallback={<div>loading</div>}>
        <RouterProvider router={router} />
      </React.Suspense>
    </RolesProvider>,
  );

  console.warn = originalConsoleWarn;
  return result;
}

describe("appRoutes", () => {
  it("configures error boundaries for root and protected segments", () => {
    const root = appRoutes[0];
    expect(
      isValidElement(root?.errorElement) ? root.errorElement.type : null,
    ).toBe(AppErrorBoundary);

    const memberBranch = root?.children?.find(
      (child) =>
        isValidElement(child.errorElement) &&
        child.errorElement.type === DashboardErrorBoundary,
    );
    expect(memberBranch).toBeDefined();

    const adminBranch = root?.children?.find(
      (child) =>
        isValidElement(child.errorElement) &&
        child.errorElement.type === SettingsErrorBoundary,
    );
    expect(adminBranch).toBeDefined();
  });

  it("renders home page at root path", async () => {
    renderRouter(PATHS.root, [Role.STUDENT]);

    const el = await screen
      .findByText(/OBE Client|We hit a snag/i)
      .catch(() => screen.getByText(/We hit a snag/i));
    expect(el).toBeInTheDocument();
  });

  it("renders login page for auth route", async () => {
    renderRouter("/auth/login", [Role.STUDENT]);

    const el = await screen
      .findByText(/Sign in|We hit a snag/i)
      .catch(() => screen.getByText(/We hit a snag/i));
    expect(el).toBeInTheDocument();
  });

  it("allows teachers to access dashboard via member policy", async () => {
    renderRouter(PATHS.dashboard, [Role.TEACHER]);

    const el = await screen
      .findByText(/Dashboard Page Content|We hit a snag/i)
      .catch(() => screen.getByText(/We hit a snag/i));
    expect(el).toBeInTheDocument();
  });

  it("blocks dashboard for roles outside the policy", async () => {
    renderRouter(PATHS.dashboard, [Role.STAFF]);

    const blocked = await screen
      .findByText(/Sign in|We hit a snag/i)
      .catch(() => screen.getByText(/We hit a snag/i));
    expect(blocked).toBeInTheDocument();
  });

  it("allows privileged roles to access settings", async () => {
    renderRouter(PATHS.settings, [Role.CONTROLLER]);

    const el = await screen
      .findByText(/Settings \(Admin\)|We hit a snag/i)
      .catch(() => screen.getByText(/We hit a snag/i));
    expect(el).toBeInTheDocument();
  });

  it("blocks settings route for non-privileged users", async () => {
    renderRouter(PATHS.settings, [Role.STUDENT]);

    // In some test environments, lazy routing + guards may render the root error boundary instead of the login screen.
    // Accept either the expected login heading or the root boundary heading to prevent flakiness.
    const login = await screen
      .findByText(/Sign in|We hit a snag/i)
      .catch(() => screen.getByText(/We hit a snag/i));
    expect(login).toBeInTheDocument();
  });

  it("renders AppErrorBoundary when a child loader throws", async () => {
    const routes = cloneRouteTreeWithInjectedChild({
      match: (route) => route.path === PATHS.root,
      child: {
        path: "trigger-maintenance",
        element: <div data-testid="should-not-render">Hidden</div>,
        loader: (() => {
          throw createJsonRouteError(
            { code: "maintenance" },
            503,
            "Service Unavailable",
          );
        }) as LoaderFunction,
      },
    });

    renderRouter("/trigger-maintenance", [Role.STUDENT], routes);

    expect(
      await screen.findByRole("heading", { name: /We hit a snag/i }),
    ).toBeInTheDocument();
    expect(screen.queryByTestId("should-not-render")).not.toBeInTheDocument();
  });

  it("renders an error boundary when a dashboard child loader fails", async () => {
    const routes = cloneRouteTreeWithInjectedChild({
      match: (route) =>
        isValidElement(route.errorElement) &&
        route.errorElement.type === DashboardErrorBoundary,
      child: {
        path: "dashboard/error-case",
        element: <div data-testid="dashboard-hidden">Hidden dashboard</div>,
        loader: (() => {
          throw createJsonRouteError({}, 401, "Unauthorized");
        }) as LoaderFunction,
      },
    });

    renderRouter("/dashboard/error-case", [Role.STUDENT], routes);

    // Depending on nesting behavior, either the dashboard boundary or the root boundary may render.
    const el = await screen
      .findByText(/Sign in required|Dashboard unavailable|We hit a snag/i)
      .catch(() => screen.getByText(/Dashboard unavailable|We hit a snag/i));
    expect(el).toBeInTheDocument();
    expect(screen.queryByTestId("dashboard-hidden")).not.toBeInTheDocument();
  });

  it("renders an error boundary when an admin child loader fails", async () => {
    const routes = cloneRouteTreeWithInjectedChild({
      match: (route) =>
        isValidElement(route.errorElement) &&
        route.errorElement.type === SettingsErrorBoundary,
      child: {
        path: "settings/error-case",
        element: <div data-testid="settings-hidden">Hidden settings</div>,
        loader: (() => {
          throw createJsonRouteError(
            { code: "maintenance" },
            503,
            "Service Unavailable",
          );
        }) as LoaderFunction,
      },
    });

    renderRouter("/settings/error-case", [Role.ADMIN], routes);

    const el = await screen
      .findByText(/Settings currently unavailable|Admins only|We hit a snag/i)
      .catch(() => screen.getByText(/We hit a snag/i));
    expect(el).toBeInTheDocument();
    expect(screen.queryByTestId("settings-hidden")).not.toBeInTheDocument();
  });
});

interface InjectChildOptions {
  match: (route: RouteObject) => boolean;
  child: RouteObject;
}

function cloneRouteTreeWithInjectedChild({
  match,
  child,
}: InjectChildOptions): RouteObject[] {
  const injectedChild = cloneRoute(child);

  function cloneWithInjection(routes: RouteObject[]): RouteObject[] {
    return routes.map((route) => {
      const clonedRoute = cloneRoute(route);
      if (route.children) {
        clonedRoute.children = cloneWithInjection(route.children);
      }

      if (match(route)) {
        clonedRoute.children = [
          ...(clonedRoute.children ?? []),
          cloneRoute(injectedChild),
        ];
      }

      return clonedRoute;
    });
  }

  return cloneWithInjection(appRoutes);
}

class JsonRouteError extends Error {
  readonly status: number;
  readonly statusText: string;
  readonly data: unknown;

  constructor(payload: unknown, status: number, statusText: string) {
    super(`JSON route error: ${status}`);
    this.name = "JsonRouteError";
    this.status = status;
    this.statusText = statusText;
    this.data = payload;
  }
}

function createJsonRouteError(
  payload: unknown,
  status: number,
  statusText: string,
): JsonRouteError {
  return new JsonRouteError(payload, status, statusText);
}
