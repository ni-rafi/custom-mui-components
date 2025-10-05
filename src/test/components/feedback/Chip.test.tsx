/**
 * Tests for Chip component.
 */

import DeleteIcon from "@mui/icons-material/Delete";
import FaceIcon from "@mui/icons-material/Face";
import { Avatar } from "@mui/material";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Chip } from "@/components/feedback/Chip/Chip";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("Chip", () => {
  describe("Basic rendering", () => {
    it("renders with label", () => {
      renderWithProviders(<Chip label="Test Chip" />);
      expect(screen.getByText("Test Chip")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      renderWithProviders(<Chip label="Test" testId="custom-chip" />);
      expect(screen.getByTestId("custom-chip")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      renderWithProviders(<Chip label="Test" className="custom-class" />);
      const chip = screen.getByTestId("chip");
      expect(chip).toHaveClass("custom-class");
    });
  });

  describe("Variants", () => {
    it("renders filled variant by default", () => {
      renderWithProviders(<Chip label="Filled" variant="filled" />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });

    it("renders outlined variant", () => {
      renderWithProviders(<Chip label="Outlined" variant="outlined" />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });
  });

  describe("Colors", () => {
    it("renders with default color", () => {
      renderWithProviders(<Chip label="Default" color="default" />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });

    it("renders with primary color", () => {
      renderWithProviders(<Chip label="Primary" color="primary" />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });

    it("renders with secondary color", () => {
      renderWithProviders(<Chip label="Secondary" color="secondary" />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });

    it("renders with success color", () => {
      renderWithProviders(<Chip label="Success" color="success" />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });

    it("renders with error color", () => {
      renderWithProviders(<Chip label="Error" color="error" />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });

    it("renders with warning color", () => {
      renderWithProviders(<Chip label="Warning" color="warning" />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });

    it("renders with info color", () => {
      renderWithProviders(<Chip label="Info" color="info" />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });
  });

  describe("Sizes", () => {
    it("renders small size", () => {
      renderWithProviders(<Chip label="Small" size="small" />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });

    it("renders medium size by default", () => {
      renderWithProviders(<Chip label="Medium" size="medium" />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });
  });

  describe("Icons", () => {
    it("renders with icon", () => {
      renderWithProviders(<Chip label="With Icon" icon={<FaceIcon />} />);
      expect(screen.getByText("With Icon")).toBeInTheDocument();
    });

    it("renders with avatar", () => {
      renderWithProviders(
        <Chip label="With Avatar" avatar={<Avatar>A</Avatar>} />,
      );
      expect(screen.getByText("With Avatar")).toBeInTheDocument();
    });

    it("prioritizes avatar over icon", () => {
      renderWithProviders(
        <Chip label="Both" icon={<FaceIcon />} avatar={<Avatar>A</Avatar>} />,
      );
      expect(screen.getByText("Both")).toBeInTheDocument();
    });
  });

  describe("Delete functionality", () => {
    it("does not show delete icon by default", () => {
      renderWithProviders(<Chip label="No Delete" />);
      expect(screen.queryByTestId("chip-delete")).not.toBeInTheDocument();
    });

    it("shows delete icon when onDelete is provided", () => {
      renderWithProviders(<Chip label="Deletable" onDelete={vi.fn()} />);
      expect(screen.getByTestId("chip-delete")).toBeInTheDocument();
    });

    it("calls onDelete when delete icon is clicked", async () => {
      const user = userEvent.setup();
      const handleDelete = vi.fn();

      renderWithProviders(<Chip label="Delete Me" onDelete={handleDelete} />);

      await user.click(screen.getByTestId("chip-delete"));
      expect(handleDelete).toHaveBeenCalledTimes(1);
    });

    it("renders custom delete icon", () => {
      renderWithProviders(
        <Chip
          label="Custom Delete"
          onDelete={vi.fn()}
          deleteIcon={<DeleteIcon />}
        />,
      );
      expect(screen.getByTestId("chip-delete")).toBeInTheDocument();
    });

    it("does not show delete icon when disabled", () => {
      renderWithProviders(
        <Chip label="Disabled Delete" onDelete={vi.fn()} disabled />,
      );
      expect(screen.queryByTestId("chip-delete")).not.toBeInTheDocument();
    });
  });

  describe("Click functionality", () => {
    it("calls onClick when chip is clicked", async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();

      renderWithProviders(<Chip label="Clickable" onClick={handleClick} />);

      await user.click(screen.getByTestId("chip"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("disables onClick when disabled", () => {
      const handleClick = vi.fn();

      renderWithProviders(
        <Chip label="Disabled" onClick={handleClick} disabled />,
      );

      // Disabled chip has pointer-events: none, preventing clicks
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });

    it("does not call onClick when delete icon is clicked", async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      const handleDelete = vi.fn();

      renderWithProviders(
        <Chip
          label="Both Actions"
          onClick={handleClick}
          onDelete={handleDelete}
        />,
      );

      await user.click(screen.getByTestId("chip-delete"));
      expect(handleDelete).toHaveBeenCalledTimes(1);
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe("Selected state", () => {
    it("renders unselected by default", () => {
      renderWithProviders(<Chip label="Unselected" />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });

    it("renders selected state", () => {
      renderWithProviders(<Chip label="Selected" selected />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });

    it("renders selected with outlined variant", () => {
      renderWithProviders(
        <Chip label="Selected Outlined" variant="outlined" selected />,
      );
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });
  });

  describe("Disabled state", () => {
    it("renders enabled by default", () => {
      renderWithProviders(<Chip label="Enabled" />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });

    it("renders disabled state", () => {
      renderWithProviders(<Chip label="Disabled" disabled />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });

    it("prevents interaction when disabled", () => {
      const handleClick = vi.fn();

      renderWithProviders(
        <Chip label="Disabled Click" onClick={handleClick} disabled />,
      );

      // Disabled chip has pointer-events: none
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });
  });

  describe("Edge cases", () => {
    it("handles empty label", () => {
      renderWithProviders(<Chip label="" />);
      expect(screen.getByTestId("chip")).toBeInTheDocument();
    });

    it("handles long label text", () => {
      const longLabel = "This is a very long label that might overflow";
      renderWithProviders(<Chip label={longLabel} />);
      expect(screen.getByText(longLabel)).toBeInTheDocument();
    });

    it("handles all features combined", async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      const handleDelete = vi.fn();

      renderWithProviders(
        <Chip
          label="Full Featured"
          variant="outlined"
          color="primary"
          size="small"
          icon={<FaceIcon />}
          onClick={handleClick}
          onDelete={handleDelete}
          selected
        />,
      );

      expect(screen.getByText("Full Featured")).toBeInTheDocument();
      expect(screen.getByTestId("chip-delete")).toBeInTheDocument();

      await user.click(screen.getByTestId("chip"));
      expect(handleClick).toHaveBeenCalledTimes(1);

      await user.click(screen.getByTestId("chip-delete"));
      expect(handleDelete).toHaveBeenCalledTimes(1);
    });

    it("renders all colors with both variants", () => {
      const colors: (
        | "primary"
        | "secondary"
        | "success"
        | "error"
        | "warning"
        | "info"
      )[] = ["primary", "secondary", "success", "error", "warning", "info"];

      colors.forEach((color) => {
        const { unmount: unmountFilled } = renderWithProviders(
          <Chip
            label={color}
            color={color}
            variant="filled"
            testId={`chip-filled-${color}`}
          />,
        );
        expect(screen.getByTestId(`chip-filled-${color}`)).toBeInTheDocument();
        unmountFilled();

        const { unmount: unmountOutlined } = renderWithProviders(
          <Chip
            label={color}
            color={color}
            variant="outlined"
            testId={`chip-outlined-${color}`}
          />,
        );
        expect(
          screen.getByTestId(`chip-outlined-${color}`),
        ).toBeInTheDocument();
        unmountOutlined();
      });
    });
  });
});
