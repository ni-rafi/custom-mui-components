/** Utilities for registering global error handlers. */
import { addBreadcrumb } from "./breadcrumbs";
import { logger } from "./logger";
import { captureError } from "./monitoring";

let cleanup: (() => void) | null = null;

/**
 * Register global `window.onerror` and `window.onunhandledrejection` hooks.
 *
 * @returns Function that restores previous handlers when invoked.
 */
export function registerGlobalErrorHandlers(): () => void {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  if (cleanup) {
    return cleanup;
  }

  const previousOnError = window.onerror;
  const previousOnUnhandledRejection = window.onunhandledrejection;

  window.onerror = (
    message: string | Event,
    source?: string,
    lineno?: number,
    colno?: number,
    error?: Error,
  ): boolean | void => {
    const context = {
      source,
      lineno,
      colno,
    };

    addBreadcrumb("error:uncaught", context);
    logger.error("Uncaught error", {
      message,
      ...context,
    });

    const normalizedError = error ?? createErrorFromMessage(message);
    captureError(normalizedError, context);

    if (typeof previousOnError === "function") {
      return previousOnError.call(
        window,
        message,
        source,
        lineno,
        colno,
        error,
      );
    }

    return false;
  };

  window.onunhandledrejection = (event: PromiseRejectionEvent): void => {
    const reason: unknown =
      event.reason ?? new Error("Unhandled promise rejection");

    addBreadcrumb("error:unhandled-rejection", {
      reason: sanitizeReason(reason),
    });

    logger.error("Unhandled promise rejection", {
      reason: sanitizeReason(reason),
    });

    captureError(reason);

    if (typeof previousOnUnhandledRejection === "function") {
      previousOnUnhandledRejection.call(window, event);
    }
  };

  cleanup = () => {
    window.onerror = previousOnError ?? null;
    window.onunhandledrejection = previousOnUnhandledRejection ?? null;
    cleanup = null;
  };

  return cleanup;
}

export function sanitizeReason(reason: unknown): unknown {
  if (reason instanceof Error) {
    return {
      name: reason.name,
      message: reason.message,
      stack: reason.stack,
    };
  }

  return reason;
}

/** Create an Error object when the native handler only provides a message or Event. */
export function createErrorFromMessage(message: string | Event): Error {
  if (typeof message === "string") {
    return new Error(message);
  }

  return new Error("Unknown error event");
}
