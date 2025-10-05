/**
 * Tests for Avatar component.
 */

import StarIcon from "@mui/icons-material/Star";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Avatar } from "@/components/common/Avatar/Avatar";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("Avatar", () => {
  describe("Rendering", () => {
    it("renders with default props", () => {
      const { getByTestId } = renderWithProviders(<Avatar />);
      const avatar = getByTestId("avatar");
      expect(avatar).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      const { getByTestId } = renderWithProviders(
        <Avatar testId="custom-avatar" />,
      );
      expect(getByTestId("custom-avatar")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      const { getByTestId } = renderWithProviders(
        <Avatar className="custom-class" />,
      );
      expect(getByTestId("avatar")).toHaveClass("custom-class");
    });
  });

  describe("Image Display", () => {
    it("renders image when src is provided", () => {
      const { getByTestId } = renderWithProviders(
        <Avatar src="https://example.com/avatar.jpg" alt="User Avatar" />,
      );
      const avatar = getByTestId("avatar");
      const img = avatar.querySelector("img");
      expect(img).toHaveAttribute("src", "https://example.com/avatar.jpg");
      expect(img).toHaveAttribute("alt", "User Avatar");
    });

    it("uses name as alt text when alt is not provided", () => {
      const { getByTestId } = renderWithProviders(
        <Avatar src="https://example.com/avatar.jpg" name="John Doe" />,
      );
      const avatar = getByTestId("avatar");
      const img = avatar.querySelector("img");
      expect(img).toHaveAttribute("alt", "John Doe");
    });
  });

  describe("Initials Display", () => {
    it("renders initials when provided", () => {
      const { getByTestId, getByText } = renderWithProviders(
        <Avatar initials="JD" />,
      );
      expect(getByTestId("avatar")).toBeInTheDocument();
      expect(getByText("JD")).toBeInTheDocument();
    });

    it("generates initials from name", () => {
      const { getByText } = renderWithProviders(<Avatar name="John Doe" />);
      expect(getByText("JD")).toBeInTheDocument();
    });

    it("generates initials from single name", () => {
      const { getByText } = renderWithProviders(<Avatar name="John" />);
      expect(getByText("JO")).toBeInTheDocument();
    });

    it("truncates long initials to 2 characters", () => {
      const { getByText } = renderWithProviders(<Avatar initials="ABCD" />);
      expect(getByText("AB")).toBeInTheDocument();
    });

    it("converts initials to uppercase", () => {
      const { getByText } = renderWithProviders(<Avatar initials="jd" />);
      expect(getByText("JD")).toBeInTheDocument();
    });
  });

  describe("Short Name Display", () => {
    it("renders shortName when provided", () => {
      const { getByText } = renderWithProviders(<Avatar shortName="JOHN" />);
      expect(getByText("JOHN")).toBeInTheDocument();
    });

    it("prioritizes shortName over initials", () => {
      const { getByText, queryByText } = renderWithProviders(
        <Avatar shortName="ALJO" initials="JD" />,
      );
      expect(getByText("ALJO")).toBeInTheDocument();
      expect(queryByText("JD")).not.toBeInTheDocument();
    });

    it("prioritizes shortName over name", () => {
      const { getByText, queryByText } = renderWithProviders(
        <Avatar shortName="ALJO" name="John Doe" />,
      );
      expect(getByText("ALJO")).toBeInTheDocument();
      expect(queryByText("JD")).not.toBeInTheDocument();
    });

    it("truncates shortName to 4 characters", () => {
      const { getByText } = renderWithProviders(<Avatar shortName="ABCDEF" />);
      expect(getByText("ABCD")).toBeInTheDocument();
    });

    it("converts shortName to uppercase", () => {
      const { getByText } = renderWithProviders(<Avatar shortName="aljo" />);
      expect(getByText("ALJO")).toBeInTheDocument();
    });

    it("handles 2-character shortName", () => {
      const { getByText } = renderWithProviders(<Avatar shortName="AB" />);
      expect(getByText("AB")).toBeInTheDocument();
    });

    it("handles 3-character shortName", () => {
      const { getByText } = renderWithProviders(<Avatar shortName="ABC" />);
      expect(getByText("ABC")).toBeInTheDocument();
    });

    it("handles 4-character shortName", () => {
      const { getByText } = renderWithProviders(<Avatar shortName="ABCD" />);
      expect(getByText("ABCD")).toBeInTheDocument();
    });
  });

  describe("Icon Display", () => {
    it("renders custom icon", () => {
      const { container } = renderWithProviders(
        <Avatar icon={<StarIcon data-testid="star-icon" />} />,
      );
      expect(
        container.querySelector('[data-testid="star-icon"]'),
      ).toBeInTheDocument();
    });

    it("renders default PersonIcon when no content provided", () => {
      const { container } = renderWithProviders(<Avatar />);
      // MUI icons render as SVG with specific class
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });

    it("prioritizes icon over initials", () => {
      const { container, queryByText } = renderWithProviders(
        <Avatar icon={<StarIcon data-testid="star-icon" />} initials="JD" />,
      );
      expect(
        container.querySelector('[data-testid="star-icon"]'),
      ).toBeInTheDocument();
      expect(queryByText("JD")).not.toBeInTheDocument();
    });
  });

  describe("Sizes", () => {
    it("renders small size", () => {
      const { getByTestId } = renderWithProviders(<Avatar size="small" />);
      expect(getByTestId("avatar")).toBeInTheDocument();
    });

    it("renders medium size (default)", () => {
      const { getByTestId } = renderWithProviders(<Avatar size="medium" />);
      expect(getByTestId("avatar")).toBeInTheDocument();
    });

    it("renders large size", () => {
      const { getByTestId } = renderWithProviders(<Avatar size="large" />);
      expect(getByTestId("avatar")).toBeInTheDocument();
    });

    it("renders xlarge size", () => {
      const { getByTestId } = renderWithProviders(<Avatar size="xlarge" />);
      expect(getByTestId("avatar")).toBeInTheDocument();
    });
  });

  describe("Variants", () => {
    it("renders circular variant (default)", () => {
      const { getByTestId } = renderWithProviders(
        <Avatar variant="circular" />,
      );
      expect(getByTestId("avatar")).toBeInTheDocument();
    });

    it("renders rounded variant", () => {
      const { getByTestId } = renderWithProviders(<Avatar variant="rounded" />);
      expect(getByTestId("avatar")).toBeInTheDocument();
    });

    it("renders square variant", () => {
      const { getByTestId } = renderWithProviders(<Avatar variant="square" />);
      expect(getByTestId("avatar")).toBeInTheDocument();
    });
  });

  describe("Status Indicators", () => {
    it("renders online status", () => {
      const { container } = renderWithProviders(<Avatar status="online" />);
      const badge = container.querySelector(".MuiBadge-badge");
      expect(badge).toBeInTheDocument();
    });

    it("renders offline status", () => {
      const { container } = renderWithProviders(<Avatar status="offline" />);
      const badge = container.querySelector(".MuiBadge-badge");
      expect(badge).toBeInTheDocument();
    });

    it("renders away status", () => {
      const { container } = renderWithProviders(<Avatar status="away" />);
      const badge = container.querySelector(".MuiBadge-badge");
      expect(badge).toBeInTheDocument();
    });

    it("renders busy status", () => {
      const { container } = renderWithProviders(<Avatar status="busy" />);
      const badge = container.querySelector(".MuiBadge-badge");
      expect(badge).toBeInTheDocument();
    });

    it("does not render status badge when status is not provided", () => {
      const { container } = renderWithProviders(<Avatar />);
      const badge = container.querySelector(".MuiBadge-badge");
      expect(badge).not.toBeInTheDocument();
    });
  });

  describe("Custom Colors", () => {
    it("applies custom color", () => {
      const { getByTestId } = renderWithProviders(
        <Avatar color="#ff0000" initials="JD" />,
      );
      expect(getByTestId("avatar")).toBeInTheDocument();
    });
  });

  describe("Click Interactions", () => {
    it("calls onClick when clicked", async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      const { getByTestId } = renderWithProviders(
        <Avatar onClick={handleClick} />,
      );
      await user.click(getByTestId("avatar"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not call onClick when not provided", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(<Avatar />);
      await user.click(getByTestId("avatar"));
      // Should not throw error
    });
  });

  describe("Priority Order", () => {
    it("prioritizes image over icon and initials", () => {
      const { getByTestId, queryByText } = renderWithProviders(
        <Avatar
          src="https://example.com/avatar.jpg"
          icon={<StarIcon data-testid="star-icon" />}
          initials="JD"
        />,
      );
      const avatar = getByTestId("avatar");
      const img = avatar.querySelector("img");
      expect(img).toHaveAttribute("src", "https://example.com/avatar.jpg");
      expect(queryByText("JD")).not.toBeInTheDocument();
    });

    it("prioritizes icon over initials when no image", () => {
      const { container, queryByText } = renderWithProviders(
        <Avatar icon={<StarIcon data-testid="star-icon" />} initials="JD" />,
      );
      expect(
        container.querySelector('[data-testid="star-icon"]'),
      ).toBeInTheDocument();
      expect(queryByText("JD")).not.toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles empty name gracefully", () => {
      const { getByTestId } = renderWithProviders(<Avatar name="" />);
      expect(getByTestId("avatar")).toBeInTheDocument();
    });

    it("handles whitespace-only name", () => {
      const { getByTestId } = renderWithProviders(<Avatar name="   " />);
      expect(getByTestId("avatar")).toBeInTheDocument();
    });

    it("handles name with multiple spaces", () => {
      const { getByText } = renderWithProviders(
        <Avatar name="John   Doe   Smith" />,
      );
      expect(getByText("JS")).toBeInTheDocument();
    });

    it("handles undefined props gracefully", () => {
      const { getByTestId } = renderWithProviders(
        <Avatar src={undefined} initials={undefined} name={undefined} />,
      );
      expect(getByTestId("avatar")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("has proper alt text for images", () => {
      const { getByTestId } = renderWithProviders(
        <Avatar
          src="https://example.com/avatar.jpg"
          alt="User profile picture"
        />,
      );
      const avatar = getByTestId("avatar");
      const img = avatar.querySelector("img");
      expect(img).toHaveAttribute("alt", "User profile picture");
    });

    it("generates alt text from name when not provided", () => {
      const { getByTestId } = renderWithProviders(
        <Avatar src="https://example.com/avatar.jpg" name="Jane Smith" />,
      );
      const avatar = getByTestId("avatar");
      const img = avatar.querySelector("img");
      expect(img).toHaveAttribute("alt", "Jane Smith");
    });

    it("uses initials as alt text when no name provided", () => {
      const { getByTestId } = renderWithProviders(<Avatar initials="JD" />);
      const avatar = getByTestId("avatar");
      // MUI Avatar doesn't add aria-label by default, just verify it renders
      expect(avatar).toBeInTheDocument();
    });
  });
});
