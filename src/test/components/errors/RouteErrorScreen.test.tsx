import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { RouteErrorAction } from "@/components/errors/RouteErrorScreen";
import { RouteErrorScreen } from "@/components/errors/RouteErrorScreen";
import { RouteErrorCategory } from "@/components/errors/useRouteErrorDetails";

function renderScreen(
  overrides: Partial<Parameters<typeof RouteErrorScreen>[0]> = {},
) {
  return render(
    <RouteErrorScreen
      title="Something happened"
      description="An unexpected issue occurred"
      statusCode={500}
      category={RouteErrorCategory.Server}
      primaryAction={{
        label: "Retry",
        onClick: vi.fn<RouteErrorAction["onClick"]>(),
      }}
      secondaryAction={{
        label: "Home",
        onClick: vi.fn<RouteErrorAction["onClick"]>(),
      }}
      {...overrides}
    />,
  );
}

describe("RouteErrorScreen", () => {
  it("renders the provided title, description, and actions", () => {
    renderScreen();

    expect(
      screen.getByRole("heading", { name: "Something happened" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("An unexpected issue occurred"),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Home" })).toBeInTheDocument();
  });

  it("renders the status code when provided", () => {
    renderScreen({ statusCode: 422 });

    expect(screen.getByText(/Error 422/i)).toBeInTheDocument();
  });

  it("switches icon palette based on error category", () => {
    renderScreen({ category: RouteErrorCategory.Maintenance });

    const iconAvatar = screen.getByTestId("route-error-icon");
    expect(iconAvatar).toHaveAttribute(
      "data-category",
      RouteErrorCategory.Maintenance,
    );
  });

  it("omits secondary action when not provided", () => {
    renderScreen({ secondaryAction: undefined });

    expect(
      screen.queryByRole("button", { name: "Home" }),
    ).not.toBeInTheDocument();
  });
});
