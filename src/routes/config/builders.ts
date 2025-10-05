import { createElement, Fragment } from "react";
import type { RouteObject } from "react-router-dom";

import { createRolePolicy, createRoleSet, type RolePolicy } from "@/core/roles";
import type {
  AccessCombination,
  AccessConfig,
  RouteConfig,
} from "@/routes/config/types";
import { RequireRoles } from "@/routes/guards/RequireRoles";

interface AccessResolution {
  readonly policy: RolePolicy;
  readonly fallback?: string;
}

function toRolePolicy(combinations: readonly AccessCombination[]): RolePolicy {
  return createRolePolicy(
    ...combinations.map((combo) => createRoleSet(...combo)),
  );
}

function resolveAccess(access?: AccessConfig): AccessResolution | null {
  if (!access) return null;

  switch (access.kind) {
    case "shared-any":
      return { policy: createRolePolicy(), fallback: access.fallback };
    case "shared-roles":
      return {
        policy: toRolePolicy([access.roles]),
        fallback: access.fallback,
      };
    case "shared-combos":
      return {
        policy: toRolePolicy(access.combinations),
        fallback: access.fallback,
      };
    case "roles":
      return {
        policy: toRolePolicy(access.combinations),
        fallback: access.fallback,
      };
    default:
      return null;
  }
}

/**
 * Convert a `RouteConfig` tree into react-router `RouteObject`s, applying
 * `RequireRoles` wrappers only when an access policy is defined.
 */
export function buildRoutes(configs: readonly RouteConfig[]): RouteObject[] {
  const toRoute = (cfg: RouteConfig): RouteObject => {
    const access = resolveAccess(cfg.access);

    if (access) {
      // Guard branch wrapper
      const child: RouteObject =
        cfg.index || cfg.path === undefined
          ? {
              index: true,
              element: cfg.element ?? createElement(Fragment),
            }
          : {
              path: cfg.path,
              element: cfg.element ?? createElement(Fragment),
              children: cfg.children?.map(toRoute),
            };

      const guarded: RouteObject = {
        element: createElement(RequireRoles, {
          policy: access.policy,
          fallback: access.fallback,
        }),
        errorElement: cfg.errorElement,
        children: [child],
      };
      return guarded;
    }

    // Unguarded route
    if (cfg.index) {
      const indexRoute: RouteObject = {
        index: true,
        // element optional; react-router allows index routes with element
        ...(cfg.element ? { element: cfg.element } : {}),
        errorElement: cfg.errorElement,
      };
      return indexRoute;
    }

    if (cfg.path) {
      const pathRoute: RouteObject = {
        path: cfg.path,
        ...(cfg.element ? { element: cfg.element } : {}),
        errorElement: cfg.errorElement,
        children: cfg.children?.map(toRoute),
      };
      return pathRoute;
    }

    // Grouping route without path/index, only children and optional wrapper
    const grouping: RouteObject = {
      ...(cfg.element ? { element: cfg.element } : {}),
      errorElement: cfg.errorElement,
      children: cfg.children?.map(toRoute),
    };
    return grouping;
  };

  return configs.map(toRoute);
}
