import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

import App from "@/App";

// Avoid potential store-driven update loops from the theme toggle in tests
vi.mock("@/components/theme/ThemeModeToggle", () => ({
  ThemeModeToggle: () => null,
}));

describe("App component", () => {
  it("renders routed children via the outlet", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<App />}>
            <Route
              index
              element={<div data-testid="child">Child content</div>}
            />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByTestId("child")).toHaveTextContent(
      "Child content",
    );
  });
});
