import { beforeEach, describe, expect, it, vi } from "vitest";

import type { MonitoringAdapter } from "@/core/logging/monitoring";

describe("initMonitoring", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it("registers the provided adapter and reports its presence", async () => {
    const mockAdapter: MonitoringAdapter = {
      captureLog: vi.fn(),
      captureError: vi.fn(),
      captureBreadcrumbs: vi.fn(),
    };

    const registerMonitoringAdapter = vi.fn();
    const unregisterMonitoringAdapter = vi.fn();
    const hasMonitoringAdapter = vi.fn().mockReturnValue(true);
    const getMonitoringAdapter = vi.fn().mockReturnValue(mockAdapter);

    vi.doMock("@/core/logging/monitoring", () => ({
      registerMonitoringAdapter,
      unregisterMonitoringAdapter,
      hasMonitoringAdapter,
      getMonitoringAdapter,
    }));

    const loggerInfo = vi.fn();
    vi.doMock("@/core/logging/logger", () => ({
      logger: {
        info: loggerInfo,
      },
    }));

    const { initMonitoring } = await import("@/core/bootstrap/initMonitoring");

    const result = initMonitoring({ adapter: mockAdapter });

    expect(registerMonitoringAdapter).toHaveBeenCalledWith(mockAdapter);
    expect(result.adapter).toBe(mockAdapter);
    expect(result.unregister).toBe(unregisterMonitoringAdapter);
    expect(loggerInfo).toHaveBeenCalledWith("Monitoring initialized", {
      active: true,
    });

    const cached = initMonitoring();
    expect(cached.adapter).toBe(mockAdapter);
    expect(registerMonitoringAdapter).toHaveBeenCalledTimes(1);
  });

  it("returns null adapter when none provided", async () => {
    const hasMonitoringAdapter = vi.fn().mockReturnValue(false);
    const getMonitoringAdapter = vi.fn().mockReturnValue(null);

    vi.doMock("@/core/logging/monitoring", () => ({
      registerMonitoringAdapter: vi.fn(),
      unregisterMonitoringAdapter: vi.fn(),
      hasMonitoringAdapter,
      getMonitoringAdapter,
    }));

    const loggerInfo = vi.fn();
    vi.doMock("@/core/logging/logger", () => ({
      logger: {
        info: loggerInfo,
      },
    }));

    const { initMonitoring } = await import("@/core/bootstrap/initMonitoring");
    const result = initMonitoring();

    expect(result.adapter).toBeNull();
    expect(loggerInfo).toHaveBeenCalledWith("Monitoring initialized", {
      active: false,
    });
  });
});
