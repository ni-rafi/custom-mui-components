/**
 * OpenTelemetry tracer setup for browser.
 */
import { trace, type Tracer } from "@opentelemetry/api";
import { ZoneContextManager } from "@opentelemetry/context-zone";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import { FetchInstrumentation } from "@opentelemetry/instrumentation-fetch";
import { XMLHttpRequestInstrumentation } from "@opentelemetry/instrumentation-xml-http-request";
import { Resource } from "@opentelemetry/resources";
import { BatchSpanProcessor } from "@opentelemetry/sdk-trace-base";
import { WebTracerProvider } from "@opentelemetry/sdk-trace-web";

import { API_BASE_URL } from "../env";
import { logger } from "../logging/logger";

let tracerProvider: WebTracerProvider | null = null;
let isInitialized = false;

/**
 * Initialize OpenTelemetry tracing for the browser.
 * Should be called once during app initialization.
{{ ... }}
 * @param serviceName - Service identifier for traces
 * @param otlpEndpoint - Optional OTLP collector endpoint (defaults to backend API)
 */
export function initializeTracing(
  serviceName = "obe-frontend",
  otlpEndpoint?: string,
): void {
  if (isInitialized) {
    logger.warn("Tracing already initialized", { serviceName });
    return;
  }

  try {
    // Create resource with service metadata
    const resource = new Resource({
      "service.name": serviceName,
      "deployment.environment": import.meta.env.MODE ?? "development",
    });

    // Create tracer provider
    tracerProvider = new WebTracerProvider({
      resource,
    });

    // Configure OTLP exporter to send traces to backend
    const endpoint = otlpEndpoint ?? `${API_BASE_URL}/v1/traces`;
    const exporter = new OTLPTraceExporter({
      url: endpoint,
      headers: {},
    });

    // Add batch span processor
    tracerProvider.addSpanProcessor(new BatchSpanProcessor(exporter));

    // Register the provider
    tracerProvider.register({
      contextManager: new ZoneContextManager(),
    });

    // Register automatic instrumentation for fetch and XHR
    const fetchInstrumentation = new FetchInstrumentation({
      ignoreUrls: [/\/health$/, /\/metrics$/],
      propagateTraceHeaderCorsUrls: [new RegExp(API_BASE_URL)],
    });
    fetchInstrumentation.enable();

    const xhrInstrumentation = new XMLHttpRequestInstrumentation({
      propagateTraceHeaderCorsUrls: [new RegExp(API_BASE_URL)],
    });
    xhrInstrumentation.enable();

    isInitialized = true;
    logger.info("Tracing initialized", { serviceName, endpoint });
  } catch (error) {
    logger.error("Failed to initialize tracing", { error });
  }
}

/**
 * Get a tracer instance for creating spans.
 *
 * @param name - Tracer name (typically module or feature name)
 * @returns Tracer instance
 */
export function getTracer(name = "obe-frontend"): Tracer {
  if (!isInitialized || !tracerProvider) {
    logger.warn("Tracing not initialized, returning noop tracer");
  }
  return trace.getTracer(name);
}
