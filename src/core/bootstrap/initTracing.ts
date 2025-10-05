/**
 * Bootstrap module for OpenTelemetry tracing initialization.
 */
import {
  ENABLE_TRACING,
  OTLP_ENDPOINT,
  TRACING_SERVICE_NAME,
} from "@/core/env";
import { logger } from "@/core/logging/logger";
import { initializeTracing } from "@/core/tracing";

/**
 * Initialize distributed tracing if enabled in configuration.
 *
 * Tracing is enabled when:
 * - Running in production mode, OR
 * - VITE_ENABLE_TRACING is explicitly set to 'true'
 */
export function initTracing(): void {
  const isProduction = import.meta.env.PROD;

  if (!isProduction && !ENABLE_TRACING) {
    logger.debug("Tracing disabled in development mode");
    return;
  }

  try {
    const serviceName = TRACING_SERVICE_NAME;
    const otlpEndpoint = OTLP_ENDPOINT || undefined;

    initializeTracing(serviceName, otlpEndpoint);
    logger.info("Distributed tracing initialized", {
      serviceName,
      endpoint: otlpEndpoint ?? "default",
    });
  } catch (error) {
    logger.error("Failed to initialize tracing", { error });
  }
}
