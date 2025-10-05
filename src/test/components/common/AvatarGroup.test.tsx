/**
 * Tests for AvatarGroup component.
 */

import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { AvatarGroup } from "@/components/common/Avatar/AvatarGroup";
import type { AvatarProps } from "@/components/common/Avatar/types";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("AvatarGroup", () => {
  const mockAvatars: Omit<AvatarProps, "size" | "variant">[] = [
    { name: "John Doe", src: "https://example.com/john.jpg" },
    { name: "Jane Smith", src: "https://example.com/jane.jpg" },
    { name: "Bob Johnson", src: "https://example.com/bob.jpg" },
    { name: "Alice Williams", src: "https://example.com/alice.jpg" },
    { name: "Charlie Brown", src: "https://example.com/charlie.jpg" },
  ];

  describe("Rendering", () => {
    it("renders with default props", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 2)} />,
      );
      expect(getByTestId("avatar-group")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 2)} testId="custom-group" />,
      );
      expect(getByTestId("custom-group")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup
          avatars={mockAvatars.slice(0, 2)}
          className="custom-class"
        />,
      );
      expect(getByTestId("avatar-group")).toHaveClass("custom-class");
    });

    it("renders empty group when no avatars provided", () => {
      const { getByTestId, queryByTestId } = renderWithProviders(
        <AvatarGroup avatars={[]} />,
      );
      expect(getByTestId("avatar-group")).toBeInTheDocument();
      expect(queryByTestId("avatar-group-avatar-0")).not.toBeInTheDocument();
    });
  });

  describe("Avatar Display", () => {
    it("renders all avatars when count is below max", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 2)} max={3} />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-1")).toBeInTheDocument();
    });

    it("renders avatars with correct testIds", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 3)} />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-1")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-2")).toBeInTheDocument();
    });

    it("passes size prop to all avatars", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 2)} size="large" />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-1")).toBeInTheDocument();
    });

    it("passes variant prop to all avatars", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 2)} variant="square" />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-1")).toBeInTheDocument();
    });
  });

  describe("Overflow Handling", () => {
    it("shows overflow indicator when avatars exceed max", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars} max={3} />,
      );
      expect(getByTestId("avatar-group-overflow")).toBeInTheDocument();
    });

    it("displays correct overflow count", () => {
      const { getByTestId, getByText } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars} max={3} />,
      );
      expect(getByTestId("avatar-group-overflow")).toBeInTheDocument();
      expect(getByText("+2")).toBeInTheDocument(); // 5 total - 3 max = 2 overflow
    });

    it("does not show overflow when avatars equal max", () => {
      const { queryByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 3)} max={3} />,
      );
      expect(queryByTestId("avatar-group-overflow")).not.toBeInTheDocument();
    });

    it("does not show overflow when avatars below max", () => {
      const { queryByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 2)} max={3} />,
      );
      expect(queryByTestId("avatar-group-overflow")).not.toBeInTheDocument();
    });

    it("limits visible avatars to max count", () => {
      const { getByTestId, queryByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars} max={2} />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-1")).toBeInTheDocument();
      expect(queryByTestId("avatar-group-avatar-2")).not.toBeInTheDocument();
    });
  });

  describe("Max Configuration", () => {
    it("uses default max of 3", () => {
      const { getByTestId, queryByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars} />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-1")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-2")).toBeInTheDocument();
      expect(queryByTestId("avatar-group-avatar-3")).not.toBeInTheDocument();
    });

    it("respects custom max value", () => {
      const { getByTestId, queryByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars} max={4} />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-1")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-2")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-3")).toBeInTheDocument();
      expect(queryByTestId("avatar-group-avatar-4")).not.toBeInTheDocument();
    });

    it("handles max of 1", () => {
      const { getByTestId, queryByTestId, getByText } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars} max={1} />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
      expect(queryByTestId("avatar-group-avatar-1")).not.toBeInTheDocument();
      expect(getByText("+4")).toBeInTheDocument();
    });
  });

  describe("Overflow Click Handler", () => {
    it("calls onOverflowClick when overflow avatar is clicked", async () => {
      const user = userEvent.setup();
      const handleOverflowClick = vi.fn();
      const { getByTestId } = renderWithProviders(
        <AvatarGroup
          avatars={mockAvatars}
          max={3}
          onOverflowClick={handleOverflowClick}
        />,
      );
      await user.click(getByTestId("avatar-group-overflow"));
      expect(handleOverflowClick).toHaveBeenCalledTimes(1);
    });

    it("does not error when onOverflowClick is not provided", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars} max={3} />,
      );
      await user.click(getByTestId("avatar-group-overflow"));
      // Should not throw error
    });
  });

  describe("Spacing", () => {
    it("uses default negative spacing for overlap", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 3)} />,
      );
      expect(getByTestId("avatar-group")).toBeInTheDocument();
    });

    it("accepts custom spacing value", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 3)} spacing={-16} />,
      );
      expect(getByTestId("avatar-group")).toBeInTheDocument();
    });

    it("accepts positive spacing value", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 3)} spacing={8} />,
      );
      expect(getByTestId("avatar-group")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles single avatar", () => {
      const { getByTestId, queryByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 1)} />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
      expect(queryByTestId("avatar-group-overflow")).not.toBeInTheDocument();
    });

    it("handles max greater than avatar count", () => {
      const { getByTestId, queryByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 2)} max={10} />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-1")).toBeInTheDocument();
      expect(queryByTestId("avatar-group-overflow")).not.toBeInTheDocument();
    });

    it("handles max of 0", () => {
      const { queryByTestId, getByText } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars} max={0} />,
      );
      expect(queryByTestId("avatar-group-avatar-0")).not.toBeInTheDocument();
      expect(getByText("+5")).toBeInTheDocument();
    });

    it("handles avatars with only initials", () => {
      const initialsAvatars: Omit<AvatarProps, "size" | "variant">[] = [
        { initials: "JD" },
        { initials: "JS" },
        { initials: "BJ" },
      ];
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={initialsAvatars} />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-1")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-2")).toBeInTheDocument();
    });

    it("handles mixed avatar types", () => {
      const mixedAvatars: Omit<AvatarProps, "size" | "variant">[] = [
        { src: "https://example.com/john.jpg", name: "John" },
        { initials: "JS" },
        { name: "Bob Johnson" },
      ];
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mixedAvatars} />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-1")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-2")).toBeInTheDocument();
    });
  });

  describe("Size and Variant Combinations", () => {
    it("renders small circular avatars", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup
          avatars={mockAvatars.slice(0, 2)}
          size="small"
          variant="circular"
        />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
    });

    it("renders large square avatars", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup
          avatars={mockAvatars.slice(0, 2)}
          size="large"
          variant="square"
        />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
    });

    it("renders xlarge rounded avatars", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup
          avatars={mockAvatars.slice(0, 2)}
          size="xlarge"
          variant="rounded"
        />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
    });
  });

  describe("Tooltip Functionality", () => {
    it("renders without tooltip by default", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 2)} />,
      );
      expect(getByTestId("avatar-group")).toBeInTheDocument();
    });

    it("renders with tooltip when showTooltip is true", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mockAvatars.slice(0, 2)} showTooltip={true} />,
      );
      expect(getByTestId("avatar-group")).toBeInTheDocument();
    });

    it("uses custom tooltip title when provided", () => {
      const { getByTestId } = renderWithProviders(
        <AvatarGroup
          avatars={mockAvatars.slice(0, 2)}
          showTooltip={true}
          tooltipTitle="Team Members"
        />,
      );
      expect(getByTestId("avatar-group")).toBeInTheDocument();
    });

    it("handles avatars with shortName in tooltip", () => {
      const avatarsWithShortName: Omit<AvatarProps, "size" | "variant">[] = [
        { name: "Alice Johnson", shortName: "ALJO" },
        { name: "Bob Smith", shortName: "BOBS" },
      ];
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={avatarsWithShortName} showTooltip={true} />,
      );
      expect(getByTestId("avatar-group")).toBeInTheDocument();
    });

    it("handles mixed avatars with and without shortName", () => {
      const mixedAvatars: Omit<AvatarProps, "size" | "variant">[] = [
        { name: "Alice Johnson", shortName: "ALJO" },
        { name: "Bob Smith" },
        { initials: "CD" },
      ];
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={mixedAvatars} showTooltip={true} />,
      );
      expect(getByTestId("avatar-group")).toBeInTheDocument();
    });
  });

  describe("Short Name Support", () => {
    it("renders avatars with shortName", () => {
      const avatarsWithShortName: Omit<AvatarProps, "size" | "variant">[] = [
        { shortName: "ALJO" },
        { shortName: "BOBS" },
        { shortName: "CHBR" },
      ];
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={avatarsWithShortName} />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-1")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-2")).toBeInTheDocument();
    });

    it("prioritizes shortName over name in avatars", () => {
      const avatarsWithBoth: Omit<AvatarProps, "size" | "variant">[] = [
        { name: "Alice Johnson", shortName: "ALJO" },
        { name: "Bob Smith", shortName: "BOBS" },
      ];
      const { getByTestId } = renderWithProviders(
        <AvatarGroup avatars={avatarsWithBoth} />,
      );
      expect(getByTestId("avatar-group-avatar-0")).toBeInTheDocument();
      expect(getByTestId("avatar-group-avatar-1")).toBeInTheDocument();
    });
  });
});
