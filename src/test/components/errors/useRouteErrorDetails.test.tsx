import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  RouteErrorCategory,
  useRouteErrorDetails,
} from "@/components/errors/useRouteErrorDetails";

vi.mock("@/core/logging/monitoring", () => ({
  captureError: vi.fn(),
}));

interface RouteErrorResponse {
  readonly status: number;
  readonly statusText?: string;
  readonly data?: unknown;
}

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...(actual as Record<string, unknown>),
    useRouteError: vi.fn(),
    isRouteErrorResponse: (error: unknown): error is RouteErrorResponse => {
      return typeof (error as { status?: unknown })?.status === "number";
    },
  };
});

import { useRouteError } from "react-router-dom";

type UseRouteErrorMock = ReturnType<typeof vi.fn>; // helper type so TS infers vi fn signature

const mockUseRouteError = useRouteError as unknown as UseRouteErrorMock;

describe("useRouteErrorDetails()", () => {
  function HookProbe({ fallback }: { fallback: string }) {
    const details = useRouteErrorDetails("TestBoundary", fallback);

    return (
      <div>
        <span data-testid="status">{details.statusCode ?? "none"}</span>
        <span data-testid="description">{details.description}</span>
        <span data-testid="category">{details.category}</span>
      </div>
    );
  }

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("maps 404 responses to not-found category and preserves status code", async () => {
    mockUseRouteError.mockReturnValue({
      status: 404,
      statusText: "Not Found",
      data: { message: "Missing resource" },
    });

    render(<HookProbe fallback="Fallback" />);

    expect((await screen.findByTestId("status")).textContent).toBe("404");
    expect((await screen.findByTestId("description")).textContent).toBe(
      "Missing resource",
    );
    expect((await screen.findByTestId("category")).textContent).toBe(
      RouteErrorCategory.NotFound,
    );
  });

  it("detects maintenance responses based on payload metadata", () => {
    mockUseRouteError.mockReturnValue({
      status: 503,
      statusText: "Service unavailable",
      data: { code: "maintenance" },
    });

    render(<HookProbe fallback="Fallback" />);

    expect(screen.getByTestId("category").textContent).toBe(
      RouteErrorCategory.Maintenance,
    );
  });

  it("returns network category for TypeError failures", () => {
    mockUseRouteError.mockReturnValue(new TypeError("Failed to fetch"));

    render(<HookProbe fallback="Fallback" />);

    expect(screen.getByTestId("category").textContent).toBe(
      RouteErrorCategory.Network,
    );
    expect(screen.getByTestId("status").textContent).toBe("none");
  });

  it("returns max-depth category for React recursion errors", () => {
    mockUseRouteError.mockReturnValue(
      new Error("Maximum update depth exceeded for component X"),
    );

    render(<HookProbe fallback="Fallback" />);

    expect(screen.getByTestId("category").textContent).toBe(
      RouteErrorCategory.MaxDepthExceeded,
    );
  });

  it("maps 401 responses to unauthorized category", () => {
    mockUseRouteError.mockReturnValue({ status: 401, data: {} });

    render(<HookProbe fallback="Fallback" />);

    expect(screen.getByTestId("category").textContent).toBe(
      RouteErrorCategory.Unauthorized,
    );
  });

  it("maps 403 responses to forbidden category", () => {
    mockUseRouteError.mockReturnValue({ status: 403, data: {} });

    render(<HookProbe fallback="Fallback" />);

    expect(screen.getByTestId("category").textContent).toBe(
      RouteErrorCategory.Forbidden,
    );
  });

  it("maps 422 responses to validation category", () => {
    mockUseRouteError.mockReturnValue({
      status: 422,
      data: { message: "Validation failed" },
    });

    render(<HookProbe fallback="Fallback" />);

    expect(screen.getByTestId("category").textContent).toBe(
      RouteErrorCategory.Validation,
    );
  });

  it("maps 429 responses to rate-limited category", () => {
    mockUseRouteError.mockReturnValue({ status: 429, data: {} });

    render(<HookProbe fallback="Fallback" />);

    expect(screen.getByTestId("category").textContent).toBe(
      RouteErrorCategory.RateLimited,
    );
  });

  it("maps >=500 responses without maintenance indicator to server category", () => {
    mockUseRouteError.mockReturnValue({
      status: 504,
      statusText: "Gateway timeout",
    });

    render(<HookProbe fallback="Fallback" />);

    expect(screen.getByTestId("category").textContent).toBe(
      RouteErrorCategory.Server,
    );
  });

  it("falls back to unknown category when error is not recognized", () => {
    mockUseRouteError.mockReturnValue({ unexpected: true });

    render(<HookProbe fallback="Fallback" />);

    expect(screen.getByTestId("category").textContent).toBe(
      RouteErrorCategory.Unknown,
    );
    expect(screen.getByTestId("description").textContent).toBe("Fallback");
  });
});
