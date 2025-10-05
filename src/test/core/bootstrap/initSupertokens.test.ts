import { beforeEach, describe, expect, it, vi } from "vitest";

import type { RuntimeConfig } from "@/core/bootstrap/initEnv";

describe("initSupertokens", () => {
  const runtimeConfig: RuntimeConfig = {
    appEnv: "development",
    appName: "Test App",
    apiBaseUrl: "http://api.test",
    logLevel: "info",
    loggingEndpoint: undefined,
    supertokensApiBasePath: "/auth",
  };

  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  async function loadModule() {
    const superTokensInit = vi.fn();
    vi.doMock("supertokens-auth-react", () => ({
      __esModule: true,
      default: {
        init: superTokensInit,
      },
    }));

    interface SessionInitOptions {
      sessionExpiredStatusCode: number;
      autoAddCredentials?: boolean;
      onHandleEvent?: (
        event: { action: string } & Record<string, unknown>,
      ) => void;
    }

    const sessionRecipe = { id: "session-recipe" };
    let capturedSessionConfig: SessionInitOptions | null = null;
    const sessionInit = vi.fn((config: SessionInitOptions) => {
      capturedSessionConfig = config;
      return sessionRecipe;
    });
    const doesSessionExist = vi.fn().mockResolvedValue(true);
    vi.doMock("supertokens-auth-react/recipe/session", () => ({
      __esModule: true,
      default: {
        init: sessionInit,
        doesSessionExist,
      },
    }));

    const addBreadcrumb = vi.fn();
    vi.doMock("@/core/logging/breadcrumbs", () => ({ addBreadcrumb }));

    const logger = {
      info: vi.fn(),
      warn: vi.fn(),
      debug: vi.fn(),
      error: vi.fn(),
    };
    vi.doMock("@/core/logging/logger", () => ({ logger }));

    const { initSupertokens } = await import(
      "@/core/bootstrap/initSupertokens"
    );

    return {
      initSupertokens,
      superTokensInit,
      sessionInit,
      doesSessionExist,
      addBreadcrumb,
      logger,
      sessionRecipe,
      getSessionConfig: () => capturedSessionConfig,
    };
  }

  it("initializes Supertokens once and returns the session helper", async () => {
    const {
      initSupertokens,
      superTokensInit,
      sessionInit,
      doesSessionExist,
      addBreadcrumb,
      logger,
      sessionRecipe,
      getSessionConfig,
    } = await loadModule();

    const result = initSupertokens(runtimeConfig);

    expect(sessionInit).toHaveBeenCalledTimes(1);
    const sessionConfig = getSessionConfig();
    expect(sessionConfig).not.toBeNull();
    expect(sessionConfig?.sessionExpiredStatusCode).toBe(401);
    expect(sessionConfig?.autoAddCredentials).toBe(true);
    expect(typeof sessionConfig?.onHandleEvent).toBe("function");

    const expectedOrigin = window?.location?.origin ?? "http://localhost:5173";

    expect(superTokensInit).toHaveBeenCalledWith({
      appInfo: {
        appName: "Test App",
        apiDomain: "http://api.test",
        apiBasePath: "/auth",
        websiteDomain: expectedOrigin,
        websiteBasePath: "/",
      },
      recipeList: [sessionRecipe],
    });

    // Trigger a subset of event handlers to confirm instrumentation.
    sessionConfig?.onHandleEvent?.({
      action: "UNAUTHORISED",
      sessionExpiredOrRevoked: true,
    });
    expect(addBreadcrumb).toHaveBeenCalledWith("auth:event:unauthorised");
    expect(logger.warn).toHaveBeenCalledWith(
      "Supertokens session unauthorised",
      {
        expiredOrRevoked: true,
      },
    );

    sessionConfig?.onHandleEvent?.({ action: "SESSION_CREATED" });
    expect(logger.info).toHaveBeenCalledWith("Supertokens session created");

    sessionConfig?.onHandleEvent?.({
      action: "API_INVALID_CLAIM",
      claimValidationErrors: [],
    });
    expect(addBreadcrumb).toHaveBeenCalledWith("auth:event:invalid-claim", {
      errors: [],
    });

    await result.doesSessionExist();
    expect(doesSessionExist).toHaveBeenCalledTimes(1);

    // Verify logger info invoked for initialization.
    expect(logger.info).toHaveBeenCalledWith("Supertokens initialized", {
      apiDomain: "http://api.test",
      apiBasePath: "/auth",
    });
  });

  it("instruments remaining session events with breadcrumbs and logging", async () => {
    const { initSupertokens, addBreadcrumb, logger, getSessionConfig } =
      await loadModule();

    initSupertokens(runtimeConfig);

    const sessionConfig = getSessionConfig();
    expect(sessionConfig).not.toBeNull();
    if (!sessionConfig?.onHandleEvent) {
      throw new Error("Expected onHandleEvent to be defined");
    }

    addBreadcrumb.mockClear();
    logger.info.mockClear();
    logger.warn.mockClear();
    logger.debug.mockClear();

    sessionConfig.onHandleEvent({ action: "SIGN_OUT" });
    expect(addBreadcrumb).toHaveBeenCalledWith("auth:event:sign-out");
    expect(logger.info).toHaveBeenCalledWith("Supertokens session signed out");

    sessionConfig.onHandleEvent({ action: "REFRESH_SESSION" });
    expect(addBreadcrumb).toHaveBeenCalledWith("auth:event:refresh");
    expect(logger.debug).toHaveBeenCalledWith("Supertokens session refreshed");

    sessionConfig.onHandleEvent({ action: "ACCESS_TOKEN_PAYLOAD_UPDATED" });
    expect(addBreadcrumb).toHaveBeenCalledWith("auth:event:payload-updated");
    expect(logger.debug).toHaveBeenCalledWith(
      "Supertokens access token payload updated",
    );

    sessionConfig.onHandleEvent({ action: "SESSION_ALREADY_EXISTS" });
    expect(addBreadcrumb).toHaveBeenCalledWith("auth:event:session-existing");
    expect(logger.debug).toHaveBeenCalledWith(
      "Supertokens session already existed",
    );

    sessionConfig.onHandleEvent({ action: "UNKNOWN_EVENT", arbitrary: true });
    expect(logger.debug).toHaveBeenCalledWith("Supertokens event received", {
      action: "UNKNOWN_EVENT",
    });
  });

  it("returns cached result on subsequent invocations without reinitializing", async () => {
    const { initSupertokens, superTokensInit, sessionInit, doesSessionExist } =
      await loadModule();

    initSupertokens(runtimeConfig);
    const second = initSupertokens(runtimeConfig);

    await second.doesSessionExist();
    expect(doesSessionExist).toHaveBeenCalledTimes(1);
    expect(superTokensInit).toHaveBeenCalledTimes(1);
    expect(sessionInit).toHaveBeenCalledTimes(1);
  });
});
