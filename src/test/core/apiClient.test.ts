import {
  AxiosError,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { ApiResponse } from "@/core/apiClient";
import { withApiClient } from "@/core/apiClient";
import { AppError } from "@/core/errors";
import * as breadcrumbsModule from "@/core/logging/breadcrumbs";
import * as loggerModule from "@/core/logging/logger";

const { logger } = loggerModule;

type RequestMetadata = Record<string, unknown> & {
  requestId?: string;
};

type AdapterFn<T> = (
  config: InternalAxiosRequestConfig & { meta?: RequestMetadata },
) => Promise<AxiosResponse<ApiResponse<T>>>;

type RequestConfigWithMeta = InternalAxiosRequestConfig & {
  meta?: RequestMetadata;
};

describe("apiClient interceptors", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("augments request headers and logs", async () => {
    const instance = withApiClient();

    const debugSpy = vi
      .spyOn(logger, "debug")
      .mockImplementation(() => undefined);
    const breadcrumbSpy = vi.spyOn(breadcrumbsModule, "addBreadcrumb");

    let lastRequestConfig: RequestConfigWithMeta | undefined;
    const adapter = vi.fn<AdapterFn<null>>((config) => {
      lastRequestConfig = config;
      const response: AxiosResponse<ApiResponse<null>> = {
        data: {
          success: true,
          data: null,
          message: "ok",
          error: null,
        } satisfies ApiResponse<null>,
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      };

      return Promise.resolve(response);
    });

    instance.defaults.adapter = adapter;

    await instance.get("/test", { params: { foo: "bar" } });

    expect(adapter).toHaveBeenCalledTimes(1);
    const calledConfig = lastRequestConfig;
    expect(calledConfig).toBeDefined();
    if (!calledConfig) {
      throw new Error("Expected captured request config");
    }
    const requestId =
      typeof calledConfig.meta?.requestId === "string"
        ? calledConfig.meta.requestId
        : undefined;
    expect(requestId).toEqual(expect.any(String));
    expect(calledConfig.headers?.get("Accept")).toBe("application/json");
    expect(calledConfig.headers?.get("Content-Type")).toBe("application/json");
    expect(calledConfig.headers?.get("X-Request-Id")).toBe(requestId);
    expect(debugSpy).toHaveBeenCalledWith(
      "HTTP request",
      expect.objectContaining({
        url: "/test",
        requestId,
        meta: expect.objectContaining({ requestId }) as Record<string, unknown>,
      }),
    );
    expect(breadcrumbSpy).toHaveBeenCalledWith(
      "api:request",
      expect.objectContaining({ url: "/test", requestId }),
    );
  });

  it("logs response metadata and breadcrumbs", async () => {
    const instance = withApiClient();

    const infoSpy = vi
      .spyOn(logger, "info")
      .mockImplementation(() => undefined);
    const breadcrumbSpy = vi.spyOn(breadcrumbsModule, "addBreadcrumb");

    let capturedRequestId: string | undefined;
    const adapter = vi.fn<AdapterFn<{ id: string }>>((config) => {
      const maybeRequestId = config.meta?.requestId;
      capturedRequestId =
        typeof maybeRequestId === "string" ? maybeRequestId : undefined;
      const response: AxiosResponse<ApiResponse<{ id: string }>> = {
        data: {
          success: true,
          data: { id: "123" },
          message: "Created",
          error: null,
        } satisfies ApiResponse<{ id: string }>,
        status: 201,
        statusText: "Created",
        headers: {},
        config,
      };

      return Promise.resolve(response);
    });

    instance.defaults.adapter = adapter;

    await instance.post("/submit");

    expect(infoSpy).toHaveBeenCalledWith(
      "HTTP response",
      expect.objectContaining({
        status: 201,
        requestId: capturedRequestId,
        payload: { id: "123" },
      }),
    );
    expect(breadcrumbSpy).toHaveBeenCalledWith(
      "api:response",
      expect.objectContaining({ status: 201, requestId: capturedRequestId }),
    );
  });

  it("normalizes errors and emits breadcrumbs", async () => {
    const instance = withApiClient();

    const errorSpy = vi
      .spyOn(logger, "error")
      .mockImplementation(() => undefined);
    const breadcrumbSpy = vi.spyOn(breadcrumbsModule, "addBreadcrumb");

    let capturedRequestId: string | undefined;
    const adapter = vi.fn<AdapterFn<never>>((config) => {
      const maybeRequestId = config.meta?.requestId;
      capturedRequestId =
        typeof maybeRequestId === "string" ? maybeRequestId : undefined;

      const response: AxiosResponse<ApiResponse<null>> = {
        data: {
          success: false,
          data: null,
          message: "Internal error",
          error: { code: "SERVER_ERROR" },
        },
        status: 500,
        statusText: "Server Error",
        headers: {},
        config,
      } satisfies AxiosResponse<ApiResponse<null>>;

      return Promise.reject(
        new AxiosError(
          "Request failed",
          AxiosError.ERR_BAD_RESPONSE,
          config,
          undefined,
          response,
        ),
      );
    });

    instance.defaults.adapter = adapter;

    await expect(instance.post("/boom", { foo: "bar" })).rejects.toBeInstanceOf(
      AppError,
    );

    expect(errorSpy).toHaveBeenCalledWith(
      "HTTP error",
      expect.objectContaining({
        message: "Internal error",
        status: 500,
        code: "SERVER_ERROR",
        canceled: false,
        requestId: capturedRequestId,
        details: expect.objectContaining({ code: "SERVER_ERROR" }) as Record<
          string,
          unknown
        >,
        requestPayload: JSON.stringify({ foo: "bar" }),
        responsePayload: expect.objectContaining({
          message: "Internal error",
        }) as Record<string, unknown>,
      }),
    );

    const errorBreadcrumbCalls = breadcrumbSpy.mock.calls.filter(
      ([action]) => action === "api:error",
    );
    expect(errorBreadcrumbCalls).toHaveLength(1);
    const [, errorBreadcrumbContext] = errorBreadcrumbCalls[0] as [
      string,
      Record<string, unknown>,
    ];
    expect(errorBreadcrumbContext).toMatchObject({
      status: 500,
      requestId: capturedRequestId,
      canceled: false,
    });
  });

  it("respects custom client options and meta information", async () => {
    const instance = withApiClient({
      baseURL: "https://api.example.com",
      withCredentials: false,
    });

    const adapter = vi.fn<AdapterFn<null>>((config) => {
      expect(config.baseURL).toBe("https://api.example.com");
      expect(config.withCredentials).toBe(false);
      expect(config.meta).toMatchObject({ correlationId: "123" });
      expect(config.meta?.requestId).toEqual(expect.any(String));

      const response: AxiosResponse<ApiResponse<null>> = {
        data: {
          success: true,
          data: null,
          message: "ok",
          error: null,
        } satisfies ApiResponse<null>,
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      };

      return Promise.resolve(response);
    });

    instance.defaults.adapter = adapter;

    const requestConfig = {
      meta: { correlationId: "123" },
    } as AxiosRequestConfig & { meta: Record<string, unknown> };

    await instance.get("/custom", requestConfig);

    expect(adapter).toHaveBeenCalledTimes(1);
  });

  it("converts outgoing request data and params to snake_case", async () => {
    const instance = withApiClient();

    let capturedConfig: RequestConfigWithMeta | undefined;
    const adapter = vi.fn<AdapterFn<{ id: string }>>((config) => {
      capturedConfig = config;

      const response: AxiosResponse<ApiResponse<{ id: string }>> = {
        data: {
          success: true,
          data: { id: "user-123" },
          message: "Created",
          error: null,
        },
        status: 201,
        statusText: "Created",
        headers: {},
        config,
      } satisfies AxiosResponse<ApiResponse<{ id: string }>>;

      return Promise.resolve(response);
    });

    instance.defaults.adapter = adapter;

    await instance.post(
      "/users",
      {
        firstName: "Jane",
        contactPreferences: {
          acceptsEmail: true,
          acceptsSms: false,
        },
      },
      {
        params: {
          includeMetadata: true,
        },
      },
    );

    expect(adapter).toHaveBeenCalledTimes(1);
    expect(capturedConfig).toBeDefined();
    if (!capturedConfig) {
      throw new Error("Expected request config to be captured");
    }

    const rawData: unknown = capturedConfig.data;
    const parsedData: unknown =
      typeof rawData === "string" ? (JSON.parse(rawData) as unknown) : rawData;
    const normalizedData = parsedData as Record<string, unknown>;

    expect(normalizedData).toEqual({
      first_name: "Jane",
      contact_preferences: {
        accepts_email: true,
        accepts_sms: false,
      },
    });

    const paramsValue: unknown = capturedConfig.params;
    const normalizedParams: Record<string, unknown> | undefined =
      typeof paramsValue === "string"
        ? (JSON.parse(paramsValue) as unknown as Record<string, unknown>)
        : (paramsValue as Record<string, unknown> | undefined);
    expect(normalizedParams).toEqual({ include_metadata: true });
  });

  it("converts successful response payloads to camelCase", async () => {
    const instance = withApiClient();

    const adapter = vi.fn<AdapterFn<{ user_id: string; created_at: string }>>(
      (config) => {
        const response: AxiosResponse<
          ApiResponse<{ user_id: string; created_at: string }>
        > = {
          data: {
            success: true,
            data: {
              user_id: "user-123",
              created_at: "2024-01-01T00:00:00Z",
            },
            message: "ok",
            error: null,
          },
          status: 200,
          statusText: "OK",
          headers: {},
          config,
        } satisfies AxiosResponse<
          ApiResponse<{ user_id: string; created_at: string }>
        >;

        return Promise.resolve(response);
      },
    );

    instance.defaults.adapter = adapter;

    const response =
      await instance.get<ApiResponse<{ userId: string; createdAt: string }>>(
        "/users/user-123",
      );

    const responseData = response.data as ApiResponse<{
      userId: string;
      createdAt: string;
    }>;

    expect(responseData.success).toBe(true);
    expect(responseData.data).toEqual({
      userId: "user-123",
      createdAt: "2024-01-01T00:00:00Z",
    });
  });

  it("retains provided request id metadata", async () => {
    const instance = withApiClient();

    const debugSpy = vi
      .spyOn(logger, "debug")
      .mockImplementation(() => undefined);

    let lastRequestConfig: RequestConfigWithMeta | undefined;
    const adapter = vi.fn<AdapterFn<null>>((config) => {
      lastRequestConfig = config;
      const response: AxiosResponse<ApiResponse<null>> = {
        data: {
          success: true,
          data: null,
          message: "ok",
          error: null,
        },
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      } satisfies AxiosResponse<ApiResponse<null>>;

      return Promise.resolve(response);
    });

    instance.defaults.adapter = adapter;

    const providedRequestId = "test-request-id";

    const requestConfig: AxiosRequestConfig & { meta: RequestMetadata } = {
      meta: { requestId: providedRequestId },
    };

    await instance.get("/explicit", requestConfig);

    const calledConfig = lastRequestConfig;
    expect(calledConfig).toBeDefined();
    if (!calledConfig) {
      throw new Error("Expected captured request config");
    }
    expect(calledConfig.meta?.requestId).toBe(providedRequestId);
    expect(debugSpy).toHaveBeenCalledWith(
      "HTTP request",
      expect.objectContaining({ requestId: providedRequestId }),
    );
  });
});
