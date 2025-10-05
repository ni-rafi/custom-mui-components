/**
 * Tests for TextArea component.
 */

import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { TextArea } from "@/components/forms/TextArea/TextArea";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("TextArea", () => {
  describe("Rendering", () => {
    it("renders with default props", () => {
      const { getByTestId } = renderWithProviders(<TextArea />);
      expect(getByTestId("textarea")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      const { getByTestId } = renderWithProviders(
        <TextArea testId="custom-textarea" />,
      );
      expect(getByTestId("custom-textarea")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      const { getByTestId } = renderWithProviders(
        <TextArea className="custom-class" />,
      );
      expect(getByTestId("textarea")).toHaveClass("custom-class");
    });

    it("renders label when provided", () => {
      const { getByLabelText } = renderWithProviders(
        <TextArea label="Description" />,
      );
      expect(getByLabelText("Description")).toBeInTheDocument();
    });

    it("renders placeholder when provided", () => {
      const { getByPlaceholderText } = renderWithProviders(
        <TextArea placeholder="Enter description" />,
      );
      expect(getByPlaceholderText("Enter description")).toBeInTheDocument();
    });
  });

  describe("Controlled Mode", () => {
    it("displays controlled value", () => {
      const { getByTestId } = renderWithProviders(
        <TextArea value="test value" />,
      );
      const textarea = getByTestId("textarea-input") as HTMLTextAreaElement;
      expect(textarea.value).toBe("test value");
    });

    it("calls onChange when value changes", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <TextArea value="" onChange={handleChange} />,
      );

      const textarea = getByTestId("textarea-input");
      await user.type(textarea, "a");

      expect(handleChange).toHaveBeenCalled();
    });

    it("updates value in controlled mode", () => {
      const { getByTestId, rerender } = renderWithProviders(
        <TextArea value="initial" />,
      );
      const textarea = getByTestId("textarea-input") as HTMLTextAreaElement;
      expect(textarea.value).toBe("initial");

      rerender(<TextArea value="updated" />);
      expect(textarea.value).toBe("updated");
    });
  });

  describe("Uncontrolled Mode", () => {
    it("uses defaultValue", () => {
      const { getByTestId } = renderWithProviders(
        <TextArea defaultValue="default text" />,
      );
      const textarea = getByTestId("textarea-input") as HTMLTextAreaElement;
      expect(textarea.value).toBe("default text");
    });

    it("allows typing in uncontrolled mode", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(<TextArea />);

      const textarea = getByTestId("textarea-input") as HTMLTextAreaElement;
      await user.type(textarea, "test");

      expect(textarea.value).toBe("test");
    });
  });

  describe("Validation States", () => {
    it("displays error message", () => {
      const { getByText } = renderWithProviders(
        <TextArea error="This field is required" />,
      );
      expect(getByText("This field is required")).toBeInTheDocument();
    });

    it("displays helper text when no error", () => {
      const { getByText } = renderWithProviders(
        <TextArea helperText="Enter detailed description" />,
      );
      expect(getByText("Enter detailed description")).toBeInTheDocument();
    });

    it("prioritizes error over helper text", () => {
      const { getByText, queryByText } = renderWithProviders(
        <TextArea error="Error message" helperText="Helper text" />,
      );
      expect(getByText("Error message")).toBeInTheDocument();
      expect(queryByText("Helper text")).not.toBeInTheDocument();
    });
  });

  describe("Required Field", () => {
    it("marks field as required", () => {
      const { getByTestId } = renderWithProviders(<TextArea required />);
      const textarea = getByTestId("textarea-input");
      expect(textarea).toBeRequired();
    });

    it("does not mark field as required by default", () => {
      const { getByTestId } = renderWithProviders(<TextArea />);
      const textarea = getByTestId("textarea-input");
      expect(textarea).not.toBeRequired();
    });
  });

  describe("Disabled State", () => {
    it("disables textarea when disabled prop is true", () => {
      const { getByTestId } = renderWithProviders(<TextArea disabled />);
      const textarea = getByTestId("textarea-input");
      expect(textarea).toBeDisabled();
    });

    it("does not call onChange when disabled", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <TextArea disabled onChange={handleChange} />,
      );

      const textarea = getByTestId("textarea-input");
      await user.type(textarea, "test");

      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe("Read-Only State", () => {
    it("makes textarea read-only", () => {
      const { getByTestId } = renderWithProviders(<TextArea readOnly />);
      const textarea = getByTestId("textarea-input");
      expect(textarea).toHaveAttribute("readonly");
    });

    it("does not allow typing when read-only", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(
        <TextArea readOnly value="readonly" />,
      );

      const textarea = getByTestId("textarea-input") as HTMLTextAreaElement;
      await user.type(textarea, "test");

      expect(textarea.value).toBe("readonly");
    });
  });

  describe("Rows Configuration", () => {
    it("uses default 4 rows", () => {
      const { getByTestId } = renderWithProviders(<TextArea />);
      const textarea = getByTestId("textarea-input");
      expect(textarea).toHaveAttribute("rows", "4");
    });

    it("accepts custom rows", () => {
      const { getByTestId } = renderWithProviders(<TextArea rows={6} />);
      const textarea = getByTestId("textarea-input");
      expect(textarea).toHaveAttribute("rows", "6");
    });

    it("accepts minRows", () => {
      const { getByTestId } = renderWithProviders(<TextArea minRows={2} />);
      expect(getByTestId("textarea")).toBeInTheDocument();
    });

    it("accepts maxRows", () => {
      const { getByTestId } = renderWithProviders(<TextArea maxRows={10} />);
      expect(getByTestId("textarea")).toBeInTheDocument();
    });
  });

  describe("Character Count", () => {
    it("does not show character count by default", () => {
      const { queryByTestId } = renderWithProviders(
        <TextArea maxLength={100} />,
      );
      expect(queryByTestId("textarea-char-count")).not.toBeInTheDocument();
    });

    it("shows character count when enabled", () => {
      const { getByTestId } = renderWithProviders(
        <TextArea maxLength={100} showCharCount />,
      );
      expect(getByTestId("textarea-char-count")).toBeInTheDocument();
    });

    it("displays current character count", () => {
      const { getByTestId } = renderWithProviders(
        <TextArea value="hello" maxLength={100} showCharCount />,
      );
      expect(getByTestId("textarea-char-count")).toHaveTextContent("5 / 100");
    });

    it("updates character count as user types", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(
        <TextArea maxLength={100} showCharCount />,
      );

      const textarea = getByTestId("textarea-input");
      await user.type(textarea, "test");

      expect(getByTestId("textarea-char-count")).toHaveTextContent("4 / 100");
    });
  });

  describe("Max Length", () => {
    it("applies maxLength attribute", () => {
      const { getByTestId } = renderWithProviders(<TextArea maxLength={100} />);
      const textarea = getByTestId("textarea-input");
      expect(textarea).toHaveAttribute("maxlength", "100");
    });

    it("enforces maxLength", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(<TextArea maxLength={5} />);

      const textarea = getByTestId("textarea-input") as HTMLTextAreaElement;
      await user.type(textarea, "12345678");

      // Should only allow 5 characters
      expect(textarea.value.length).toBeLessThanOrEqual(5);
    });
  });

  describe("Sizes", () => {
    it("renders medium size by default", () => {
      const { getByTestId } = renderWithProviders(<TextArea />);
      expect(getByTestId("textarea")).toBeInTheDocument();
    });

    it("renders small size", () => {
      const { getByTestId } = renderWithProviders(<TextArea size="small" />);
      expect(getByTestId("textarea")).toBeInTheDocument();
    });
  });

  describe("Variants", () => {
    it("renders outlined variant by default", () => {
      const { getByTestId } = renderWithProviders(<TextArea />);
      expect(getByTestId("textarea")).toBeInTheDocument();
    });

    it("renders filled variant", () => {
      const { getByTestId } = renderWithProviders(
        <TextArea variant="filled" />,
      );
      expect(getByTestId("textarea")).toBeInTheDocument();
    });

    it("renders standard variant", () => {
      const { getByTestId } = renderWithProviders(
        <TextArea variant="standard" />,
      );
      expect(getByTestId("textarea")).toBeInTheDocument();
    });
  });

  describe("Event Handlers", () => {
    it("calls onFocus when focused", async () => {
      const user = userEvent.setup();
      const handleFocus = vi.fn();
      const { getByTestId } = renderWithProviders(
        <TextArea onFocus={handleFocus} />,
      );

      const textarea = getByTestId("textarea-input");
      await user.click(textarea);

      expect(handleFocus).toHaveBeenCalled();
    });

    it("calls onBlur when blurred", async () => {
      const user = userEvent.setup();
      const handleBlur = vi.fn();
      const { getByTestId } = renderWithProviders(
        <TextArea onBlur={handleBlur} />,
      );

      const textarea = getByTestId("textarea-input");
      await user.click(textarea);
      await user.tab();

      expect(handleBlur).toHaveBeenCalled();
    });
  });

  describe("Full Width", () => {
    it("renders full width by default", () => {
      const { getByTestId } = renderWithProviders(<TextArea />);
      expect(getByTestId("textarea")).toBeInTheDocument();
    });

    it("renders without full width", () => {
      const { getByTestId } = renderWithProviders(
        <TextArea fullWidth={false} />,
      );
      expect(getByTestId("textarea")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles empty value", () => {
      const { getByTestId } = renderWithProviders(<TextArea value="" />);
      const textarea = getByTestId("textarea-input") as HTMLTextAreaElement;
      expect(textarea.value).toBe("");
    });

    it("handles undefined value", () => {
      const { getByTestId } = renderWithProviders(
        <TextArea value={undefined} />,
      );
      const textarea = getByTestId("textarea-input") as HTMLTextAreaElement;
      expect(textarea.value).toBe("");
    });

    it("handles multi-line text", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(<TextArea />);

      const textarea = getByTestId("textarea-input") as HTMLTextAreaElement;
      await user.type(textarea, "Line 1{Enter}Line 2{Enter}Line 3");

      expect(textarea.value).toContain("\n");
    });

    it("handles long text", () => {
      const longText = "a".repeat(500);
      const { getByTestId } = renderWithProviders(
        <TextArea value={longText} />,
      );

      const textarea = getByTestId("textarea-input") as HTMLTextAreaElement;
      expect(textarea.value).toBe(longText);
    });
  });

  describe("Attributes", () => {
    it("applies name attribute", () => {
      const { getByTestId } = renderWithProviders(
        <TextArea name="description" />,
      );
      const textarea = getByTestId("textarea-input");
      expect(textarea).toHaveAttribute("name", "description");
    });

    it("applies id attribute", () => {
      const { getByTestId } = renderWithProviders(<TextArea id="desc-input" />);
      const textarea = getByTestId("textarea-input");
      expect(textarea).toHaveAttribute("id", "desc-input");
    });
  });
});
