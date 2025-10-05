import { LOG_LEVEL } from "@/core/env";
import { registerGlobalErrorHandlers } from "@/core/logging/globalErrorHandlers";
import { logger, setLogLevel } from "@/core/logging/logger";

let initialized = false;
let cleanup: (() => void) | null = null;

/**
 * Result payload returned when the logger bootstrap completes.
 */
export interface LoggerBootstrapResult {
  readonly cleanup: () => void;
}

/**
 * Configure logger defaults and register global browser error handlers.
 *
 * @returns Object exposing a cleanup function for tearing down handlers.
 */
export function initLogger(): LoggerBootstrapResult {
  if (initialized && cleanup) {
    return { cleanup };
  }

  setLogLevel(LOG_LEVEL);
  cleanup = registerGlobalErrorHandlers();
  initialized = true;

  logger.info("Logger initialized", {
    level: LOG_LEVEL,
  });

  return { cleanup: cleanup ?? (() => undefined) };
}
