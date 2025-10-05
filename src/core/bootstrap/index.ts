import type { AxiosInstance } from "axios";
import type { RouterProviderProps } from "react-router-dom";

import { initApiClient } from "@/core/bootstrap/initApiClient";
import {
  initDeferred,
  registerDeferredTask,
} from "@/core/bootstrap/initDeferred";
import { initEnv, type RuntimeConfig } from "@/core/bootstrap/initEnv";
import { initLogger } from "@/core/bootstrap/initLogger";
import {
  initMonitoring,
  type MonitoringBootstrapOptions,
} from "@/core/bootstrap/initMonitoring";
import {
  initRouter,
  type RouterBootstrapOptions,
} from "@/core/bootstrap/initRouter";
import { initSupertokens } from "@/core/bootstrap/initSupertokens";
import { initTracing } from "@/core/bootstrap/initTracing";

/**
 * Optional configuration overrides that can be supplied to `initCore`.
 */
export interface CoreBootstrapOptions {
  readonly monitoring?: MonitoringBootstrapOptions;
  readonly router?: RouterBootstrapOptions;
}

/**
 * Result payload returned after the core bootstrap completes.
 */
export interface CoreBootstrapResult {
  readonly config: RuntimeConfig;
  readonly router: RouterProviderProps["router"];
  readonly doesSessionExist: () => Promise<boolean>;
  readonly configureApiClient: (instance: AxiosInstance) => void;
}

let cachedResult: CoreBootstrapResult | null = null;

/**
 * Initialise the application core, wiring environment, logging, auth, API client, and routing.
 *
 * @param options - Optional bootstrap overrides for monitoring or router creation.
 * @returns Core bootstrap result exposing key singletons and helpers.
 */
export function initCore(
  options: CoreBootstrapOptions = {},
): CoreBootstrapResult {
  if (cachedResult) {
    return cachedResult;
  }

  const config = initEnv();
  initLogger();
  initMonitoring(options.monitoring);
  initTracing();
  const { doesSessionExist } = initSupertokens(config);
  const { configureClient } = initApiClient();
  const { router } = initRouter(options.router);

  cachedResult = {
    config,
    router,
    doesSessionExist,
    configureApiClient: configureClient,
  } satisfies CoreBootstrapResult;

  return cachedResult;
}

export { initDeferred, registerDeferredTask };
