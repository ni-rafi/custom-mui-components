import { type getBreadcrumbs, subscribeBreadcrumbs } from "./breadcrumbs";
import { subscribe } from "./logger";
import type { LogEntry } from "./types";

// Optional tracing integration
let getTraceContext: (() => { traceId: string; spanId: string } | null) | null =
  null;
try {
  void import("../tracing/context")
    .then((module) => {
      getTraceContext = module.getTraceContext;
    })
    .catch(() => {
      // Tracing not available
    });
} catch {
  // Dynamic import failed at runtime (ignored)
}

export interface MonitoringAdapter {
  captureLog(entry: LogEntry): void;
  captureError(error: unknown, context?: Record<string, unknown>): void;
  captureBreadcrumbs(trail: readonly Breadcrumb[]): void;
}

type Breadcrumb = ReturnType<typeof getBreadcrumbs>[number];

let adapter: MonitoringAdapter | null = null;

const unsubscribeFns: (() => void)[] = [];

function ensureSubscriptions() {
  if (unsubscribeFns.length > 0) {
    return;
  }

  unsubscribeFns.push(
    subscribe((entry) => {
      adapter?.captureLog(entry);
    }),
  );

  unsubscribeFns.push(
    subscribeBreadcrumbs((trail) => {
      adapter?.captureBreadcrumbs(trail);
    }),
  );
}

function removeSubscriptions() {
  while (unsubscribeFns.length) {
    const unsubscribe = unsubscribeFns.pop();
    unsubscribe?.();
  }
}

/**
 * Register an adapter that bridges log entries, errors, and breadcrumbs to a monitoring service.
 *
 * @param nextAdapter - Implementation that forwards events to an external platform.
 * @returns Cleanup function that unregisters the adapter when invoked.
 */
export function registerMonitoringAdapter(
  nextAdapter: MonitoringAdapter,
): () => void {
  unregisterMonitoringAdapter();
  adapter = nextAdapter;
  ensureSubscriptions();
  return () => {
    if (adapter === nextAdapter) {
      unregisterMonitoringAdapter();
    }
  };
}

/** Detach the current monitoring adapter and unsubscribe from log streams. */
export function unregisterMonitoringAdapter(): void {
  adapter = null;
  removeSubscriptions();
}

/** Retrieve the currently registered monitoring adapter. */
export function getMonitoringAdapter(): MonitoringAdapter | null {
  return adapter;
}

/** Determine whether a monitoring adapter is currently active. */
export function hasMonitoringAdapter(): boolean {
  return adapter !== null;
}

/** Capture an arbitrary error and optional context within the active monitoring adapter. */
export function captureError(
  error: unknown,
  context?: Record<string, unknown>,
): void {
  // Add trace context if available
  const enrichedContext = { ...context };
  if (getTraceContext) {
    const traceCtx = getTraceContext();
    if (traceCtx) {
      enrichedContext.trace_id = traceCtx.traceId;
      enrichedContext.span_id = traceCtx.spanId;
    }
  }

  adapter?.captureError(error, enrichedContext);
}
