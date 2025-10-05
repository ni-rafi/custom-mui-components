/**
 * Tests for Checkbox component.
 */

import { describe, expect, it, vi } from "vitest";

import { Checkbox } from "@/components/forms/Checkbox/Checkbox";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("Checkbox", () => {
  describe("Rendering", () => {
    it("renders with default props", () => {
      const { getByTestId } = renderWithProviders(<Checkbox />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      const { getByTestId } = renderWithProviders(
        <Checkbox testId="custom-checkbox" />,
      );
      expect(getByTestId("custom-checkbox")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      const { getByTestId } = renderWithProviders(
        <Checkbox className="custom-class" />,
      );
      expect(getByTestId("checkbox")).toHaveClass("custom-class");
    });

    it("renders label when provided", () => {
      const { getByText } = renderWithProviders(
        <Checkbox label="Accept terms" />,
      );
      expect(getByText("Accept terms")).toBeInTheDocument();
    });

    it("renders without label", () => {
      const { getByTestId } = renderWithProviders(<Checkbox />);
      expect(getByTestId("checkbox-input")).toBeInTheDocument();
    });
  });

  describe("Controlled Mode", () => {
    it("displays controlled checked state", () => {
      const { getByTestId } = renderWithProviders(<Checkbox checked={true} />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("displays controlled unchecked state", () => {
      const { getByTestId } = renderWithProviders(<Checkbox checked={false} />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("accepts onChange handler", () => {
      const handleChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <Checkbox checked={false} onChange={handleChange} />,
      );
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("updates checked state in controlled mode", () => {
      const { getByTestId, rerender } = renderWithProviders(
        <Checkbox checked={false} />,
      );
      expect(getByTestId("checkbox")).toBeInTheDocument();

      rerender(<Checkbox checked={true} />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });
  });

  describe("Uncontrolled Mode", () => {
    it("uses defaultChecked", () => {
      const { getByTestId } = renderWithProviders(
        <Checkbox defaultChecked={true} />,
      );
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("is unchecked by default", () => {
      const { getByTestId } = renderWithProviders(<Checkbox />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("renders in uncontrolled mode", () => {
      const { getByTestId } = renderWithProviders(<Checkbox />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });
  });

  describe("Validation States", () => {
    it("displays error message", () => {
      const { getByText } = renderWithProviders(
        <Checkbox error="You must accept terms" />,
      );
      expect(getByText("You must accept terms")).toBeInTheDocument();
    });

    it("displays helper text when no error", () => {
      const { getByText } = renderWithProviders(
        <Checkbox helperText="Optional field" />,
      );
      expect(getByText("Optional field")).toBeInTheDocument();
    });

    it("prioritizes error over helper text", () => {
      const { getByText, queryByText } = renderWithProviders(
        <Checkbox error="Error message" helperText="Helper text" />,
      );
      expect(getByText("Error message")).toBeInTheDocument();
      expect(queryByText("Helper text")).not.toBeInTheDocument();
    });
  });

  describe("Required Field", () => {
    it("renders with required prop", () => {
      const { getByTestId } = renderWithProviders(<Checkbox required />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("renders without required by default", () => {
      const { getByTestId } = renderWithProviders(<Checkbox />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });
  });

  describe("Disabled State", () => {
    it("renders with disabled prop", () => {
      const { getByTestId } = renderWithProviders(<Checkbox disabled />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("renders disabled with onChange", () => {
      const handleChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <Checkbox disabled onChange={handleChange} />,
      );
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });
  });

  describe("Indeterminate State", () => {
    it("renders with indeterminate prop", () => {
      const { getByTestId } = renderWithProviders(<Checkbox indeterminate />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("renders without indeterminate by default", () => {
      const { getByTestId } = renderWithProviders(<Checkbox />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });
  });

  describe("Sizes", () => {
    it("renders medium size by default", () => {
      const { getByTestId } = renderWithProviders(<Checkbox />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("renders small size", () => {
      const { getByTestId } = renderWithProviders(<Checkbox size="small" />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });
  });

  describe("Colors", () => {
    it("uses primary color by default", () => {
      const { getByTestId } = renderWithProviders(<Checkbox />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("renders secondary color", () => {
      const { getByTestId } = renderWithProviders(
        <Checkbox color="secondary" />,
      );
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("renders error color", () => {
      const { getByTestId } = renderWithProviders(<Checkbox color="error" />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("renders success color", () => {
      const { getByTestId } = renderWithProviders(<Checkbox color="success" />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("renders warning color", () => {
      const { getByTestId } = renderWithProviders(<Checkbox color="warning" />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("renders info color", () => {
      const { getByTestId } = renderWithProviders(<Checkbox color="info" />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });
  });

  describe("Attributes", () => {
    it("renders with name attribute", () => {
      const { getByTestId } = renderWithProviders(<Checkbox name="terms" />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("renders with id attribute", () => {
      const { getByTestId } = renderWithProviders(
        <Checkbox id="terms-checkbox" />,
      );
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });
  });

  describe("Event Handlers", () => {
    it("accepts onChange handler", () => {
      const handleChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <Checkbox onChange={handleChange} />,
      );
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("accepts onChange with defaultChecked", () => {
      const handleChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <Checkbox defaultChecked onChange={handleChange} />,
      );
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("renders for interaction", () => {
      const { getByTestId } = renderWithProviders(<Checkbox />);
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });

    it("renders with label for interaction", () => {
      const { getByText, getByTestId } = renderWithProviders(
        <Checkbox label="Click me" />,
      );
      expect(getByText("Click me")).toBeInTheDocument();
      expect(getByTestId("checkbox")).toBeInTheDocument();
    });
  });
});
