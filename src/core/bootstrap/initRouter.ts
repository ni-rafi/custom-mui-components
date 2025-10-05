import type { RouterProviderProps } from "react-router-dom";

import { createAppRouter } from "@/routes/router";

/**
 * Optional overrides when constructing the router instance during bootstrap.
 */
export interface RouterBootstrapOptions {
  readonly createRouter?: () => RouterProviderProps["router"];
}

/**
 * Result payload containing the configured router instance.
 */
export interface RouterBootstrapResult {
  readonly router: RouterProviderProps["router"];
}

/**
 * Create the application router, allowing test overrides when necessary.
 *
 * @param options - Optional router configuration overrides.
 * @returns Object exposing the router instance.
 */
export function initRouter(
  options: RouterBootstrapOptions = {},
): RouterBootstrapResult {
  const routerFactory = options.createRouter ?? createAppRouter;
  const router = routerFactory();

  return { router } satisfies RouterBootstrapResult;
}
