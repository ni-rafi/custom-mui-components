import type {
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { AxiosHeaders } from "axios";
import { vi } from "vitest";

/**
 * Build a minimal Axios response object with sensible defaults for tests.
 *
 * @param data - Payload returned by the mocked request.
 * @param overrides - Optional fields overriding the generated response.
 * @returns Axios-style response compatible with client helper expectations.
 */
export function createMockApiResponse<T>(
  data: T,
  overrides: Partial<AxiosResponse<T>> = {},
): AxiosResponse<T> {
  const defaultConfig =
    overrides.config ??
    ({
      headers: new AxiosHeaders(),
      method: "get",
      url: "",
    } as InternalAxiosRequestConfig<T>);

  return {
    data,
    status: overrides.status ?? 200,
    statusText: overrides.statusText ?? "OK",
    headers: overrides.headers ?? {},
    config: defaultConfig,
  };
}

/**
 * Spy on common Axios instance methods to assert HTTP interactions in tests.
 *
 * @param instance - Axios instance under test.
 * @returns Collection of spies and a restore helper.
 */
export function mockApiClient(instance: AxiosInstance) {
  const getSpy = vi.spyOn(instance, "get");
  const postSpy = vi.spyOn(instance, "post");
  const putSpy = vi.spyOn(instance, "put");
  const patchSpy = vi.spyOn(instance, "patch");
  const deleteSpy = vi.spyOn(instance, "delete");

  return {
    getSpy,
    postSpy,
    putSpy,
    patchSpy,
    deleteSpy,
    restore: () => {
      getSpy.mockRestore();
      postSpy.mockRestore();
      putSpy.mockRestore();
      patchSpy.mockRestore();
      deleteSpy.mockRestore();
    },
  };
}
