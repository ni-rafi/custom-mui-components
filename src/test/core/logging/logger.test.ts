import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/core/env", () => ({
  APP_ENV: "test",
  LOGGING_ENDPOINT: "https://logs.example.com",
  LOG_LEVEL: "info",
}));

import * as breadcrumbsModule from "@/core/logging/breadcrumbs";
import { registerGlobalErrorHandlers } from "@/core/logging/globalErrorHandlers";
import { logger, setLogLevel, subscribe } from "@/core/logging/logger";
import * as monitoringModule from "@/core/logging/monitoring";
import type { LogEntry } from "@/core/logging/types";

const {
  addBreadcrumb,
  getBreadcrumbs,
  clearBreadcrumbs,
  subscribeBreadcrumbs,
} = breadcrumbsModule;
const { captureError, registerMonitoringAdapter, unregisterMonitoringAdapter } =
  monitoringModule;

type LoggerErrorArgs = [string, Record<string, unknown>, ...unknown[]];

function isLoggerErrorCall(call: unknown): call is LoggerErrorArgs {
  if (!Array.isArray(call)) {
    return false;
  }

  const arr = call as readonly unknown[];
  const message: unknown = arr[0];
  const context: unknown = arr[1];
  return (
    typeof message === "string" &&
    typeof context === "object" &&
    context !== null
  );
}

function getLastErrorContext(spy: {
  mock: { calls: unknown[][] };
}): Record<string, unknown> {
  const call = spy.mock.calls.at(-1);
  if (!isLoggerErrorCall(call)) {
    throw new Error("Expected logger.error to have been called");
  }

  return call[1];
}

describe("logger", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    setLogLevel("info");
  });

  it("emits entries above the current log level", () => {
    setLogLevel("info");

    const listener = vi.fn<(entry: LogEntry) => void>();
    const unsubscribe = subscribe(listener);

    logger.debug("debug skipped");
    logger.info("info emitted", { userId: "abc" });

    unsubscribe();

    const [[entry]] = listener.mock.calls as [LogEntry][];
    expect(entry.level).toBe("info");
    expect(entry.message).toBe("info emitted");
    expect(entry.context).toMatchObject({ userId: "abc" });
  });

  it("skips entries below the active log level", () => {
    setLogLevel("error");

    const listener = vi.fn<(entry: LogEntry) => void>();
    const unsubscribe = subscribe(listener);

    const result = logger.warn("should skip");

    unsubscribe();

    expect(result).toBeUndefined();
    expect(listener).not.toHaveBeenCalled();
  });

  it("guards against listener failures", async () => {
    const consoleSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    const failingListener = vi.fn(() => {
      throw new Error("listener failure");
    });

    const unsubscribe = subscribe(failingListener);

    logger.info("listener guard");

    await vi.waitFor(() => {
      expect(failingListener).toHaveBeenCalled();
    });
    expect(consoleSpy).toHaveBeenCalledWith(
      "Logging listener failed",
      expect.any(Error),
    );

    unsubscribe();
    consoleSpy.mockRestore();
  });

  it("serializes errors and nested structures in the log context", () => {
    setLogLevel("info");
    const consoleSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);

    const listener = vi.fn<(entry: LogEntry) => void>();
    const unsubscribe = subscribe(listener);

    class CustomError extends Error {
      constructor(message: string) {
        super(message);
        this.name = "CustomError";
      }
    }

    const error = new CustomError("serialization failed");
    (error as unknown as Record<string, unknown>).details = { status: 500 };

    logger.error("serialize:test", {
      failure: error,
      items: [1, new Error("inner")],
    });

    unsubscribe();
    consoleSpy.mockRestore();

    const context = listener.mock.calls[0][0].context as Record<
      string,
      unknown
    >;
    const failure = context.failure as Record<string, unknown>;
    expect(failure).toMatchObject({
      name: "CustomError",
      message: "serialization failed",
      extras: { details: { status: 500 } },
    });
    const items = Array.isArray(context.items)
      ? (context.items as unknown[])
      : [];
    expect(items).toHaveLength(2);
    expect(items[1]).toMatchObject({
      name: "Error",
      message: "inner",
    });
  });

  it("includes session id from session storage when available", () => {
    window.sessionStorage.setItem("session_id", "session-123");
    const listener = vi.fn<(entry: LogEntry) => void>();
    const unsubscribe = subscribe(listener);

    setLogLevel("info");
    logger.info("session:test");

    unsubscribe();
    window.sessionStorage.removeItem("session_id");

    const entry = listener.mock.calls[0][0];
    expect(entry.sessionId).toBe("session-123");
  });

  it("uses the appropriate console method for each log level", () => {
    setLogLevel("trace");

    const traceSpy = vi
      .spyOn(console, "trace")
      .mockImplementation(() => undefined);
    const debugSpy = vi
      .spyOn(console, "debug")
      .mockImplementation(() => undefined);
    const infoSpy = vi
      .spyOn(console, "info")
      .mockImplementation(() => undefined);
    const warnSpy = vi
      .spyOn(console, "warn")
      .mockImplementation(() => undefined);
    const errorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => undefined);

    logger.trace("trace output");
    logger.debug("debug output");
    logger.info("info output");
    logger.warn("warn output");
    logger.error("error output");
    logger.fatal("fatal output");

    expect(traceSpy).toHaveBeenCalled();
    expect(debugSpy).toHaveBeenCalled();
    expect(infoSpy).toHaveBeenCalled();
    expect(warnSpy).toHaveBeenCalled();
    expect(errorSpy).toHaveBeenCalledTimes(2);
    expect(logSpy).not.toHaveBeenCalled();

    traceSpy.mockRestore();
    debugSpy.mockRestore();
    infoSpy.mockRestore();
    warnSpy.mockRestore();
    errorSpy.mockRestore();
    logSpy.mockRestore();
  });
});

describe("breadcrumbs", () => {
  beforeEach(() => {
    clearBreadcrumbs();
  });

  it("records actions and notifies subscribers", () => {
    const listener = vi.fn();
    const unsubscribe = subscribeBreadcrumbs(listener);

    addBreadcrumb("action:test", { id: 1 });

    const trail = getBreadcrumbs();
    expect(trail).toHaveLength(1);
    expect(trail[0]).toMatchObject({
      action: "action:test",
      details: { id: 1 },
    });
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
  });

  it("caps breadcrumb history at the configured maximum", () => {
    for (let index = 0; index < 25; index += 1) {
      addBreadcrumb(`action:${index}`);
    }

    const trail = getBreadcrumbs();
    expect(trail).toHaveLength(20);
    expect(trail[0].action).toBe("action:5");
  });

  it("clears breadcrumbs", () => {
    addBreadcrumb("action:clear");
    expect(getBreadcrumbs()).toHaveLength(1);
    clearBreadcrumbs();
    expect(getBreadcrumbs()).toHaveLength(0);
  });
});

describe("monitoring adapter integration", () => {
  afterEach(() => {
    unregisterMonitoringAdapter();
  });

  it("forwards log entries and errors to the registered adapter", async () => {
    const captureLog = vi.fn<(entry: LogEntry) => void>();
    const captureErrorMock =
      vi.fn<(error: unknown, context?: Record<string, unknown>) => void>();
    const captureBreadcrumbs =
      vi.fn<(trail: ReturnType<typeof getBreadcrumbs>) => void>();
    const adapter = {
      captureLog,
      captureError: captureErrorMock,
      captureBreadcrumbs,
    } satisfies monitoringModule.MonitoringAdapter;

    registerMonitoringAdapter(adapter);

    setLogLevel("info");
    logger.info("adapter:test");
    await vi.waitFor(() => {
      expect(captureLog).toHaveBeenCalled();
    });
    const [[logEntry]] = captureLog.mock.calls as [LogEntry][];
    expect(logEntry.message).toBe("adapter:test");

    captureError(new Error("boom"), { severity: "high" });
    expect(captureErrorMock).toHaveBeenCalledWith(expect.any(Error), {
      severity: "high",
    });

    addBreadcrumb("adapter:breadcrumb");
    expect(captureBreadcrumbs).toHaveBeenCalled();
  });

  it("stops forwarding after unregister", () => {
    const captureLog = vi.fn<(entry: LogEntry) => void>();
    const captureErrorMock = vi.fn<(error: unknown) => void>();
    const captureBreadcrumbs =
      vi.fn<(trail: ReturnType<typeof getBreadcrumbs>) => void>();
    const adapter = {
      captureLog,
      captureError: captureErrorMock,
      captureBreadcrumbs,
    } satisfies monitoringModule.MonitoringAdapter;

    registerMonitoringAdapter(adapter);
    unregisterMonitoringAdapter();

    logger.info("should not forward");
    addBreadcrumb("should-not-forward");
    captureError(new Error("boom"));

    expect(captureLog).not.toHaveBeenCalled();
    expect(captureBreadcrumbs).not.toHaveBeenCalled();
    expect(captureErrorMock).not.toHaveBeenCalled();
  });
});

describe("global error handlers", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("logs and captures uncaught errors", () => {
    const errorSpy = vi
      .spyOn(logger, "error")
      .mockImplementation(() => undefined);
    const breadcrumbSpy = vi.spyOn(breadcrumbsModule, "addBreadcrumb");
    const captureSpy = vi.spyOn(monitoringModule, "captureError");

    const cleanup = registerGlobalErrorHandlers();

    window.onerror?.("Failure occurred", "main.ts", 10, 20, undefined);

    expect(errorSpy).toHaveBeenCalledWith(
      "Uncaught error",
      expect.objectContaining({
        message: "Failure occurred",
        lineno: 10,
        colno: 20,
      }),
    );
    expect(breadcrumbSpy).toHaveBeenCalledWith(
      "error:uncaught",
      expect.objectContaining({ lineno: 10, colno: 20 }),
    );
    expect(captureSpy).toHaveBeenCalledWith(
      expect.any(Error),
      expect.objectContaining({ lineno: 10 }),
    );

    const reason = new Error("Promise boom");
    window.onunhandledrejection?.({ reason } as PromiseRejectionEvent);

    const context = getLastErrorContext(errorSpy);
    const reasonContext = context.reason;
    expect(reasonContext).toEqual(
      expect.objectContaining({ name: "Error", message: "Promise boom" }),
    );
    expect(captureSpy).toHaveBeenCalledWith(reason);

    cleanup();
  });

  it("sanitizes error reasons before logging promise rejections", () => {
    const errorSpy = vi
      .spyOn(logger, "error")
      .mockImplementation(() => undefined);
    const captureSpy = vi
      .spyOn(monitoringModule, "captureError")
      .mockImplementation(() => undefined);

    const cleanup = registerGlobalErrorHandlers();

    const rejectionReason = new Error("Sensitive failure");
    window.onunhandledrejection?.({
      reason: rejectionReason,
    } as PromiseRejectionEvent);

    const context = getLastErrorContext(errorSpy);
    const reasonContext = context.reason;
    expect(reasonContext).toEqual(
      expect.objectContaining({ name: "Error", message: "Sensitive failure" }),
    );
    expect(captureSpy).toHaveBeenCalledWith(rejectionReason);

    cleanup();
  });

  it("creates errors from non-string messages in onerror handler", () => {
    const errorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    const captureSpy = vi
      .spyOn(monitoringModule, "captureError")
      .mockImplementation(() => undefined);

    const cleanup = registerGlobalErrorHandlers();

    const event = new Event("error");
    window.onerror?.(event, undefined, undefined, undefined, undefined);

    expect(captureSpy).toHaveBeenCalledWith(
      expect.any(Error),
      expect.any(Object),
    );
    const capturedError = captureSpy.mock.calls[0][0] as Error;
    expect(capturedError.message).toBe("Unknown error event");

    cleanup();
    errorSpy.mockRestore();
  });

  it("is a no-op in non-browser environments", () => {
    const globalWithWindow = globalThis as typeof globalThis & {
      window?: Window;
    };
    const originalWindow = globalWithWindow.window;

    Object.defineProperty(globalWithWindow, "window", {
      value: undefined,
      configurable: true,
      writable: true,
    });

    const result = registerGlobalErrorHandlers();
    expect(result).toBeTypeOf("function");
    result();

    Object.defineProperty(globalWithWindow, "window", {
      value: originalWindow,
      configurable: true,
      writable: true,
    });
  });
});

describe("remote log transport", () => {
  const originalFetch = globalThis.fetch;
  const originalNavigator = globalThis.navigator;

  afterEach(() => {
    globalThis.fetch = originalFetch;
    Object.defineProperty(globalThis, "navigator", {
      value: originalNavigator,
      configurable: true,
      writable: false,
    });
  });

  it("uses sendBeacon when available", async () => {
    const sendBeacon = vi.fn().mockReturnValue(true);
    Object.defineProperty(globalThis, "navigator", {
      value: { ...originalNavigator, sendBeacon },
      configurable: true,
    });

    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response());
    setLogLevel("info");
    logger.info("beacon test");

    await vi.waitFor(() => {
      expect(sendBeacon).toHaveBeenCalledTimes(1);
    });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("falls back to fetch when sendBeacon fails", async () => {
    const sendBeacon = vi.fn().mockReturnValue(false);
    Object.defineProperty(globalThis, "navigator", {
      value: { ...originalNavigator, sendBeacon },
      configurable: true,
    });

    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response());
    setLogLevel("info");
    logger.info("fetch fallback");

    await vi.waitFor(() => {
      expect(fetchSpy).toHaveBeenCalled();
    });
    const [url, options] = fetchSpy.mock.calls[0];
    expect(url).toBe("https://logs.example.com");
    expect(options).toMatchObject({ method: "POST" });
  });

  it("warns when fetch throws", async () => {
    const sendBeacon = vi.fn().mockReturnValue(false);
    Object.defineProperty(globalThis, "navigator", {
      value: { ...originalNavigator, sendBeacon },
      configurable: true,
    });

    const warnSpy = vi
      .spyOn(console, "warn")
      .mockImplementation(() => undefined);
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("network down"));

    setLogLevel("info");
    logger.info("fetch failure");

    await vi.waitFor(() => {
      expect(warnSpy).toHaveBeenCalledWith(
        "Failed to send log entry",
        expect.any(Error),
      );
    });
  });
});
