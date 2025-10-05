import type { AxiosResponse } from "axios";
import { AxiosError } from "axios";
import { describe, expect, it } from "vitest";

import { AppError, normalizeError } from "@/core/errors";

describe("normalizeError", () => {
  it("returns AppError instances unchanged", () => {
    const appError = new AppError("Existing error", { status: 400 });
    const result = normalizeError(appError);
    expect(result).toBe(appError);
  });

  it("maps Axios errors to AppError with status and code", () => {
    const response = {
      status: 422,
      config: {} as AxiosResponse["config"],
      headers: {},
      statusText: "Unprocessable Entity",
      data: {
        success: false,
        message: "Validation failed",
        error: { code: "VALIDATION_ERROR" },
      },
    } as AxiosResponse;

    const axiosError = new AxiosError(
      "Response error",
      "ERR_BAD_RESPONSE",
      response.config,
      {},
      response,
    );
    const normalized = normalizeError(axiosError);

    expect(normalized).toBeInstanceOf(AppError);
    expect(normalized.message).toBe("Validation failed");
    expect(normalized.status).toBe(422);
    expect(normalized.code).toBe("VALIDATION_ERROR");
  });

  it("wraps generic errors in AppError with details", () => {
    const genericError = new Error("Generic failure");
    const normalized = normalizeError(genericError);

    expect(normalized).toBeInstanceOf(AppError);
    expect(normalized.message).toBe("Generic failure");
    expect(normalized.details).toMatchObject({ name: "Error" });
  });

  it("wraps unknown values in AppError with fallback message", () => {
    const normalized = normalizeError("random failure");
    expect(normalized).toBeInstanceOf(AppError);
    expect(normalized.message).toBe("Unknown error");
    expect(normalized.details).toMatchObject({ error: "random failure" });
  });
});
