import type { RouterProviderProps } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { initCore as InitCoreType } from "@/core/bootstrap";
import type { RuntimeConfig } from "@/core/bootstrap/initEnv";

interface LoadInitCoreResult {
  initCore: typeof InitCoreType;
  initEnv: ReturnType<typeof vi.fn>;
  initLogger: ReturnType<typeof vi.fn>;
  initMonitoring: ReturnType<typeof vi.fn>;
  initSupertokens: ReturnType<typeof vi.fn>;
  initApiClient: ReturnType<typeof vi.fn>;
  initRouter: ReturnType<typeof vi.fn>;
  configureClient: ReturnType<typeof vi.fn>;
  doesSessionExist: ReturnType<typeof vi.fn>;
  router: RouterProviderProps["router"];
  mockConfig: RuntimeConfig;
}

beforeEach(() => {
  vi.resetModules();
  vi.clearAllMocks();
});

async function loadInitCore(): Promise<LoadInitCoreResult> {
  const mockConfig: RuntimeConfig = {
    appEnv: "development",
    appName: "Test App",
    apiBaseUrl: "http://api.test",
    logLevel: "info",
    loggingEndpoint: undefined,
    supertokensApiBasePath: "/auth",
  };

  const initEnv = vi.fn().mockReturnValue(mockConfig);
  const initLogger = vi.fn();
  const initMonitoring = vi.fn();
  const doesSessionExist = vi.fn();
  const initSupertokens = vi.fn().mockReturnValue({ doesSessionExist });
  const configureClient = vi.fn();
  const initApiClient = vi.fn().mockReturnValue({ configureClient });
  const router = { id: "router" } as unknown as RouterProviderProps["router"];
  const initRouter = vi.fn().mockReturnValue({ router });

  vi.doMock("@/core/bootstrap/initEnv", () => ({ initEnv }));
  vi.doMock("@/core/bootstrap/initLogger", () => ({ initLogger }));
  vi.doMock("@/core/bootstrap/initMonitoring", () => ({ initMonitoring }));
  vi.doMock("@/core/bootstrap/initSupertokens", () => ({ initSupertokens }));
  vi.doMock("@/core/bootstrap/initApiClient", () => ({ initApiClient }));
  vi.doMock("@/core/bootstrap/initRouter", () => ({ initRouter }));

  const { initCore } = await import("@/core/bootstrap");

  return {
    initCore,
    initEnv,
    initLogger,
    initMonitoring,
    initSupertokens,
    initApiClient,
    initRouter,
    configureClient,
    doesSessionExist,
    router,
    mockConfig,
  } satisfies LoadInitCoreResult;
}

describe("initCore", () => {
  it("initializes dependencies once and caches the result", async () => {
    const {
      initCore,
      initEnv,
      initLogger,
      initMonitoring,
      initSupertokens,
      initApiClient,
      initRouter,
      configureClient,
      doesSessionExist,
      router,
      mockConfig,
    } = await loadInitCore();

    const result = initCore();

    expect(initEnv).toHaveBeenCalledTimes(1);
    expect(initLogger).toHaveBeenCalledTimes(1);
    expect(initMonitoring).toHaveBeenCalledWith(undefined);
    expect(initSupertokens).toHaveBeenCalledWith(mockConfig);
    expect(initApiClient).toHaveBeenCalledTimes(1);
    expect(initRouter).toHaveBeenCalledTimes(1);

    expect(result.config).toBe(mockConfig);
    expect(result.router).toBe(router);
    expect(result.doesSessionExist).toBe(doesSessionExist);
    expect(result.configureApiClient).toBe(configureClient);

    const second = initCore();

    expect(second).toBe(result);
    expect(initEnv).toHaveBeenCalledTimes(1);
    expect(initLogger).toHaveBeenCalledTimes(1);
    expect(initMonitoring).toHaveBeenCalledTimes(1);
    expect(initSupertokens).toHaveBeenCalledTimes(1);
    expect(initApiClient).toHaveBeenCalledTimes(1);
    expect(initRouter).toHaveBeenCalledTimes(1);
  });

  it("forwards options to monitoring and router initializers", async () => {
    const { initCore, initMonitoring, initRouter } = await loadInitCore();

    const monitoringOptions = {
      adapter: {
        captureLog: vi.fn(),
        captureError: vi.fn(),
        captureBreadcrumbs: vi.fn(),
      },
    };

    const routerOptions = {
      createRouter: vi.fn(
        () =>
          ({ id: "custom-router" }) as unknown as RouterProviderProps["router"],
      ),
    };

    initCore({ monitoring: monitoringOptions, router: routerOptions });

    expect(initMonitoring).toHaveBeenCalledWith(monitoringOptions);
    expect(initRouter).toHaveBeenCalledWith(routerOptions);
  });
});
