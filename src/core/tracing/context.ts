/**
 * Trace context utilities for propagating trace IDs between frontend and backend.
 */
import { context as otelContext, trace as otelTrace } from "@opentelemetry/api";

interface SpanContextLike {
  traceId: string;
  spanId: string;
}

interface SpanLike {
  spanContext: () => SpanContextLike | null | undefined;
}

interface TraceApiLike {
  getSpan: (ctx: unknown) => SpanLike | null | undefined;
}

interface ContextApiLike {
  active: () => unknown;
}

function isSpanContextLike(value: unknown): value is SpanContextLike {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as SpanContextLike).traceId === "string" &&
    typeof (value as SpanContextLike).spanId === "string"
  );
}

function isSpanLike(value: unknown): value is SpanLike {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as SpanLike).spanContext === "function"
  );
}

function isTraceApiLike(value: unknown): value is TraceApiLike {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as TraceApiLike).getSpan === "function"
  );
}

function isContextApiLike(value: unknown): value is ContextApiLike {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as ContextApiLike).active === "function"
  );
}

let traceApi: TraceApiLike | undefined;
if (isTraceApiLike(otelTrace)) {
  traceApi = otelTrace;
}

let contextApi: ContextApiLike | undefined;
if (isContextApiLike(otelContext)) {
  contextApi = otelContext;
}

/**
 * Get the current active span from context.
 *
 * @returns Current span or undefined
 */
export function getCurrentSpan(): SpanLike | undefined {
  if (!traceApi || !contextApi) {
    return undefined;
  }

  const activeContext = contextApi.active();
  const span = traceApi.getSpan(activeContext);
  return isSpanLike(span) ? span : undefined;
}

/**
 * Get trace context information from the current span.
 *
 * @returns Trace context with traceId and spanId, or null if no active span
 */
export function getTraceContext(): { traceId: string; spanId: string } | null {
  const span = getCurrentSpan();
  if (!span) {
    return null;
  }

  const spanContext = span.spanContext();
  if (!isSpanContextLike(spanContext)) {
    return null;
  }

  return {
    traceId: spanContext.traceId,
    spanId: spanContext.spanId,
  };
}

/**
 * Create W3C Trace Context traceparent header value.
 *
 * @param traceId - Trace ID (32 hex chars)
 * @param spanId - Span ID (16 hex chars)
 * @param sampled - Whether the trace is sampled
 * @returns traceparent header value
 */
export function createTraceparent(
  traceId: string,
  spanId: string,
  sampled = true,
): string {
  const flags = sampled ? "01" : "00";
  return `00-${traceId}-${spanId}-${flags}`;
}
