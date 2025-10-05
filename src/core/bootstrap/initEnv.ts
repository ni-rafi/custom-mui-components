import {
  API_BASE_URL,
  APP_ENV,
  APP_NAME,
  LOG_LEVEL,
  LOGGING_ENDPOINT,
  SUPERTOKENS_API_BASE_PATH,
} from "@/core/env";

export interface RuntimeConfig {
  readonly appEnv: typeof APP_ENV;
  readonly appName: string;
  readonly apiBaseUrl: string;
  readonly logLevel: typeof LOG_LEVEL;
  readonly loggingEndpoint: string | undefined;
  readonly supertokensApiBasePath: string;
}

let cachedConfig: RuntimeConfig | null = null;

export function initEnv(): RuntimeConfig {
  if (cachedConfig) {
    return cachedConfig;
  }

  cachedConfig = {
    appEnv: APP_ENV,
    appName: APP_NAME,
    apiBaseUrl: API_BASE_URL,
    logLevel: LOG_LEVEL,
    loggingEndpoint: LOGGING_ENDPOINT || undefined,
    supertokensApiBasePath: SUPERTOKENS_API_BASE_PATH,
  } satisfies RuntimeConfig;

  return cachedConfig;
}
