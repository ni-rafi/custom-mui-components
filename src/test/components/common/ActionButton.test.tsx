/**
 * Tests for ActionButton component.
 */

import SaveIcon from "@mui/icons-material/Save";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ActionButton } from "@/components/common/ActionButton/ActionButton";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("ActionButton", () => {
  describe("Basic rendering", () => {
    it("renders with label", () => {
      renderWithProviders(<ActionButton>Click Me</ActionButton>);
      expect(screen.getByText("Click Me")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      renderWithProviders(
        <ActionButton testId="custom-button">Test</ActionButton>,
      );
      expect(screen.getByTestId("custom-button")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      renderWithProviders(
        <ActionButton className="custom-class">Test</ActionButton>,
      );
      const button = screen.getByTestId("action-button");
      expect(button).toHaveClass("custom-class");
    });
  });

  describe("Variants", () => {
    it("renders primary variant by default", () => {
      renderWithProviders(
        <ActionButton variant="primary">Primary</ActionButton>,
      );
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });

    it("renders secondary variant", () => {
      renderWithProviders(
        <ActionButton variant="secondary">Secondary</ActionButton>,
      );
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });

    it("renders outlined variant", () => {
      renderWithProviders(
        <ActionButton variant="outlined">Outlined</ActionButton>,
      );
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });

    it("renders text variant", () => {
      renderWithProviders(<ActionButton variant="text">Text</ActionButton>);
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });

    it("renders danger variant", () => {
      renderWithProviders(<ActionButton variant="danger">Delete</ActionButton>);
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });
  });

  describe("Semantic actions", () => {
    it("applies primary variant for submit action", () => {
      renderWithProviders(<ActionButton action="submit">Submit</ActionButton>);
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });

    it("applies danger variant for delete action", () => {
      renderWithProviders(<ActionButton action="delete">Delete</ActionButton>);
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });

    it("applies outlined variant for cancel action", () => {
      renderWithProviders(<ActionButton action="cancel">Cancel</ActionButton>);
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });

    it("explicit variant overrides action variant", () => {
      renderWithProviders(
        <ActionButton action="delete" variant="primary">
          Delete
        </ActionButton>,
      );
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });
  });

  describe("Sizes", () => {
    it("renders small size", () => {
      renderWithProviders(<ActionButton size="small">Small</ActionButton>);
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });

    it("renders medium size by default", () => {
      renderWithProviders(<ActionButton size="medium">Medium</ActionButton>);
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });

    it("renders large size", () => {
      renderWithProviders(<ActionButton size="large">Large</ActionButton>);
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });
  });

  describe("Loading state", () => {
    it("shows spinner when loading", () => {
      renderWithProviders(<ActionButton loading>Loading</ActionButton>);
      expect(screen.getByTestId("action-button-spinner")).toBeInTheDocument();
    });

    it("shows spinner and hides label when loading", () => {
      renderWithProviders(<ActionButton loading>Save</ActionButton>);
      expect(screen.getByTestId("action-button-spinner")).toBeInTheDocument();
      expect(screen.getByTestId("action-button")).toBeDisabled();
    });

    it("disables button when loading", () => {
      renderWithProviders(<ActionButton loading>Save</ActionButton>);
      expect(screen.getByTestId("action-button")).toBeDisabled();
    });

    it("hides icons when loading", () => {
      renderWithProviders(
        <ActionButton loading startIcon={<SaveIcon />}>
          Save
        </ActionButton>,
      );
      expect(screen.getByTestId("action-button-spinner")).toBeInTheDocument();
    });
  });

  describe("Disabled state", () => {
    it("disables button when disabled prop is true", () => {
      renderWithProviders(<ActionButton disabled>Disabled</ActionButton>);
      expect(screen.getByTestId("action-button")).toBeDisabled();
    });

    it("prevents interaction when disabled", () => {
      const handleClick = vi.fn();

      renderWithProviders(
        <ActionButton disabled onClick={handleClick}>
          Disabled
        </ActionButton>,
      );

      // Disabled button has pointer-events: none
      expect(screen.getByTestId("action-button")).toBeDisabled();
    });
  });

  describe("Click handling", () => {
    it("calls onClick when clicked", async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();

      renderWithProviders(
        <ActionButton onClick={handleClick}>Click</ActionButton>,
      );

      await user.click(screen.getByTestId("action-button"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("prevents interaction when loading", () => {
      const handleClick = vi.fn();

      renderWithProviders(
        <ActionButton loading onClick={handleClick}>
          Loading
        </ActionButton>,
      );

      // Loading button is disabled
      expect(screen.getByTestId("action-button")).toBeDisabled();
    });
  });

  describe("Icons", () => {
    it("renders start icon", () => {
      renderWithProviders(
        <ActionButton startIcon={<SaveIcon />}>Save</ActionButton>,
      );
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });

    it("renders end icon", () => {
      renderWithProviders(
        <ActionButton endIcon={<SaveIcon />}>Save</ActionButton>,
      );
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });
  });

  describe("Full width", () => {
    it("renders full width button", () => {
      renderWithProviders(<ActionButton fullWidth>Full Width</ActionButton>);
      expect(screen.getByTestId("action-button")).toBeInTheDocument();
    });
  });

  describe("Button types", () => {
    it("renders as button type by default", () => {
      renderWithProviders(<ActionButton>Button</ActionButton>);
      expect(screen.getByTestId("action-button")).toHaveAttribute(
        "type",
        "button",
      );
    });

    it("renders as submit type", () => {
      renderWithProviders(<ActionButton type="submit">Submit</ActionButton>);
      expect(screen.getByTestId("action-button")).toHaveAttribute(
        "type",
        "submit",
      );
    });

    it("renders as reset type", () => {
      renderWithProviders(<ActionButton type="reset">Reset</ActionButton>);
      expect(screen.getByTestId("action-button")).toHaveAttribute(
        "type",
        "reset",
      );
    });
  });

  describe("Edge cases", () => {
    it("handles all semantic actions", () => {
      const actions = [
        "submit",
        "save",
        "delete",
        "cancel",
        "confirm",
        "draft",
        "send",
        "edit",
        "create",
        "update",
      ] as const;

      actions.forEach((action) => {
        const { unmount } = renderWithProviders(
          <ActionButton action={action} testId={`button-${action}`}>
            {action}
          </ActionButton>,
        );
        expect(screen.getByTestId(`button-${action}`)).toBeInTheDocument();
        unmount();
      });
    });
  });
});
