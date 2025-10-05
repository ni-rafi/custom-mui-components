/**
 * Tests for Badge component.
 */

import MailIcon from "@mui/icons-material/Mail";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Badge } from "@/components/feedback/Badge/Badge";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("Badge", () => {
  describe("Basic rendering", () => {
    it("renders with default props", () => {
      renderWithProviders(<Badge content={5} />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      renderWithProviders(<Badge content={5} testId="custom-badge" />);
      expect(screen.getByTestId("custom-badge")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      renderWithProviders(<Badge content={5} className="custom-class" />);
      const badge = screen.getByTestId("badge");
      expect(badge).toHaveClass("custom-class");
    });

    it("renders numeric content", () => {
      renderWithProviders(<Badge content={42} />);
      expect(screen.getByText("42")).toBeInTheDocument();
    });

    it("renders text content", () => {
      renderWithProviders(<Badge content="NEW" />);
      expect(screen.getByText("NEW")).toBeInTheDocument();
    });
  });

  describe("Variants", () => {
    it("renders standard variant by default", () => {
      renderWithProviders(<Badge content={5} variant="standard" />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders pill variant", () => {
      renderWithProviders(<Badge content={5} variant="pill" />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders dot variant", () => {
      renderWithProviders(<Badge variant="dot" color="primary" />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("does not show content in dot variant", () => {
      renderWithProviders(<Badge content={5} variant="dot" />);
      expect(screen.queryByText("5")).not.toBeInTheDocument();
    });
  });

  describe("Colors", () => {
    it("renders with default color", () => {
      renderWithProviders(<Badge content={5} color="default" />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders with primary color", () => {
      renderWithProviders(<Badge content={5} color="primary" />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders with secondary color", () => {
      renderWithProviders(<Badge content={5} color="secondary" />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders with success color", () => {
      renderWithProviders(<Badge content={5} color="success" />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders with error color", () => {
      renderWithProviders(<Badge content={5} color="error" />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders with warning color", () => {
      renderWithProviders(<Badge content={5} color="warning" />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders with info color", () => {
      renderWithProviders(<Badge content={5} color="info" />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });
  });

  describe("Sizes", () => {
    it("renders small size", () => {
      renderWithProviders(<Badge content={5} size="small" />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders medium size by default", () => {
      renderWithProviders(<Badge content={5} size="medium" />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders large size", () => {
      renderWithProviders(<Badge content={5} size="large" />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });
  });

  describe("Max value", () => {
    it("displays value when below max", () => {
      renderWithProviders(<Badge content={50} max={99} />);
      expect(screen.getByText("50")).toBeInTheDocument();
    });

    it("displays max+ when value exceeds max", () => {
      renderWithProviders(<Badge content={150} max={99} />);
      expect(screen.getByText("99+")).toBeInTheDocument();
    });

    it("uses custom max value", () => {
      renderWithProviders(<Badge content={25} max={20} />);
      expect(screen.getByText("20+")).toBeInTheDocument();
    });

    it("displays exact max value", () => {
      renderWithProviders(<Badge content={99} max={99} />);
      expect(screen.getByText("99")).toBeInTheDocument();
    });
  });

  describe("Zero handling", () => {
    it("hides badge when content is zero by default", () => {
      renderWithProviders(<Badge content={0} />);
      expect(screen.queryByTestId("badge")).not.toBeInTheDocument();
    });

    it("shows badge when content is zero and showZero is true", () => {
      renderWithProviders(<Badge content={0} showZero />);
      expect(screen.getByText("0")).toBeInTheDocument();
    });
  });

  describe("Visibility", () => {
    it("hides badge when invisible is true", () => {
      renderWithProviders(<Badge content={5} invisible />);
      expect(screen.queryByTestId("badge")).not.toBeInTheDocument();
    });

    it("hides badge when content is undefined", () => {
      renderWithProviders(<Badge />);
      expect(screen.queryByTestId("badge")).not.toBeInTheDocument();
    });

    it("hides badge when content is null", () => {
      renderWithProviders(<Badge content={null} />);
      expect(screen.queryByTestId("badge")).not.toBeInTheDocument();
    });

    it("shows badge when content is provided", () => {
      renderWithProviders(<Badge content={5} />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });
  });

  describe("Overlay mode with children", () => {
    it("renders badge overlaid on children", () => {
      renderWithProviders(
        <Badge content={5}>
          <MailIcon />
        </Badge>,
      );
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders at top-right position by default", () => {
      renderWithProviders(
        <Badge content={5} position="top-right">
          <MailIcon />
        </Badge>,
      );
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders at top-left position", () => {
      renderWithProviders(
        <Badge content={5} position="top-left">
          <MailIcon />
        </Badge>,
      );
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders at bottom-right position", () => {
      renderWithProviders(
        <Badge content={5} position="bottom-right">
          <MailIcon />
        </Badge>,
      );
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders at bottom-left position", () => {
      renderWithProviders(
        <Badge content={5} position="bottom-left">
          <MailIcon />
        </Badge>,
      );
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders at top-center position", () => {
      renderWithProviders(
        <Badge content={5} position="top-center">
          <MailIcon />
        </Badge>,
      );
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders at bottom-center position", () => {
      renderWithProviders(
        <Badge content={5} position="bottom-center">
          <MailIcon />
        </Badge>,
      );
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("hides badge when invisible with children", () => {
      renderWithProviders(
        <Badge content={5} invisible>
          <MailIcon />
        </Badge>,
      );
      expect(screen.queryByTestId("badge")).not.toBeInTheDocument();
    });
  });

  describe("Pulse animation", () => {
    it("renders without pulse by default", () => {
      renderWithProviders(<Badge content={5} />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders with pulse animation", () => {
      renderWithProviders(<Badge content={5} pulse />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders dot variant with pulse", () => {
      renderWithProviders(<Badge variant="dot" color="error" pulse />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });
  });

  describe("Click handling", () => {
    it("calls onClick when badge is clicked", async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();

      renderWithProviders(<Badge content={5} onClick={handleClick} />);

      await user.click(screen.getByTestId("badge"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not call onClick when not provided", async () => {
      const user = userEvent.setup();

      renderWithProviders(<Badge content={5} />);

      await user.click(screen.getByTestId("badge"));
      // Should not throw
    });

    it("renders dot variant without onClick support", () => {
      renderWithProviders(<Badge variant="dot" color="success" />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });
  });

  describe("Edge cases", () => {
    it("handles negative numbers", () => {
      renderWithProviders(<Badge content={-5} />);
      expect(screen.getByText("-5")).toBeInTheDocument();
    });

    it("handles very large numbers", () => {
      renderWithProviders(<Badge content={9999} max={999} />);
      expect(screen.getByText("999+")).toBeInTheDocument();
    });

    it("handles decimal numbers", () => {
      renderWithProviders(<Badge content={3.14} />);
      expect(screen.getByText("3.14")).toBeInTheDocument();
    });

    it("handles empty string content", () => {
      renderWithProviders(<Badge content="" />);
      expect(screen.queryByTestId("badge")).not.toBeInTheDocument();
    });

    it("handles icon as content", () => {
      renderWithProviders(<Badge content={<MailIcon />} />);
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("renders all variants with all colors", () => {
      const colors: (
        | "primary"
        | "secondary"
        | "success"
        | "error"
        | "warning"
        | "info"
      )[] = ["primary", "secondary", "success", "error", "warning", "info"];

      colors.forEach((color) => {
        const { unmount } = renderWithProviders(
          <Badge content={5} color={color} testId={`badge-${color}`} />,
        );
        expect(screen.getByTestId(`badge-${color}`)).toBeInTheDocument();
        unmount();
      });
    });
  });
});
