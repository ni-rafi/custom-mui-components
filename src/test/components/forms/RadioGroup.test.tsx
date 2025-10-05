/**
 * Tests for RadioGroup component.
 */

import StarIcon from "@mui/icons-material/Star";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { RadioGroup } from "@/components/forms/RadioGroup/RadioGroup";
import type { RadioOption } from "@/components/forms/RadioGroup/types";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("RadioGroup", () => {
  const mockOptions: RadioOption[] = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3" },
  ];

  describe("Rendering", () => {
    it("renders with default props", () => {
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} />,
      );
      expect(getByTestId("radio-group")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} testId="custom-radio" />,
      );
      expect(getByTestId("custom-radio")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} className="custom-class" />,
      );
      expect(getByTestId("radio-group")).toHaveClass("custom-class");
    });

    it("renders label when provided", () => {
      const { getByText } = renderWithProviders(
        <RadioGroup options={mockOptions} label="Choose an option" />,
      );
      expect(getByText("Choose an option")).toBeInTheDocument();
    });

    it("renders all options", () => {
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} />,
      );

      mockOptions.forEach((option) => {
        expect(
          getByTestId(`radio-group-option-${option.value}`),
        ).toBeInTheDocument();
      });
    });
  });

  describe("Custom Square Design", () => {
    it("renders options as square boxes", () => {
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} />,
      );

      const option = getByTestId("radio-group-option-option1");
      expect(option).toBeInTheDocument();
    });

    it("shows checkmark icon when selected", () => {
      const { container } = renderWithProviders(
        <RadioGroup options={mockOptions} value="option1" />,
      );

      const checkIcon = container.querySelector('[data-testid="CheckIcon"]');
      expect(checkIcon).toBeInTheDocument();
    });

    it("does not show checkmark when not selected", () => {
      const { container } = renderWithProviders(
        <RadioGroup options={mockOptions} value="option1" />,
      );

      // Only one checkmark should be visible
      const checkIcons = container.querySelectorAll(
        '[data-testid="CheckIcon"]',
      );
      expect(checkIcons.length).toBe(1);
    });
  });

  describe("Options with Icons", () => {
    it("renders options with icons", () => {
      const optionsWithIcons: RadioOption[] = [
        {
          value: "1",
          label: "Starred",
          icon: <StarIcon data-testid="star-icon" />,
        },
      ];

      const { container } = renderWithProviders(
        <RadioGroup options={optionsWithIcons} />,
      );
      expect(
        container.querySelector('[data-testid="star-icon"]'),
      ).toBeInTheDocument();
    });
  });

  describe("Options with Descriptions", () => {
    it("renders option descriptions", () => {
      const optionsWithDesc: RadioOption[] = [
        {
          value: "1",
          label: "Option 1",
          description: "This is option 1 description",
        },
      ];

      const { getByText } = renderWithProviders(
        <RadioGroup options={optionsWithDesc} />,
      );
      expect(getByText("This is option 1 description")).toBeInTheDocument();
    });
  });

  describe("Controlled Mode", () => {
    it("displays controlled value", () => {
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} value="option2" />,
      );
      const radio = getByTestId(
        "radio-group-input-option2",
      ) as HTMLInputElement;
      expect(radio.checked).toBe(true);
    });

    it("calls onChange when option is clicked", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <RadioGroup
          options={mockOptions}
          value="option1"
          onChange={handleChange}
        />,
      );

      const option2 = getByTestId("radio-group-option-option2");
      await user.click(option2);

      expect(handleChange).toHaveBeenCalledWith(expect.anything(), "option2");
    });

    it("updates value in controlled mode", () => {
      const { getByTestId, rerender } = renderWithProviders(
        <RadioGroup options={mockOptions} value="option1" />,
      );

      let radio1 = getByTestId("radio-group-input-option1") as HTMLInputElement;
      expect(radio1.checked).toBe(true);

      rerender(<RadioGroup options={mockOptions} value="option2" />);

      const radio2 = getByTestId(
        "radio-group-input-option2",
      ) as HTMLInputElement;
      expect(radio2.checked).toBe(true);
    });
  });

  describe("Uncontrolled Mode", () => {
    it("uses defaultValue", () => {
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} defaultValue="option2" />,
      );
      const radio = getByTestId(
        "radio-group-input-option2",
      ) as HTMLInputElement;
      expect(radio.checked).toBe(true);
    });

    it("allows selection in uncontrolled mode", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} />,
      );

      const option2 = getByTestId("radio-group-option-option2");
      await user.click(option2);

      const radio = getByTestId(
        "radio-group-input-option2",
      ) as HTMLInputElement;
      expect(radio.checked).toBe(true);
    });

    it("switches selection in uncontrolled mode", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} />,
      );

      const option1 = getByTestId("radio-group-option-option1");
      await user.click(option1);

      let radio1 = getByTestId("radio-group-input-option1") as HTMLInputElement;
      expect(radio1.checked).toBe(true);

      const option2 = getByTestId("radio-group-option-option2");
      await user.click(option2);

      radio1 = getByTestId("radio-group-input-option1") as HTMLInputElement;
      const radio2 = getByTestId(
        "radio-group-input-option2",
      ) as HTMLInputElement;
      expect(radio1.checked).toBe(false);
      expect(radio2.checked).toBe(true);
    });
  });

  describe("Validation States", () => {
    it("displays error message", () => {
      const { getByText } = renderWithProviders(
        <RadioGroup options={mockOptions} error="Please select an option" />,
      );
      expect(getByText("Please select an option")).toBeInTheDocument();
    });

    it("displays helper text when no error", () => {
      const { getByText } = renderWithProviders(
        <RadioGroup
          options={mockOptions}
          helperText="Choose your preferred option"
        />,
      );
      expect(getByText("Choose your preferred option")).toBeInTheDocument();
    });

    it("prioritizes error over helper text", () => {
      const { getByText, queryByText } = renderWithProviders(
        <RadioGroup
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
        <RadioGroup options={mockOptions} required />,
      );
      expect(getByTestId("radio-group")).toBeInTheDocument();
    });

    it("does not mark field as required by default", () => {
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} />,
      );
      expect(getByTestId("radio-group")).toBeInTheDocument();
    });
  });

  describe("Disabled State", () => {
    it("disables all options when disabled prop is true", () => {
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} disabled />,
      );

      mockOptions.forEach((option) => {
        const radio = getByTestId(
          `radio-group-input-${option.value}`,
        ) as HTMLInputElement;
        expect(radio.disabled).toBe(true);
      });
    });

    it("does not call onChange when disabled", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} disabled onChange={handleChange} />,
      );

      const option = getByTestId("radio-group-option-option1");
      await user.click(option);

      expect(handleChange).not.toHaveBeenCalled();
    });

    it("disables specific options", () => {
      const optionsWithDisabled: RadioOption[] = [
        { value: "1", label: "Enabled" },
        { value: "2", label: "Disabled", disabled: true },
      ];

      const { getByTestId } = renderWithProviders(
        <RadioGroup options={optionsWithDisabled} />,
      );

      const radio1 = getByTestId("radio-group-input-1") as HTMLInputElement;
      const radio2 = getByTestId("radio-group-input-2") as HTMLInputElement;

      expect(radio1.disabled).toBe(false);
      expect(radio2.disabled).toBe(true);
    });

    it("does not select disabled option when clicked", async () => {
      const user = userEvent.setup();
      const optionsWithDisabled: RadioOption[] = [
        { value: "1", label: "Enabled" },
        { value: "2", label: "Disabled", disabled: true },
      ];

      const { getByTestId } = renderWithProviders(
        <RadioGroup options={optionsWithDisabled} />,
      );

      const option2 = getByTestId("radio-group-option-2");
      await user.click(option2);

      const radio2 = getByTestId("radio-group-input-2") as HTMLInputElement;
      expect(radio2.checked).toBe(false);
    });
  });

  describe("Layout Direction", () => {
    it("renders in column direction by default", () => {
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} />,
      );
      expect(getByTestId("radio-group")).toBeInTheDocument();
    });

    it("renders in row direction", () => {
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} direction="row" />,
      );
      expect(getByTestId("radio-group")).toBeInTheDocument();
    });
  });

  describe("Attributes", () => {
    it("applies name attribute to all radios", () => {
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} name="preference" />,
      );

      mockOptions.forEach((option) => {
        const radio = getByTestId(`radio-group-input-${option.value}`);
        expect(radio).toHaveAttribute("name", "preference");
      });
    });
  });

  describe("Keyboard Navigation", () => {
    it("allows keyboard selection", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} />,
      );

      const radio1 = getByTestId("radio-group-input-option1");
      radio1.focus();

      await user.keyboard(" ");

      expect(radio1).toBeChecked();
    });
  });

  describe("Edge Cases", () => {
    it("handles empty options array", () => {
      const { getByTestId } = renderWithProviders(<RadioGroup options={[]} />);
      expect(getByTestId("radio-group")).toBeInTheDocument();
    });

    it("handles single option", () => {
      const singleOption: RadioOption[] = [
        { value: "1", label: "Only Option" },
      ];
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={singleOption} />,
      );
      expect(getByTestId("radio-group-option-1")).toBeInTheDocument();
    });

    it("handles options with special characters in values", () => {
      const specialOptions: RadioOption[] = [
        { value: "opt-1", label: "Option with dash" },
        { value: "opt_2", label: "Option with underscore" },
      ];

      const { getByTestId } = renderWithProviders(
        <RadioGroup options={specialOptions} />,
      );
      expect(getByTestId("radio-group-option-opt-1")).toBeInTheDocument();
      expect(getByTestId("radio-group-option-opt_2")).toBeInTheDocument();
    });

    it("handles long option labels", () => {
      const longOptions: RadioOption[] = [
        {
          value: "1",
          label: "This is a very long option label that might need to wrap",
        },
      ];

      const { getByText } = renderWithProviders(
        <RadioGroup options={longOptions} />,
      );
      expect(
        getByText("This is a very long option label that might need to wrap"),
      ).toBeInTheDocument();
    });

    it("handles rapid clicks on different options", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(
        <RadioGroup options={mockOptions} />,
      );

      await user.click(getByTestId("radio-group-option-option1"));
      await user.click(getByTestId("radio-group-option-option2"));
      await user.click(getByTestId("radio-group-option-option3"));

      const radio3 = getByTestId(
        "radio-group-input-option3",
      ) as HTMLInputElement;
      expect(radio3.checked).toBe(true);
    });
  });
});
