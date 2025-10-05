import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { NotFoundScreen } from "@/routes/components/NotFoundScreen";
import { PATHS } from "@/routes/paths";

describe("NotFoundScreen", () => {
  it("renders heading, description, and navigation link", () => {
    render(
      <MemoryRouter>
        <NotFoundScreen />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: /page not found/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /the page you are looking for no longer exists or has moved/i,
      ),
    ).toBeInTheDocument();

    const link = screen.getByRole("link", { name: /go back home/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", PATHS.root);
  });
});
