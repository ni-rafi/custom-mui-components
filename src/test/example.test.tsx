import "@testing-library/jest-dom";

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

// A simple component to test
function HelloWorld() {
  return <h1>Hello, World!</h1>;
}

describe("Example Test Suite", () => {
  it("renders hello world", () => {
    render(<HelloWorld />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent("Hello, World!");
  });

  it("basic math test", () => {
    expect(1 + 1).toBe(2);
  });
});
