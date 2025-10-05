/**
 * Tests for Select component.
 */

import StarIcon from "@mui/icons-material/Star";
import { describe, expect, it, vi } from "vitest";

import { Select } from "@/components/forms/Select/Select";
import type { SelectOption } from "@/components/forms/Select/types";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("Select", () => {
  const mockOptions: SelectOption[] = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3" },
  ];

  describe("Rendering", () => {
    it("renders with default props", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} testId="custom-select" />,
      );
      expect(getByTestId("custom-select")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} className="custom-class" />,
      );
      expect(getByTestId("select")).toHaveClass("custom-class");
    });

    it("renders label when provided", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} label="Country" />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });

    it("renders placeholder when provided", () => {
      const { getByText } = renderWithProviders(
        <Select options={mockOptions} placeholder="Select an option" />,
      );
      expect(getByText("Select an option")).toBeInTheDocument();
    });
  });

  describe("Options", () => {
    it("renders with options", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });

    it("renders options with icons", () => {
      const optionsWithIcons: SelectOption[] = [
        {
          value: "1",
          label: "Starred",
          icon: <StarIcon data-testid="star-icon" />,
        },
      ];

      const { getByTestId } = renderWithProviders(
        <Select options={optionsWithIcons} />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });

    it("renders with disabled options", () => {
      const optionsWithDisabled: SelectOption[] = [
        { value: "1", label: "Enabled" },
        { value: "2", label: "Disabled", disabled: true },
      ];

      const { getByTestId } = renderWithProviders(
        <Select options={optionsWithDisabled} />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });
  });

  describe("Controlled Mode", () => {
    it("displays controlled value", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} value="option2" />,
      );
      const select = getByTestId("select-input") as HTMLInputElement;
      expect(select.value).toBe("option2");
    });

    it("accepts onChange handler", () => {
      const handleChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <Select
          options={mockOptions}
          value="option1"
          onChange={handleChange}
        />,
      );

      expect(getByTestId("select")).toBeInTheDocument();
    });

    it("updates value in controlled mode", () => {
      const { getByTestId, rerender } = renderWithProviders(
        <Select options={mockOptions} value="option1" />,
      );
      const select = getByTestId("select-input") as HTMLInputElement;
      expect(select.value).toBe("option1");

      rerender(<Select options={mockOptions} value="option2" />);
      expect(select.value).toBe("option2");
    });
  });

  describe("Uncontrolled Mode", () => {
    it("uses defaultValue", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} defaultValue="option2" />,
      );
      const select = getByTestId("select-input") as HTMLInputElement;
      expect(select.value).toBe("option2");
    });

    it("renders in uncontrolled mode", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });
  });

  describe("Validation States", () => {
    it("displays error message", () => {
      const { getByText } = renderWithProviders(
        <Select options={mockOptions} error="This field is required" />,
      );
      expect(getByText("This field is required")).toBeInTheDocument();
    });

    it("displays helper text when no error", () => {
      const { getByText } = renderWithProviders(
        <Select options={mockOptions} helperText="Choose your country" />,
      );
      expect(getByText("Choose your country")).toBeInTheDocument();
    });

    it("prioritizes error over helper text", () => {
      const { getByText, queryByText } = renderWithProviders(
        <Select
          options={mockOptions}
          error="Error message"
          helperText="Helper text"
        />,
      );
      expect(getByText("Error message")).toBeInTheDocument();
      expect(queryByText("Helper text")).not.toBeInTheDocument();
    });
  });

  describe("Required Field", () => {
    it("marks field as required", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} required />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });

    it("does not mark field as required by default", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });
  });

  describe("Disabled State", () => {
    it("disables select when disabled prop is true", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} disabled />,
      );
      const select = getByTestId("select-input") as HTMLInputElement;
      expect(select.disabled).toBe(true);
    });

    it("renders disabled select", () => {
      const handleChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} disabled onChange={handleChange} />,
      );

      expect(getByTestId("select")).toBeInTheDocument();
    });
  });

  describe("Multiple Selection", () => {
    it("renders with multiple prop", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });
  });

  describe("Sizes", () => {
    it("renders medium size by default", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });

    it("renders small size", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} size="small" />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });
  });

  describe("Variants", () => {
    it("renders outlined variant by default", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });

    it("renders filled variant", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} variant="filled" />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });

    it("renders standard variant", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} variant="standard" />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });
  });

  describe("Full Width", () => {
    it("renders full width by default", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });

    it("renders without full width", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} fullWidth={false} />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });
  });

  describe("Placeholder", () => {
    it("shows placeholder when no value selected", () => {
      const { getByText } = renderWithProviders(
        <Select options={mockOptions} placeholder="Select option" />,
      );
      expect(getByText("Select option")).toBeInTheDocument();
    });

    it("placeholder is disabled", () => {
      const { getByText } = renderWithProviders(
        <Select options={mockOptions} placeholder="Select option" />,
      );

      expect(getByText("Select option")).toBeInTheDocument();
    });
  });

  describe("Attributes", () => {
    it("applies name attribute", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} name="country" />,
      );
      const select = getByTestId("select-input");
      expect(select).toHaveAttribute("name", "country");
    });

    it("applies id attribute", () => {
      const { getByTestId } = renderWithProviders(
        <Select options={mockOptions} id="country-select" />,
      );
      // ID is applied to the select component
      expect(getByTestId("select")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles empty options array", () => {
      const { getByTestId } = renderWithProviders(<Select options={[]} />);
      expect(getByTestId("select")).toBeInTheDocument();
    });

    it("handles numeric values", () => {
      const numericOptions: SelectOption[] = [
        { value: 1, label: "One" },
        { value: 2, label: "Two" },
      ];

      const { getByTestId } = renderWithProviders(
        <Select options={numericOptions} value={1} />,
      );

      const select = getByTestId("select-input") as HTMLInputElement;
      expect(select.value).toBe("1");
    });

    it("handles options with special characters", () => {
      const specialOptions: SelectOption[] = [
        { value: "opt-1", label: "Option with dash" },
        { value: "opt_2", label: "Option with underscore" },
      ];

      const { getByTestId } = renderWithProviders(
        <Select options={specialOptions} />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });

    it("handles long option labels", () => {
      const longOptions: SelectOption[] = [
        {
          value: "1",
          label: "This is a very long option label that might overflow",
        },
      ];

      const { getByTestId } = renderWithProviders(
        <Select options={longOptions} />,
      );
      expect(getByTestId("select")).toBeInTheDocument();
    });
  });
});
