import type { AxiosError } from "axios";

/** Shape of the standard API error contract returned by the backend. */
export interface StandardErrorBody {
  success?: boolean;
  message?: string;
  error?: Record<string, unknown> | null;
  data?: unknown;
}

/** Rich error type used across the client to expose HTTP failure details. */
export class AppError extends Error {
  public readonly status?: number;
  public readonly code?: string;
  public readonly details?: unknown;
  public readonly isAppError = true;

  constructor(
    message: string,
    options: { status?: number; code?: string; details?: unknown } = {},
  ) {
    super(message);
    this.name = "AppError";
    this.status = options.status;
    this.code = options.code;
    this.details = options.details;
  }
}

/** Type guard for Axios error responses. */
export function isAxiosError(error: unknown): error is AxiosError {
  return Boolean((error as AxiosError | undefined)?.isAxiosError);
}

/**
 * Convert unknown errors into the unified `AppError` shape for downstream handling.
 *
 * @param error - Any thrown value that might originate from Axios or user code.
 * @returns Normalized `AppError` instance containing status, code, and details.
 */
export function normalizeError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }

  if (isAxiosError(error)) {
    const status = error.response?.status;
    const data = (error.response?.data ?? {}) as StandardErrorBody;
    const code =
      typeof data.error === "object"
        ? (data.error?.code as string | undefined)
        : undefined;
    const message = data.message ?? error.message ?? "Request failed";

    return new AppError(message, {
      status,
      code,
      details: data.error ?? error.response?.data,
    });
  }

  if (error instanceof Error) {
    return new AppError(error.message, {
      details: {
        name: error.name,
        stack: error.stack,
      },
    });
  }

  return new AppError("Unknown error", { details: { error } });
}
