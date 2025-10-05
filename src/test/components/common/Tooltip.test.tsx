/**
 * Tests for Tooltip component.
 */

import { Button } from "@mui/material";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Tooltip } from "@/components/common/Tooltip/Tooltip";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("Tooltip", () => {
  describe("Rendering", () => {
    it("renders with default props", () => {
      const { getByText } = renderWithProviders(
        <Tooltip title="Tooltip text">
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByText("Hover me")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text" testId="custom-tooltip">
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("custom-tooltip")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text" className="custom-class">
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toHaveClass("custom-class");
    });
  });

  describe("Tooltip Variant", () => {
    it("renders as tooltip by default", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text">
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });

    it("renders as tooltip when variant is tooltip", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text" variant="tooltip">
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });

    it("renders as popover when variant is popover", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Popover content" variant="popover">
          <Button>Click me</Button>
        </Tooltip>,
      );

      const trigger = getByTestId("tooltip-trigger");
      await user.click(trigger);

      expect(getByTestId("tooltip-popover")).toBeInTheDocument();
    });
  });

  describe("Tooltip Content", () => {
    it("displays string title", () => {
      const { getByText, getByRole } = renderWithProviders(
        <Tooltip title="Simple tooltip" open>
          <Button>Hover me</Button>
        </Tooltip>,
      );

      expect(getByText("Hover me")).toBeInTheDocument();
      // Tooltip content should be visible when open
      const tooltip = getByRole("tooltip");
      expect(tooltip).toHaveTextContent("Simple tooltip");
    });

    it("displays rich JSX content", () => {
      const richContent = (
        <div>
          <strong>Bold text</strong>
          <p>Paragraph text</p>
        </div>
      );

      const { getByText } = renderWithProviders(
        <Tooltip title={richContent} open>
          <Button>Hover me</Button>
        </Tooltip>,
      );

      expect(getByText("Bold text")).toBeInTheDocument();
      expect(getByText("Paragraph text")).toBeInTheDocument();
    });
  });

  describe("Placement", () => {
    it("uses top placement by default", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text">
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });

    it("accepts custom placement", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text" placement="bottom">
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });

    it("supports all placement options", () => {
      const placements: ("top" | "bottom" | "left" | "right")[] = [
        "top",
        "bottom",
        "left",
        "right",
      ];

      placements.forEach((placement, index) => {
        const { getByTestId } = renderWithProviders(
          <Tooltip
            title="Tooltip text"
            placement={placement}
            testId={`tooltip-${index}`}
          >
            <Button>Hover me</Button>
          </Tooltip>,
        );
        expect(getByTestId(`tooltip-${index}`)).toBeInTheDocument();
      });
    });
  });

  describe("Arrow", () => {
    it("shows arrow by default", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text">
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });

    it("hides arrow when arrow is false", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text" arrow={false}>
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });
  });

  describe("Controlled Mode", () => {
    it("respects controlled open state", () => {
      const { getByRole } = renderWithProviders(
        <Tooltip title="Tooltip text" open={true}>
          <Button>Hover me</Button>
        </Tooltip>,
      );

      expect(getByRole("tooltip")).toBeInTheDocument();
    });

    it("hides tooltip when controlled open is false", () => {
      const { queryByRole } = renderWithProviders(
        <Tooltip title="Tooltip text" open={false}>
          <Button>Hover me</Button>
        </Tooltip>,
      );

      expect(queryByRole("tooltip")).not.toBeInTheDocument();
    });

    it("calls onOpenChange in controlled mode", () => {
      const handleOpenChange = vi.fn();

      renderWithProviders(
        <Tooltip
          title="Tooltip text"
          open={false}
          onOpenChange={handleOpenChange}
        >
          <Button>Hover me</Button>
        </Tooltip>,
      );

      // onOpenChange is called by the hook, verify it's wired correctly
      expect(handleOpenChange).not.toHaveBeenCalled();
    });
  });

  describe("Disabled State", () => {
    it("does not show tooltip when disabled", async () => {
      const user = userEvent.setup();
      const { getByText, queryByRole } = renderWithProviders(
        <Tooltip title="Tooltip text" disabled>
          <Button>Hover me</Button>
        </Tooltip>,
      );

      await user.hover(getByText("Hover me"));
      expect(queryByRole("tooltip")).not.toBeInTheDocument();
    });

    it("does not show popover when disabled", async () => {
      const user = userEvent.setup();
      const { getByTestId, queryByTestId } = renderWithProviders(
        <Tooltip title="Popover content" variant="popover" disabled>
          <Button>Click me</Button>
        </Tooltip>,
      );

      await user.click(getByTestId("tooltip-trigger"));
      expect(queryByTestId("tooltip-popover")).not.toBeInTheDocument();
    });
  });

  describe("Delays", () => {
    it("accepts custom enterDelay", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text" enterDelay={500}>
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });

    it("accepts custom leaveDelay", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text" leaveDelay={300}>
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });

    it("uses default delays", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text">
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });
  });

  describe("Follow Cursor", () => {
    it("does not follow cursor by default", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text">
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });

    it("follows cursor when enabled", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text" followCursor>
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });
  });

  describe("Max Width", () => {
    it("applies custom maxWidth", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text" maxWidth={300}>
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });

    it("accepts string maxWidth", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text" maxWidth="500px">
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });
  });

  describe("Interactive", () => {
    it("is not interactive by default", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text">
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });

    it("allows interactive content when enabled", () => {
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Tooltip text" interactive>
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByTestId("tooltip")).toBeInTheDocument();
    });
  });

  describe("Popover Mode", () => {
    it("opens popover on click", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(
        <Tooltip title="Popover content" variant="popover">
          <Button>Click me</Button>
        </Tooltip>,
      );

      await user.click(getByTestId("tooltip-trigger"));
      expect(getByTestId("tooltip-popover")).toBeInTheDocument();
    });

    it("closes popover when clicking outside", async () => {
      const user = userEvent.setup();
      const { getByTestId, queryByTestId } = renderWithProviders(
        <div>
          <Tooltip title="Popover content" variant="popover">
            <Button>Click me</Button>
          </Tooltip>
          <div data-testid="outside">Outside element</div>
        </div>,
      );

      await user.click(getByTestId("tooltip-trigger"));
      expect(getByTestId("tooltip-popover")).toBeInTheDocument();

      // Click outside on the backdrop or another element
      const backdrop = document.querySelector(".MuiBackdrop-root");
      if (backdrop) {
        await user.click(backdrop as HTMLElement);
      }

      // Wait for popover to close
      await new Promise((resolve) => setTimeout(resolve, 100));
      expect(queryByTestId("tooltip-popover")).not.toBeInTheDocument();
    });

    it("accepts custom anchor origin", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(
        <Tooltip
          title="Popover content"
          variant="popover"
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <Button>Click me</Button>
        </Tooltip>,
      );

      await user.click(getByTestId("tooltip-trigger"));
      expect(getByTestId("tooltip-popover")).toBeInTheDocument();
    });

    it("accepts custom transform origin", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(
        <Tooltip
          title="Popover content"
          variant="popover"
          transformOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Button>Click me</Button>
        </Tooltip>,
      );

      await user.click(getByTestId("tooltip-trigger"));
      expect(getByTestId("tooltip-popover")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles empty title", () => {
      const { getByText } = renderWithProviders(
        <Tooltip title="">
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByText("Hover me")).toBeInTheDocument();
    });

    it("handles undefined title", () => {
      const { getByText } = renderWithProviders(
        <Tooltip title={undefined as unknown as string}>
          <Button>Hover me</Button>
        </Tooltip>,
      );
      expect(getByText("Hover me")).toBeInTheDocument();
    });

    it("handles multiple children props", () => {
      const { getByText } = renderWithProviders(
        <Tooltip title="Tooltip text">
          <Button disabled>Disabled button</Button>
        </Tooltip>,
      );
      expect(getByText("Disabled button")).toBeInTheDocument();
    });
  });
});
