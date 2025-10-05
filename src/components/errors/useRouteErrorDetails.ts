import { useEffect, useMemo } from "react";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";

import { captureError } from "@/core/logging/monitoring";
import { sanitizeHtml } from "@/core/security/htmlSanitizer";

export const enum RouteErrorCategory {
  NotFound = "not-found",
  Unauthorized = "unauthorized",
  Forbidden = "forbidden",
  RateLimited = "rate-limited",
  Validation = "validation",
  Server = "server",
  Network = "network",
  Maintenance = "maintenance",
  MaxDepthExceeded = "max-depth-exceeded",
  Unknown = "unknown",
}

export interface RouteErrorDetails {
  readonly statusCode?: number;
  readonly description: string;
  readonly error: unknown;
  readonly category: RouteErrorCategory;
}

/**
 * Normalizes data derived from React Router errors for boundary presentation components.
 *
 * @param boundary - Identifier for the boundary invoking the hook.
 * @param fallbackMessage - Message used when the route error lacks one.
 * @returns Memoized description and status metadata for rendering.
 */
export function useRouteErrorDetails(
  boundary: string,
  fallbackMessage: string,
): RouteErrorDetails {
  const error = useRouteError();

  useEffect(() => {
    captureError(error, { boundary });
  }, [boundary, error]);

  const sanitizedFallback = sanitizeHtml(fallbackMessage);

  const { statusCode, description, category } = useMemo(() => {
    if (isRouteErrorResponse(error)) {
      const rawRouteMessage =
        typeof error.data === "object" && error.data && "message" in error.data
          ? String((error.data as { message?: unknown }).message)
          : undefined;
      const routeMessage = rawRouteMessage
        ? sanitizeHtml(rawRouteMessage)
        : undefined;
      const sanitizedStatusText = error.statusText
        ? sanitizeHtml(error.statusText)
        : undefined;
      const category = categorizeStatusCode(error.status, error.data);

      return {
        statusCode: error.status,
        description: routeMessage ?? sanitizedStatusText ?? sanitizedFallback,
        category,
      };
    }

    if (isNetworkError(error)) {
      return {
        statusCode: undefined,
        description: sanitizedFallback,
        category: RouteErrorCategory.Network,
      };
    }

    if (isMaxDepthError(error)) {
      return {
        statusCode: undefined,
        description: sanitizeHtml(error?.message || sanitizedFallback),
        category: RouteErrorCategory.MaxDepthExceeded,
      };
    }

    if (error instanceof Error) {
      return {
        statusCode: undefined,
        description: sanitizeHtml(error.message || sanitizedFallback),
        category: RouteErrorCategory.Unknown,
      };
    }

    return {
      statusCode: undefined,
      description: sanitizedFallback,
      category: RouteErrorCategory.Unknown,
    };
  }, [error, sanitizedFallback]);

  return { statusCode, description, error, category };
}

function categorizeStatusCode(
  status?: number,
  data?: unknown,
): RouteErrorCategory {
  if (!status) {
    return RouteErrorCategory.Unknown;
  }

  if (status === 401) {
    return RouteErrorCategory.Unauthorized;
  }

  if (status === 403) {
    return RouteErrorCategory.Forbidden;
  }

  if (status === 404) {
    return RouteErrorCategory.NotFound;
  }

  if (status === 422) {
    return RouteErrorCategory.Validation;
  }

  if (status === 429) {
    return RouteErrorCategory.RateLimited;
  }

  if (status === 503) {
    if (isMaintenanceResponse(data)) {
      return RouteErrorCategory.Maintenance;
    }
    return RouteErrorCategory.Server;
  }

  if (status >= 500) {
    return RouteErrorCategory.Server;
  }

  return RouteErrorCategory.Unknown;
}

function isNetworkError(error: unknown): boolean {
  if (!error || typeof error !== "object") {
    return false;
  }

  const maybeError = error as { name?: string };
  return maybeError.name === "TypeError";
}

function isMaxDepthError(error: unknown): error is Error {
  if (!(error instanceof Error)) {
    return false;
  }

  return error.message.includes("Maximum update depth exceeded");
}

function isMaintenanceResponse(data: unknown): boolean {
  if (!data || typeof data !== "object") {
    return false;
  }

  const maybeMaintenance = data as { code?: unknown };
  return maybeMaintenance.code === "maintenance";
}
