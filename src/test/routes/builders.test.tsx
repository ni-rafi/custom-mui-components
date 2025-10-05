import {
  type ComponentProps,
  Fragment,
  isValidElement,
  type ReactElement,
} from "react";
import type { RouteObject } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { Role } from "@/core/roles";
import { buildRoutes } from "@/routes/config/builders";
import { roleRoutes } from "@/routes/config/roleRoutes";
import { sharedAnyRoutes } from "@/routes/config/sharedAnyRoutes";
import type { RouteConfig } from "@/routes/config/types";
import { RequireRoles } from "@/routes/guards/RequireRoles";

function findFirst(
  routes: RouteObject[],
  predicate: (r: RouteObject) => boolean,
): RouteObject | undefined {
  for (const r of routes) {
    if (predicate(r)) return r;
    if (r.children) {
      const nested: RouteObject | undefined = findFirst(r.children, predicate);
      if (nested) return nested;
    }
  }
  return undefined;
}

function isIndexRoute(route: RouteObject): boolean {
  return "index" in route && route.index === true;
}

describe("buildRoutes", () => {
  it("builds unguarded index and path routes", () => {
    const routes = buildRoutes([
      { index: true, element: <div>Index</div> },
      { path: "open", element: <div>Open</div> },
    ] satisfies RouteConfig[]);

    const index = routes.find((r) => isIndexRoute(r));
    const open = routes.find((r) => r.path === "open");
    expect(index).toBeDefined();
    expect(open).toBeDefined();
  });

  it("wraps guarded route with RequireRoles and nests the element under it", () => {
    const routes = buildRoutes([
      {
        path: "secure",
        element: <div>Secure</div>,
        access: { kind: "roles", combinations: [[Role.ADMIN]] },
      },
    ] satisfies RouteConfig[]);

    const guard = findFirst(
      routes,
      (r) => isValidElement(r.element) && r.element.type === RequireRoles,
    );
    expect(guard).toBeDefined();
    expect(guard?.children?.[0]?.path ?? "").toBe("secure");
  });

  it("builds auth subtree with index redirect and login/register paths from sharedAnyRoutes", () => {
    const routes = buildRoutes(sharedAnyRoutes as RouteConfig[]);

    const authBranch = routes.find((r) => r.path === "auth");
    expect(authBranch).toBeDefined();
    const indexChild = authBranch?.children?.find((c: RouteObject) =>
      isIndexRoute(c),
    );
    expect(indexChild).toBeDefined();
    const loginChild = authBranch?.children?.find(
      (c: RouteObject) => c.path === "login",
    );
    const registerChild = authBranch?.children?.find(
      (c: RouteObject) => c.path === "register",
    );
    expect(loginChild).toBeDefined();
    expect(registerChild).toBeDefined();
  });

  it("builds guarded dashboard/settings routes from roleRoutes with RequireRoles wrappers", () => {
    const routes = buildRoutes(roleRoutes as RouteConfig[]);
    const guardWrappers = routes.filter(
      (r) => isValidElement(r.element) && r.element.type === RequireRoles,
    );
    expect(guardWrappers.length).toBeGreaterThanOrEqual(2);
    const hasDashboard = guardWrappers.some((g) =>
      g.children?.some((c: RouteObject) => c.path === "dashboard"),
    );
    const hasSettings = guardWrappers.some((g) =>
      g.children?.some((c: RouteObject) => c.path === "settings"),
    );
    expect(hasDashboard).toBe(true);
    expect(hasSettings).toBe(true);
  });

  it("creates guard policy for shared-any access with fallback preserved", () => {
    const routes = buildRoutes([
      {
        path: "shared-any-route",
        access: { kind: "shared-any", fallback: "/auth/login" },
      },
    ] satisfies RouteConfig[]);

    const guard = routes[0];
    expect(
      isValidElement(guard.element) && guard.element.type === RequireRoles,
    ).toBe(true);
    const props = (
      guard.element as ReactElement<ComponentProps<typeof RequireRoles>>
    ).props;
    expect(Array.isArray(props.policy)).toBe(true);
    expect(props.policy).toHaveLength(0);
    expect(props.fallback).toBe("/auth/login");
  });

  it("normalizes shared-roles access into a single role set", () => {
    const routes = buildRoutes([
      {
        path: "shared-roles-route",
        element: <div>Shared roles</div>,
        access: {
          kind: "shared-roles",
          roles: [Role.ADMIN, Role.TEACHER],
          fallback: "/blocked",
        },
      },
    ] satisfies RouteConfig[]);

    const guard = routes[0];
    const props = (
      guard.element as ReactElement<ComponentProps<typeof RequireRoles>>
    ).props;
    expect(props.policy).toHaveLength(1);
    expect(props.policy[0] instanceof Set).toBe(true);
    expect(Array.from(props.policy[0])).toEqual(
      expect.arrayContaining([Role.ADMIN, Role.TEACHER]),
    );
    expect(props.fallback).toBe("/blocked");
  });

  it("builds guard child index using Fragment when no element supplied", () => {
    const routes = buildRoutes([
      {
        index: true,
        access: { kind: "shared-any" },
      },
    ] satisfies RouteConfig[]);

    const guard = routes[0];
    const child = guard.children?.[0];
    expect(child?.index).toBe(true);
    expect(child && isValidElement(child.element)).toBe(true);
    const elementType =
      child && isValidElement(child.element) ? child.element.type : null;
    expect(elementType).toBe(Fragment);
  });

  it("returns grouping route when neither path nor index provided", () => {
    const routes = buildRoutes([
      {
        children: [{ path: "nested", element: <div>Nested</div> }],
      },
    ] satisfies RouteConfig[]);

    const grouping = routes[0];
    expect(grouping.path).toBeUndefined();
    expect(grouping.index).toBeUndefined();
    expect(grouping.children?.[0]?.path).toBe("nested");
  });
});
