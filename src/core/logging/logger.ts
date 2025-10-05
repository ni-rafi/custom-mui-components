/**
 * Structured logging utilities with iconography, JSON payloads, and remote dispatch support.
 */
import { APP_ENV, LOG_LEVEL, LOGGING_ENDPOINT } from "../env";
import type { LogContext, LogEntry, LogLevel } from "./types";

/** Relative log severity used for filtering. */
const levelWeights: Record<LogLevel, number> = {
  trace: 10,
  debug: 20,
  info: 30,
  warn: 40,
  error: 50,
  fatal: 60,
};

/** Emoji glyphs associated with each log level for readable console output. */
const levelIcons: Record<LogLevel, string> = {
  trace: "🔍",
  debug: "🛠️",
  info: "ℹ️",
  warn: "⚠️",
  error: "❌",
  fatal: "💥",
};

const validLevels = Object.keys(levelWeights) as LogLevel[];

let currentLevel: LogLevel = validLevels.includes(LOG_LEVEL)
  ? LOG_LEVEL
  : "info";

const listeners = new Set<(entry: LogEntry) => void>();

function shouldLog(level: LogLevel): boolean {
  return levelWeights[level] >= levelWeights[currentLevel];
}

type SerializableObject = Record<string, unknown>;

/** Convert values (including Errors) into JSON-serializable structures. */
function serialize(value: unknown): unknown {
  if (value instanceof Error) {
    const { name, message, stack } = value;
    const valueRecord = value as unknown as Record<string, unknown>;
    const extras = Object.getOwnPropertyNames(
      valueRecord,
    ).reduce<SerializableObject>((acc, key) => {
      if (key === "name" || key === "message" || key === "stack") {
        return acc;
      }
      acc[key] = serialize(valueRecord[key]);
      return acc;
    }, {});

    return {
      name,
      message,
      stack,
      extras,
    };
  }

  if (Array.isArray(value)) {
    return value.map(serialize);
  }

  if (typeof value === "object" && value !== null) {
    return Object.entries(value).reduce<Record<string, unknown>>(
      (acc, [key, val]) => {
        acc[key] = serialize(val);
        return acc;
      },
      {},
    );
  }

  return value;
}

/** Create a normalized log entry payload for downstream subscribers. */
function createEntry(
  level: LogLevel,
  message: string,
  context?: LogContext,
): LogEntry {
  return {
    level,
    message,
    context: context ? (serialize(context) as LogContext) : undefined,
    timestamp: new Date().toISOString(),
    sessionId: getSessionId(),
    icon: levelIcons[level],
  };
}

function getSessionId(): string | undefined {
  try {
    return window?.sessionStorage?.getItem("session_id") ?? undefined;
  } catch (error) {
    void error;
    return undefined;
  }
}

function notify(entry: LogEntry): void {
  listeners.forEach((listener) => {
    try {
      listener(entry);
    } catch (listenerError) {
      console.error("Logging listener failed", listenerError);
    }
  });
}

async function sendToRemote(entry: LogEntry): Promise<void> {
  if (!LOGGING_ENDPOINT) {
    return;
  }

  try {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.sendBeacon === "function"
    ) {
      const payload = new Blob([JSON.stringify(entry)], {
        type: "application/json",
      });
      const sent = navigator.sendBeacon(LOGGING_ENDPOINT, payload);
      if (sent) {
        return;
      }
    }

    await fetch(LOGGING_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
      keepalive: APP_ENV === "production",
    });
  } catch (error) {
    if (APP_ENV !== "production") {
      console.warn("Failed to send log entry", error);
    }
  }
}

function emit(
  level: LogLevel,
  message: string,
  context?: LogContext,
): LogEntry | undefined {
  if (!shouldLog(level)) {
    return undefined;
  }

  const entry = createEntry(level, message, context);

  const payload = JSON.stringify(entry);
  const consoleMethod = getConsoleMethod(level);
  const icon = entry.icon ? `${entry.icon} ` : "";
  consoleMethod(`${icon}${payload}`, context);

  notify(entry);
  void sendToRemote(entry);

  return entry;
}

function getConsoleMethod(level: LogLevel): (...args: unknown[]) => void {
  switch (level) {
    case "trace":
      return console.trace.bind(console);
    case "debug":
      return console.debug.bind(console);
    case "info":
      return console.info.bind(console);
    case "warn":
      return console.warn.bind(console);
    case "error":
    case "fatal":
      return console.error.bind(console);
    default:
      return console.log.bind(console);
  }
}

/** Update the minimum log level that will be emitted to subscribers. */
export function setLogLevel(level: LogLevel): void {
  currentLevel = level;
}

/**
 * Listen for new log entries.
 *
 * @param listener - Callback invoked for every emitted entry.
 * @returns Function that removes the subscription.
 */
export function subscribe(listener: (entry: LogEntry) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Emit a log entry for the given level, returning the payload if it was recorded. */
export function log(
  level: LogLevel,
  message: string,
  context?: LogContext,
): LogEntry | undefined {
  return emit(level, message, context);
}

/**
 * Convenience API for emitting typed logs and subscribing to new entries.
 */
export const logger = {
  trace: (message: string, context?: LogContext) =>
    emit("trace", message, context),
  debug: (message: string, context?: LogContext) =>
    emit("debug", message, context),
  info: (message: string, context?: LogContext) =>
    emit("info", message, context),
  warn: (message: string, context?: LogContext) =>
    emit("warn", message, context),
  error: (message: string, context?: LogContext) =>
    emit("error", message, context),
  fatal: (message: string, context?: LogContext) =>
    emit("fatal", message, context),
  log,
  subscribe,
  setLogLevel,
};
