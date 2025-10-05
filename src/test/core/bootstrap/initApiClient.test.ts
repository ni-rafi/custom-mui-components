import type { AxiosInstance } from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";

describe("initApiClient", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  async function loadModule() {
    const addAxiosInterceptors = vi.fn();
    vi.doMock("supertokens-auth-react/recipe/session", () => ({
      __esModule: true,
      default: {
        addAxiosInterceptors,
      },
    }));

    const loggerInfo = vi.fn();
    vi.doMock("@/core/logging/logger", () => ({
      logger: {
        info: loggerInfo,
      },
    }));

    const mockApiClient = {
      defaults: { baseURL: "http://api.test" },
    } as unknown as AxiosInstance & { defaults: { baseURL: string } };

    vi.doMock("@/core/apiClient", () => ({
      apiClient: mockApiClient,
    }));

    const { initApiClient } = await import("@/core/bootstrap/initApiClient");

    return {
      initApiClient,
      addAxiosInterceptors,
      loggerInfo,
    };
  }

  it("logs initialization and keeps Supertokens Axios interceptor disabled", async () => {
    const { initApiClient, addAxiosInterceptors, loggerInfo } =
      await loadModule();

    const result = initApiClient();

    expect(loggerInfo).toHaveBeenCalledWith("API client initialized", {
      baseURL: "http://api.test",
    });
    expect(addAxiosInterceptors).not.toHaveBeenCalled();

    const customClient = {} as AxiosInstance;
    result.configureClient(customClient);

    expect(addAxiosInterceptors).not.toHaveBeenCalled();
  });

  it("tolerates repeated calls without enabling Axios interceptors", async () => {
    const { initApiClient, addAxiosInterceptors } = await loadModule();

    const { configureClient } = initApiClient();

    const mockApiClient = {} as AxiosInstance;
    expect(() => configureClient(mockApiClient)).not.toThrow();
    expect(() => configureClient(mockApiClient)).not.toThrow();
    expect(addAxiosInterceptors).not.toHaveBeenCalled();
  });
});
