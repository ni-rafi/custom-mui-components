import type { AxiosInstance } from "axios";

import { apiClient } from "@/core/apiClient";
import { logger } from "@/core/logging/logger";

/**
 * Result payload providing access to the Supertokens interceptor attachment helper.
 */
export interface ApiClientBootstrapResult {
  readonly configureClient: (instance: AxiosInstance) => void;
}

function noOpConfigureClient(_instance: AxiosInstance): void {
  // Supertokens automatically wires XMLHttpRequest interceptors that cover Axios instances.
  // We intentionally avoid calling `Session.addAxiosInterceptors` to prevent duplicate
  // registration warnings. Keeping this helper allows downstream consumers to remain
  // API-compatible while performing no additional work.
}

/**
 * Attach Supertokens interceptors to the primary Axios client and expose a helper for custom clients.
 *
 * @returns Object with `configureClient` for wiring additional Axios instances.
 */
export function initApiClient(): ApiClientBootstrapResult {
  logger.info("API client initialized", {
    baseURL: apiClient.defaults.baseURL,
  });

  return {
    configureClient: noOpConfigureClient,
  } satisfies ApiClientBootstrapResult;
}
