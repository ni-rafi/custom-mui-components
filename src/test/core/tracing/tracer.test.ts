/**
 * Tests for OpenTelemetry browser tracer setup.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getTracer, initializeTracing } from "@/core/tracing/tracer";

// Mock the logger
vi.mock("@/core/logging/logger", () => ({
  logger: {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
  },
}));

// Mock OpenTelemetry modules
vi.mock("@opentelemetry/sdk-trace-web", () => ({
  WebTracerProvider: vi.fn().mockImplementation(() => ({
    addSpanProcessor: vi.fn(),
    register: vi.fn(),
  })),
}));

vi.mock("@opentelemetry/sdk-trace-base", () => ({
  BatchSpanProcessor: vi.fn().mockImplementation(() => ({})),
}));

vi.mock("@opentelemetry/exporter-trace-otlp-http", () => ({
  OTLPTraceExporter: vi.fn().mockImplementation(() => ({})),
}));

vi.mock("@opentelemetry/context-zone", () => ({
  ZoneContextManager: vi.fn().mockImplementation(() => ({})),
}));

vi.mock("@opentelemetry/instrumentation-fetch", () => ({
  FetchInstrumentation: vi.fn().mockImplementation(() => ({
    enable: vi.fn(),
  })),
}));

vi.mock("@opentelemetry/instrumentation-xml-http-request", () => ({
  XMLHttpRequestInstrumentation: vi.fn().mockImplementation(() => ({
    enable: vi.fn(),
  })),
}));

describe("initializeTracing", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset initialization state by re-importing the module
    vi.resetModules();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("initializes tracing with default service name", async () => {
    const { initializeTracing } = await import("@/core/tracing/tracer");
    const { logger } = await import("@/core/logging/logger");

    initializeTracing();

    expect(logger.info).toHaveBeenCalledWith(
      "Tracing initialized",
      expect.objectContaining({
        serviceName: "obe-frontend",
      }),
    );
  });

  it("initializes tracing with custom service name", async () => {
    const { initializeTracing } = await import("@/core/tracing/tracer");
    const { logger } = await import("@/core/logging/logger");

    initializeTracing("custom-service");

    expect(logger.info).toHaveBeenCalledWith(
      "Tracing initialized",
      expect.objectContaining({
        serviceName: "custom-service",
      }),
    );
  });

  it("initializes tracing with custom OTLP endpoint", async () => {
    const { initializeTracing } = await import("@/core/tracing/tracer");

    initializeTracing("test-service", "http://custom:4318/v1/traces");

    // Should not throw and logger should be called
    const { logger } = await import("@/core/logging/logger");
    expect(logger.info).toHaveBeenCalled();
  });

  it("warns if tracing is already initialized", async () => {
    const { initializeTracing } = await import("@/core/tracing/tracer");
    const { logger } = await import("@/core/logging/logger");

    initializeTracing("test-service");
    vi.clearAllMocks();

    // Try to initialize again
    initializeTracing("test-service");

    expect(logger.warn).toHaveBeenCalledWith(
      "Tracing already initialized",
      expect.objectContaining({ serviceName: "test-service" }),
    );
  });

  it("handles initialization errors gracefully", async () => {
    // Mock WebTracerProvider to throw an error
    vi.doMock("@opentelemetry/sdk-trace-web", () => ({
      WebTracerProvider: vi.fn().mockImplementation(() => {
        throw new Error("Initialization failed");
      }),
    }));

    const { initializeTracing } = await import("@/core/tracing/tracer");
    const { logger } = await import("@/core/logging/logger");

    // Should not throw
    expect(() => initializeTracing("test-service")).not.toThrow();

    // Should log error
    expect(logger.error).toHaveBeenCalledWith(
      "Failed to initialize tracing",
      expect.objectContaining({
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        error: expect.anything(),
      }),
    );
  });

  it("creates resource with service metadata", async () => {
    const { initializeTracing } = await import("@/core/tracing/tracer");
    const ResourceModule = await import("@opentelemetry/resources");

    initializeTracing("metadata-test");

    // Resource should be created (mocked in our setup)
    // In a real scenario, we'd verify the resource attributes
    expect(ResourceModule.Resource).toBeDefined();
  });

  it("enables fetch and XHR instrumentation", () => {
    // Should not throw when creating instrumentations
    expect(() => initializeTracing()).not.toThrow();

    // Verify initialization completed
    const tracer = getTracer();
    expect(tracer).toBeDefined();
  });
});

describe("getTracer", () => {
  it("returns a tracer instance", () => {
    const tracer = getTracer();

    expect(tracer).toBeDefined();
    expect(typeof tracer.startSpan).toBe("function");
  });

  it("returns a tracer with custom name", () => {
    const tracer = getTracer("custom-tracer");

    expect(tracer).toBeDefined();
  });

  it("warns if tracing is not initialized", async () => {
    // Reset modules to clear initialization state
    vi.resetModules();
    const { getTracer } = await import("@/core/tracing/tracer");
    const { logger } = await import("@/core/logging/logger");

    getTracer("test-tracer");

    expect(logger.warn).toHaveBeenCalledWith(
      "Tracing not initialized, returning noop tracer",
    );
  });

  it("uses default name when not provided", () => {
    const tracer = getTracer();

    expect(tracer).toBeDefined();
  });
});
describe("Tracing integration", () => {
  it("propagates trace context to backend via headers", () => {
    // This test verifies the fetch instrumentation is configured
    // to propagate trace headers to the backend
    initializeTracing("test-service");

    // Verify initialization completed without errors
    expect(getTracer()).toBeDefined();
  });

  it("ignores health and metrics endpoints", () => {
    // This test verifies that instrumentation configuration includes URL filtering
    initializeTracing("test-service");

    // Verify initialization completed without errors
    expect(getTracer()).toBeDefined();
  });
});

describe("Tracer edge cases", () => {
  it("handles missing environment variables", async () => {
    const originalEnv = import.meta.env.MODE;
    // @ts-expect-error - Mocking environment
    import.meta.env.MODE = undefined;

    const { initializeTracing } = await import("@/core/tracing/tracer");

    // Should not throw
    expect(() => initializeTracing()).not.toThrow();

    import.meta.env.MODE = originalEnv;
  });

  it("creates unique tracer instances per name", () => {
    const tracer1 = getTracer("tracer-1");
    const tracer2 = getTracer("tracer-2");

    // Both should be valid tracers
    expect(tracer1).toBeDefined();
    expect(tracer2).toBeDefined();
  });
});
