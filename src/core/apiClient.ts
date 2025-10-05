/**
 * Axios instance factory with standardized logging, breadcrumbs, and error normalization.
 */
import axios, {
  AxiosError,
  AxiosHeaders,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosRequestHeaders,
  type AxiosResponse,
} from "axios";

import {
  convertKeysToCamelCase,
  convertKeysToSnakeCase,
  isConvertibleValue,
} from "../utils/caseConversion";
import { API_BASE_URL } from "./env";
import { normalizeError } from "./errors";
import { addBreadcrumb } from "./logging/breadcrumbs";
import { logger } from "./logging/logger";

// Optional tracing integration (loaded dynamically)
let getTraceContext: (() => { traceId: string; spanId: string } | null) | null =
  null;
let createTraceparent:
  | ((traceId: string, spanId: string, sampled?: boolean) => string)
  | null = null;

// Lazy load tracing context
void import("./tracing/context")
  .then((module) => {
    getTraceContext = module.getTraceContext;
    createTraceparent = module.createTraceparent;
  })
  .catch(() => {
    // Tracing not available
  });

/** Options when constructing a shared Axios client. */
export interface ApiClientOptions {
  /** Base URL used for requests (defaults to `API_BASE_URL`). */
  baseURL?: string;
  /** Whether requests should include credentials. Defaults to `true`. */
  withCredentials?: boolean;
}

/** Wrapper around API responses following the backend `StandardResponse` contract. */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  error?: Record<string, unknown> | null;
}

type RequestMetadata = Record<string, unknown> & { requestId?: string };

type RequestConfig = Omit<AxiosRequestConfig, "data" | "params"> & {
  data?: unknown;
  params?: unknown;
  meta?: RequestMetadata;
};

function createRequestId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function resolveRequestId(config: RequestConfig): string {
  const existing = config.meta?.requestId;

  if (existing) {
    return existing;
  }

  const generated = createRequestId();
  config.meta = {
    ...config.meta,
    requestId: generated,
  } satisfies RequestMetadata;
  return generated;
}

function getRequestId(config: RequestConfig): string | undefined {
  return config.meta?.requestId;
}

type ResponseInterceptor = <T>(
  response: AxiosResponse<ApiResponse<T>>,
) => AxiosResponse<ApiResponse<T>>;

type ErrorInterceptor = (error: AxiosError) => never;

/**
 * Create an Axios instance that applies request/response interceptors for observability.
 */
function createInstance(options: ApiClientOptions = {}): AxiosInstance {
  const instance = axios.create({
    baseURL: options.baseURL ?? API_BASE_URL,
    withCredentials: true,
    ...options,
  });

  instance.interceptors.request.use((config) => {
    const requestConfig = config as RequestConfig;
    const requestId = resolveRequestId(requestConfig);

    const headers = AxiosHeaders.from(
      requestConfig.headers as AxiosHeaders | AxiosRequestHeaders | undefined,
    );
    headers.set("Accept", "application/json");
    headers.set("Content-Type", "application/json");

    if (!headers.has("X-Request-Id")) {
      headers.set("X-Request-Id", requestId);
    }

    // Add trace context header if tracing is available
    if (getTraceContext && createTraceparent) {
      const traceCtx = getTraceContext();
      if (traceCtx) {
        const traceparent = createTraceparent(
          traceCtx.traceId,
          traceCtx.spanId,
        );
        headers.set("traceparent", traceparent);
      }
    }

    requestConfig.headers = headers;

    if (isConvertibleValue(requestConfig.data)) {
      const originalData: unknown = requestConfig.data;
      const convertedData = convertKeysToSnakeCase(originalData);
      requestConfig.data = convertedData;
    }

    if (isConvertibleValue(requestConfig.params)) {
      const originalParams: unknown = requestConfig.params;
      const convertedParams = convertKeysToSnakeCase(originalParams);
      requestConfig.params = convertedParams;
    }

    logger.debug("HTTP request", {
      requestId,
      method: requestConfig.method,
      url: requestConfig.url,
      params: requestConfig.params,
      payload: requestConfig.data,
      meta: requestConfig.meta,
    });

    addBreadcrumb("api:request", {
      requestId,
      method: requestConfig.method,
      url: requestConfig.url,
    });

    return config;
  });

  const onResponse: ResponseInterceptor = (response) => {
    const { config, status, data } = response;
    const requestConfig = config as RequestConfig;
    const requestId =
      getRequestId(requestConfig) ?? resolveRequestId(requestConfig);

    if (isConvertibleValue(data)) {
      const originalPayload: unknown = data;
      const convertedPayload = convertKeysToCamelCase(originalPayload);
      response.data = convertedPayload as typeof response.data;
    }

    logger.info("HTTP response", {
      requestId,
      method: requestConfig.method,
      url: requestConfig.url,
      status,
      success: response.data.success,
      payload: response.data.data,
    });

    addBreadcrumb("api:response", {
      requestId,
      method: requestConfig.method,
      url: requestConfig.url,
      status,
      success: response.data.success,
    });

    return response;
  };

  const onError: ErrorInterceptor = (error) => {
    const normalized = normalizeError(error);
    const requestConfig = (error.config ?? {}) as RequestConfig;
    const requestId =
      error.config !== undefined
        ? (getRequestId(requestConfig) ?? resolveRequestId(requestConfig))
        : undefined;
    const canceled = error.code === AxiosError.ERR_CANCELED;

    if (error.config) {
      addBreadcrumb("api:error", {
        requestId,
        method: error.config.method,
        url: error.config.url,
        status: error.response?.status,
        canceled,
      });
    }

    logger.error("HTTP error", {
      requestId,
      message: normalized.message,
      status: normalized.status,
      code: normalized.code,
      details: normalized.details,
      canceled,
      requestPayload: requestConfig.data,
      responsePayload: error.response?.data,
    });

    throw normalized;
  };

  instance.interceptors.response.use(onResponse, onError);

  return instance;
}

/** Shared singleton Axios instance targeting the configured backend. */
export const apiClient = createInstance();

/**
 * Create a new Axios instance with custom overrides while preserving shared interceptors.
 */
export function withApiClient(
  customOptions: ApiClientOptions = {},
): AxiosInstance {
  return createInstance(customOptions);
}
