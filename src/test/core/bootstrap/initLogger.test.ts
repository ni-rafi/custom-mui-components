import { beforeEach, describe, expect, it, vi } from "vitest";

describe("initLogger", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it("sets the log level and registers global handlers once", async () => {
    const cleanup = vi.fn();

    vi.doMock("@/core/logging/logger", () => ({
      logger: {
        info: vi.fn(),
      },
      setLogLevel: vi.fn(),
    }));

    vi.doMock("@/core/logging/globalErrorHandlers", () => ({
      registerGlobalErrorHandlers: vi.fn(() => cleanup),
    }));

    const { initLogger } = await import("@/core/bootstrap/initLogger");

    const result = initLogger();
    expect(result.cleanup).toBe(cleanup);

    const { setLogLevel } = await import("@/core/logging/logger");
    const { registerGlobalErrorHandlers } = await import(
      "@/core/logging/globalErrorHandlers"
    );

    expect(setLogLevel).toHaveBeenCalledTimes(1);
    expect(registerGlobalErrorHandlers).toHaveBeenCalledTimes(1);

    const again = initLogger();
    expect(again.cleanup).toBe(cleanup);
    expect(setLogLevel).toHaveBeenCalledTimes(1);
    expect(registerGlobalErrorHandlers).toHaveBeenCalledTimes(1);
  });
});
