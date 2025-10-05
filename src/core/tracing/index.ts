/**
 * OpenTelemetry browser tracing setup.
 * Complements existing logging and monitoring systems.
 */

export { createTraceparent, getTraceContext } from "./context";
export { getTracer, initializeTracing } from "./tracer";
