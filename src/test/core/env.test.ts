import { afterEach, describe, expect, it, vi } from "vitest";

type EnvOverrides = Record<string, string | undefined>;

const DEFAULT_ENV: EnvOverrides = {
  MODE: "test",
  VITE_API_BASE_URL: "http://localhost:8000",
  VITE_LOG_LEVEL: "info",
};

function resetStubbedEnv(): void {
  vi.unstubAllEnvs();
}

async function loadEnv(overrides: EnvOverrides = {}) {
  resetStubbedEnv();
  vi.resetModules();

  const finalEnv = { ...DEFAULT_ENV, ...overrides } satisfies EnvOverrides;

  for (const [key, value] of Object.entries(finalEnv)) {
    if (value !== undefined) {
      vi.stubEnv(key, value);
    }
  }

  return import("@/core/env");
}

afterEach(() => {
  resetStubbedEnv();
  vi.resetModules();
});

describe("env helpers", () => {
  it("returns required variables when present", async () => {
    const { getEnvVar } = await loadEnv();
    expect(getEnvVar("MODE")).toBe("test");
  });

  it("throws when required variables are missing", async () => {
    const { getEnvVar } = await loadEnv();
    expect(() => getEnvVar("NON_EXISTENT_REQUIRED")).toThrowError(
      "Missing required environment variable: NON_EXISTENT_REQUIRED",
    );
  });

  it("returns default value when provided", async () => {
    const { getEnvVar } = await loadEnv();
    const value = getEnvVar("NON_EXISTENT_OPTIONAL", {
      defaultValue: "fallback",
      required: false,
    });
    expect(value).toBe("fallback");
  });

  it("returns empty string when optional variable is missing", async () => {
    const { getEnvVar } = await loadEnv();
    expect(getEnvVar("NON_EXISTENT_OPTIONAL_EMPTY", { required: false })).toBe(
      "",
    );
  });

  it("exposes convenience flags based on MODE", async () => {
    const env = await loadEnv();
    expect(env.isTest).toBe(true);
    expect(env.isDevelopment).toBe(false);
    expect(env.isProduction).toBe(false);
  });

  it("provides defaults for API base URL and log level during tests", async () => {
    const env = await loadEnv();
    expect(env.API_BASE_URL).toBe("http://localhost:8000");
    expect(env.LOG_LEVEL).toBe("info");
  });

  it("allows omitting the optional logging endpoint", async () => {
    const env = await loadEnv({ VITE_LOGGING_ENDPOINT: undefined });
    expect(env.LOGGING_ENDPOINT).toBe("");
  });

  it("validates HTTP URLs for the API base", async () => {
    await expect(
      loadEnv({ VITE_API_BASE_URL: "ftp://invalid.example.com" }),
    ).rejects.toThrow(
      "Invalid URL for VITE_API_BASE_URL: ftp://invalid.example.com",
    );
  });

  it("validates allowed log levels", async () => {
    await expect(loadEnv({ VITE_LOG_LEVEL: "verbose" })).rejects.toThrow(
      'Invalid log level "verbose". Supported levels: trace, debug, info, warn, error, fatal',
    );
  });
});
