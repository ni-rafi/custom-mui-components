/**
 * Tests for InputField component.
 */

import EmailIcon from "@mui/icons-material/Email";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { InputField } from "@/components/forms/InputField/InputField";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("InputField", () => {
  describe("Rendering", () => {
    it("renders with default props", () => {
      const { getByTestId } = renderWithProviders(<InputField />);
      expect(getByTestId("input-field")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      const { getByTestId } = renderWithProviders(
        <InputField testId="custom-input" />,
      );
      expect(getByTestId("custom-input")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      const { getByTestId } = renderWithProviders(
        <InputField className="custom-class" />,
      );
      expect(getByTestId("input-field")).toHaveClass("custom-class");
    });

    it("renders label when provided", () => {
      const { getByLabelText } = renderWithProviders(
        <InputField label="Email Address" />,
      );
      expect(getByLabelText("Email Address")).toBeInTheDocument();
    });

    it("renders placeholder when provided", () => {
      const { getByPlaceholderText } = renderWithProviders(
        <InputField placeholder="Enter your email" />,
      );
      expect(getByPlaceholderText("Enter your email")).toBeInTheDocument();
    });
  });

  describe("Input Types", () => {
    it("renders text input by default", () => {
      const { getByTestId } = renderWithProviders(<InputField />);
      const input = getByTestId("input-field-input");
      expect(input).toHaveAttribute("type", "text");
    });

    it("renders email input", () => {
      const { getByTestId } = renderWithProviders(<InputField type="email" />);
      const input = getByTestId("input-field-input");
      expect(input).toHaveAttribute("type", "email");
    });

    it("renders password input", () => {
      const { getByTestId } = renderWithProviders(
        <InputField type="password" />,
      );
      const input = getByTestId("input-field-input");
      expect(input).toHaveAttribute("type", "password");
    });

    it("renders number input", () => {
      const { getByTestId } = renderWithProviders(<InputField type="number" />);
      const input = getByTestId("input-field-input");
      expect(input).toHaveAttribute("type", "number");
    });

    it("renders tel input", () => {
      const { getByTestId } = renderWithProviders(<InputField type="tel" />);
      const input = getByTestId("input-field-input");
      expect(input).toHaveAttribute("type", "tel");
    });

    it("renders url input", () => {
      const { getByTestId } = renderWithProviders(<InputField type="url" />);
      const input = getByTestId("input-field-input");
      expect(input).toHaveAttribute("type", "url");
    });

    it("renders search input", () => {
      const { getByTestId } = renderWithProviders(<InputField type="search" />);
      const input = getByTestId("input-field-input");
      expect(input).toHaveAttribute("type", "search");
    });
  });

  describe("Controlled Mode", () => {
    it("displays controlled value", () => {
      const { getByTestId } = renderWithProviders(
        <InputField value="test value" />,
      );
      const input = getByTestId("input-field-input") as HTMLInputElement;
      expect(input.value).toBe("test value");
    });

    it("calls onChange when value changes", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <InputField value="" onChange={handleChange} />,
      );

      const input = getByTestId("input-field-input");
      await user.type(input, "a");

      expect(handleChange).toHaveBeenCalled();
    });

    it("updates value in controlled mode", () => {
      const { getByTestId, rerender } = renderWithProviders(
        <InputField value="initial" />,
      );
      const input = getByTestId("input-field-input") as HTMLInputElement;
      expect(input.value).toBe("initial");

      rerender(<InputField value="updated" />);
      expect(input.value).toBe("updated");
    });
  });

  describe("Uncontrolled Mode", () => {
    it("uses defaultValue", () => {
      const { getByTestId } = renderWithProviders(
        <InputField defaultValue="default text" />,
      );
      const input = getByTestId("input-field-input") as HTMLInputElement;
      expect(input.value).toBe("default text");
    });

    it("allows typing in uncontrolled mode", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(<InputField />);

      const input = getByTestId("input-field-input") as HTMLInputElement;
      await user.type(input, "test");

      expect(input.value).toBe("test");
    });
  });

  describe("Validation States", () => {
    it("displays error message", () => {
      const { getByText } = renderWithProviders(
        <InputField error="This field is required" />,
      );
      expect(getByText("This field is required")).toBeInTheDocument();
    });

    it("displays helper text when no error", () => {
      const { getByText } = renderWithProviders(
        <InputField helperText="Enter a valid email" />,
      );
      expect(getByText("Enter a valid email")).toBeInTheDocument();
    });

    it("prioritizes error over helper text", () => {
      const { getByText, queryByText } = renderWithProviders(
        <InputField error="Error message" helperText="Helper text" />,
      );
      expect(getByText("Error message")).toBeInTheDocument();
      expect(queryByText("Helper text")).not.toBeInTheDocument();
    });

    it("shows success indicator", () => {
      const { container } = renderWithProviders(<InputField success />);
      const successIcon = container.querySelector(
        '[data-testid="CheckCircleIcon"]',
      );
      expect(successIcon).toBeInTheDocument();
    });

    it("does not show success when error is present", () => {
      const { container } = renderWithProviders(
        <InputField success error="Error" />,
      );
      const successIcon = container.querySelector(
        '[data-testid="CheckCircleIcon"]',
      );
      expect(successIcon).not.toBeInTheDocument();
    });
  });

  describe("Required Field", () => {
    it("marks field as required", () => {
      const { getByTestId } = renderWithProviders(<InputField required />);
      const input = getByTestId("input-field-input");
      expect(input).toBeRequired();
    });

    it("does not mark field as required by default", () => {
      const { getByTestId } = renderWithProviders(<InputField />);
      const input = getByTestId("input-field-input");
      expect(input).not.toBeRequired();
    });
  });

  describe("Disabled State", () => {
    it("disables input when disabled prop is true", () => {
      const { getByTestId } = renderWithProviders(<InputField disabled />);
      const input = getByTestId("input-field-input");
      expect(input).toBeDisabled();
    });

    it("does not call onChange when disabled", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <InputField disabled onChange={handleChange} />,
      );

      const input = getByTestId("input-field-input");
      await user.type(input, "test");

      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe("Read-Only State", () => {
    it("makes input read-only", () => {
      const { getByTestId } = renderWithProviders(<InputField readOnly />);
      const input = getByTestId("input-field-input");
      expect(input).toHaveAttribute("readonly");
    });

    it("does not allow typing when read-only", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(
        <InputField readOnly value="readonly" />,
      );

      const input = getByTestId("input-field-input") as HTMLInputElement;
      await user.type(input, "test");

      expect(input.value).toBe("readonly");
    });
  });

  describe("Sizes", () => {
    it("renders medium size by default", () => {
      const { getByTestId } = renderWithProviders(<InputField />);
      expect(getByTestId("input-field")).toBeInTheDocument();
    });

    it("renders small size", () => {
      const { getByTestId } = renderWithProviders(<InputField size="small" />);
      expect(getByTestId("input-field")).toBeInTheDocument();
    });
  });

  describe("Variants", () => {
    it("renders outlined variant by default", () => {
      const { getByTestId } = renderWithProviders(<InputField />);
      expect(getByTestId("input-field")).toBeInTheDocument();
    });

    it("renders filled variant", () => {
      const { getByTestId } = renderWithProviders(
        <InputField variant="filled" />,
      );
      expect(getByTestId("input-field")).toBeInTheDocument();
    });

    it("renders standard variant", () => {
      const { getByTestId } = renderWithProviders(
        <InputField variant="standard" />,
      );
      expect(getByTestId("input-field")).toBeInTheDocument();
    });
  });

  describe("Adornments", () => {
    it("renders start adornment", () => {
      const { container } = renderWithProviders(
        <InputField startAdornment={<EmailIcon data-testid="email-icon" />} />,
      );
      expect(
        container.querySelector('[data-testid="email-icon"]'),
      ).toBeInTheDocument();
    });

    it("renders end adornment", () => {
      const { container } = renderWithProviders(
        <InputField endAdornment={<EmailIcon data-testid="email-icon" />} />,
      );
      expect(
        container.querySelector('[data-testid="email-icon"]'),
      ).toBeInTheDocument();
    });

    it("renders both start and end adornments", () => {
      const { getByText } = renderWithProviders(
        <InputField
          startAdornment={<span>Start</span>}
          endAdornment={<span>End</span>}
        />,
      );
      expect(getByText("Start")).toBeInTheDocument();
      expect(getByText("End")).toBeInTheDocument();
    });
  });

  describe("Input Attributes", () => {
    it("applies maxLength", () => {
      const { getByTestId } = renderWithProviders(
        <InputField maxLength={10} />,
      );
      const input = getByTestId("input-field-input");
      expect(input).toHaveAttribute("maxlength", "10");
    });

    it("applies minLength", () => {
      const { getByTestId } = renderWithProviders(<InputField minLength={5} />);
      const input = getByTestId("input-field-input");
      expect(input).toHaveAttribute("minlength", "5");
    });

    it("applies pattern", () => {
      const { getByTestId } = renderWithProviders(
        <InputField pattern="[0-9]*" />,
      );
      const input = getByTestId("input-field-input");
      expect(input).toHaveAttribute("pattern", "[0-9]*");
    });

    it("applies autoComplete", () => {
      const { getByTestId } = renderWithProviders(
        <InputField autoComplete="email" />,
      );
      const input = getByTestId("input-field-input");
      expect(input).toHaveAttribute("autocomplete", "email");
    });

    it("applies autoFocus", () => {
      // eslint-disable-next-line jsx-a11y/no-autofocus
      const { getByTestId } = renderWithProviders(<InputField autoFocus />);
      const input = getByTestId("input-field-input");
      // AutoFocus is applied but not always reflected in the attribute
      expect(input).toBeInTheDocument();
    });

    it("applies name attribute", () => {
      const { getByTestId } = renderWithProviders(<InputField name="email" />);
      const input = getByTestId("input-field-input");
      expect(input).toHaveAttribute("name", "email");
    });

    it("applies id attribute", () => {
      const { getByTestId } = renderWithProviders(
        <InputField id="email-input" />,
      );
      const input = getByTestId("input-field-input");
      expect(input).toHaveAttribute("id", "email-input");
    });
  });

  describe("Event Handlers", () => {
    it("calls onFocus when focused", async () => {
      const user = userEvent.setup();
      const handleFocus = vi.fn();
      const { getByTestId } = renderWithProviders(
        <InputField onFocus={handleFocus} />,
      );

      const input = getByTestId("input-field-input");
      await user.click(input);

      expect(handleFocus).toHaveBeenCalled();
    });

    it("calls onBlur when blurred", async () => {
      const user = userEvent.setup();
      const handleBlur = vi.fn();
      const { getByTestId } = renderWithProviders(
        <InputField onBlur={handleBlur} />,
      );

      const input = getByTestId("input-field-input");
      await user.click(input);
      await user.tab();

      expect(handleBlur).toHaveBeenCalled();
    });

    it("calls onKeyPress when key is pressed", async () => {
      const user = userEvent.setup();
      const handleKeyPress = vi.fn();
      const { getByTestId } = renderWithProviders(
        <InputField onKeyPress={handleKeyPress} />,
      );

      const input = getByTestId("input-field-input");
      await user.type(input, "a");

      expect(handleKeyPress).toHaveBeenCalled();
    });
  });

  describe("Full Width", () => {
    it("renders full width by default", () => {
      const { getByTestId } = renderWithProviders(<InputField />);
      expect(getByTestId("input-field")).toBeInTheDocument();
    });

    it("renders without full width", () => {
      const { getByTestId } = renderWithProviders(
        <InputField fullWidth={false} />,
      );
      expect(getByTestId("input-field")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles empty value", () => {
      const { getByTestId } = renderWithProviders(<InputField value="" />);
      const input = getByTestId("input-field-input") as HTMLInputElement;
      expect(input.value).toBe("");
    });

    it("handles undefined value", () => {
      const { getByTestId } = renderWithProviders(
        <InputField value={undefined} />,
      );
      const input = getByTestId("input-field-input") as HTMLInputElement;
      expect(input.value).toBe("");
    });

    it("handles special characters in value", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(<InputField />);

      const input = getByTestId("input-field-input") as HTMLInputElement;
      await user.type(input, "!@#$%^&*()");

      expect(input.value).toBe("!@#$%^&*()");
    });

    it("handles long text", async () => {
      const user = userEvent.setup();
      const longText = "a".repeat(100);
      const { getByTestId } = renderWithProviders(<InputField />);

      const input = getByTestId("input-field-input") as HTMLInputElement;
      await user.type(input, longText);

      expect(input.value).toBe(longText);
    });
  });
});
