import type { LogLevel } from "./logging/types";

/** Environment helpers for accessing strongly-typed Vite variables. */
export type Environment = "development" | "test" | "production";

/** Options for retrieving a specific environment variable. */
interface EnvVarOptions {
  /** Fallback value used when the environment entry is undefined. */
  defaultValue?: string;
  /** Whether a missing value should trigger an exception. Defaults to `true`. */
  required?: boolean;
}

const rawEnv = import.meta.env as Record<string, string | undefined>;

const MODE = (rawEnv.MODE ?? "development") as Environment;

export const APP_ENV: Environment = MODE;

export const isDevelopment = APP_ENV === "development";
export const isTest = APP_ENV === "test";
export const isProduction = APP_ENV === "production";

const ALLOWED_LOG_LEVELS: ReadonlySet<LogLevel> = new Set([
  "trace",
  "debug",
  "info",
  "warn",
  "error",
  "fatal",
]);

const ALLOWED_PROTOCOLS = new Set(["http:", "https:"]);

function normalizeBasePath(path: string): string {
  if (path === "") {
    return "/";
  }

  return path.startsWith("/") ? path : `/${path}`;
}

function assertHttpUrl(value: string, key: string): void {
  try {
    const parsed = new URL(value);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      throw new Error();
    }
  } catch (error) {
    throw new Error(
      `Invalid URL for ${key}: ${value}`,
      error instanceof Error ? { cause: error } : undefined,
    );
  }
}

function normalizeLogLevel(level: string): LogLevel {
  const lowered = level.toLowerCase() as LogLevel;
  if (!ALLOWED_LOG_LEVELS.has(lowered)) {
    throw new Error(
      `Invalid log level "${level}". Supported levels: ${Array.from(ALLOWED_LOG_LEVELS).join(", ")}`,
    );
  }

  return lowered;
}

/**
 * Safely read a Vite environment value with optional defaults and validation.
 *
 * @param key - The `VITE_`-prefixed environment variable to read.
 * @param options - Optional behaviour overrides for defaults and requirement.
 * @returns The resolved environment value, or an empty string when not required.
 * @throws Error if the key is required and no value or default is available.
 */
export function getEnvVar(key: string, options: EnvVarOptions = {}): string {
  const { defaultValue, required = true } = options;
  const envValue = rawEnv[key];
  const value = envValue ?? defaultValue;

  if (value === undefined) {
    if (required) {
      throw new Error(`Missing required environment variable: ${key}`);
    }

    return "";
  }

  if (value === "") {
    if (required) {
      throw new Error(`Missing required environment variable: ${key}`);
    }

    return "";
  }

  return value;
}

const resolvedApiBaseUrl = getEnvVar("VITE_API_BASE_URL", {
  defaultValue: isDevelopment || isTest ? "http://localhost:8000" : undefined,
});
assertHttpUrl(resolvedApiBaseUrl, "VITE_API_BASE_URL");
export const API_BASE_URL = resolvedApiBaseUrl;

const resolvedLoggingEndpoint = getEnvVar("VITE_LOGGING_ENDPOINT", {
  required: false,
});
if (resolvedLoggingEndpoint) {
  assertHttpUrl(resolvedLoggingEndpoint, "VITE_LOGGING_ENDPOINT");
}
export const LOGGING_ENDPOINT = resolvedLoggingEndpoint;

const resolvedLogLevel = (
  getEnvVar("VITE_LOG_LEVEL", {
    defaultValue: "info",
    required: false,
  }) || "info"
).toLowerCase();

export const LOG_LEVEL: LogLevel = normalizeLogLevel(resolvedLogLevel);

const resolvedAppName = getEnvVar("VITE_APP_NAME", {
  defaultValue: "OBE Client",
  required: false,
});

export const APP_NAME = resolvedAppName || "OBE Client";

const resolvedSupertokensBasePath = getEnvVar(
  "VITE_SUPERTOKENS_API_BASE_PATH",
  {
    defaultValue: "/auth",
    required: false,
  },
);

export const SUPERTOKENS_API_BASE_PATH = normalizeBasePath(
  resolvedSupertokensBasePath || "/auth",
);

// Tracing configuration
const resolvedEnableTracing = getEnvVar("VITE_ENABLE_TRACING", {
  defaultValue: "false",
  required: false,
});
export const ENABLE_TRACING = resolvedEnableTracing === "true";

export const TRACING_SERVICE_NAME = getEnvVar("VITE_SERVICE_NAME", {
  defaultValue: "obe-frontend",
  required: false,
});

export const OTLP_ENDPOINT = getEnvVar("VITE_OTLP_ENDPOINT", {
  required: false,
});
