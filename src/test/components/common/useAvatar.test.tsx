/**
 * Tests for useAvatar hook.
 */

import StarIcon from "@mui/icons-material/Star";
import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useAvatar } from "@/components/common/Avatar/useAvatar";

describe("useAvatar", () => {
  describe("Display Initials", () => {
    it("returns provided initials in uppercase", () => {
      const { result } = renderHook(() => useAvatar({ initials: "jd" }));
      expect(result.current.displayInitials).toBe("JD");
    });

    it("truncates initials to 2 characters", () => {
      const { result } = renderHook(() => useAvatar({ initials: "ABCD" }));
      expect(result.current.displayInitials).toBe("AB");
    });

    it("generates initials from full name", () => {
      const { result } = renderHook(() => useAvatar({ name: "John Doe" }));
      expect(result.current.displayInitials).toBe("JD");
    });

    it("generates initials from single name", () => {
      const { result } = renderHook(() => useAvatar({ name: "John" }));
      expect(result.current.displayInitials).toBe("JO");
    });

    it("generates initials from name with multiple parts", () => {
      const { result } = renderHook(() =>
        useAvatar({ name: "John Michael Doe" }),
      );
      expect(result.current.displayInitials).toBe("JD");
    });

    it("handles name with extra whitespace", () => {
      const { result } = renderHook(() =>
        useAvatar({ name: "  John   Doe  " }),
      );
      expect(result.current.displayInitials).toBe("JD");
    });

    it("prioritizes shortName over initials and name", () => {
      const { result } = renderHook(() =>
        useAvatar({ shortName: "ALJO", initials: "AB", name: "John Doe" }),
      );
      expect(result.current.displayInitials).toBe("ALJO");
    });

    it("prioritizes initials over name", () => {
      const { result } = renderHook(() =>
        useAvatar({ initials: "AB", name: "John Doe" }),
      );
      expect(result.current.displayInitials).toBe("AB");
    });

    it("returns empty string when no initials or name provided", () => {
      const { result } = renderHook(() => useAvatar({}));
      expect(result.current.displayInitials).toBe("");
    });

    it("handles empty name string", () => {
      const { result } = renderHook(() => useAvatar({ name: "" }));
      expect(result.current.displayInitials).toBe("");
    });

    it("handles whitespace-only name", () => {
      const { result } = renderHook(() => useAvatar({ name: "   " }));
      expect(result.current.displayInitials).toBe("");
    });
  });

  describe("Short Name Display", () => {
    it("returns shortName in uppercase", () => {
      const { result } = renderHook(() => useAvatar({ shortName: "aljo" }));
      expect(result.current.displayInitials).toBe("ALJO");
    });

    it("truncates shortName to 4 characters", () => {
      const { result } = renderHook(() => useAvatar({ shortName: "ABCDEF" }));
      expect(result.current.displayInitials).toBe("ABCD");
    });

    it("handles 2-character shortName", () => {
      const { result } = renderHook(() => useAvatar({ shortName: "AB" }));
      expect(result.current.displayInitials).toBe("AB");
    });

    it("handles 3-character shortName", () => {
      const { result } = renderHook(() => useAvatar({ shortName: "ABC" }));
      expect(result.current.displayInitials).toBe("ABC");
    });

    it("handles 4-character shortName", () => {
      const { result } = renderHook(() => useAvatar({ shortName: "ABCD" }));
      expect(result.current.displayInitials).toBe("ABCD");
    });

    it("prioritizes shortName over initials", () => {
      const { result } = renderHook(() =>
        useAvatar({ shortName: "ALJO", initials: "JD" }),
      );
      expect(result.current.displayInitials).toBe("ALJO");
    });

    it("prioritizes shortName over name", () => {
      const { result } = renderHook(() =>
        useAvatar({ shortName: "ALJO", name: "John Doe" }),
      );
      expect(result.current.displayInitials).toBe("ALJO");
    });
  });

  describe("Display Alt Text", () => {
    it("returns name as alt text when provided", () => {
      const { result } = renderHook(() => useAvatar({ name: "John Doe" }));
      expect(result.current.displayAlt).toBe("John Doe");
    });

    it("returns initials as alt text when name not provided", () => {
      const { result } = renderHook(() => useAvatar({ initials: "JD" }));
      expect(result.current.displayAlt).toBe("JD");
    });

    it("prioritizes name over initials for alt text", () => {
      const { result } = renderHook(() =>
        useAvatar({ name: "John Doe", initials: "AB" }),
      );
      expect(result.current.displayAlt).toBe("John Doe");
    });

    it('returns default "Avatar" when no name or initials', () => {
      const { result } = renderHook(() => useAvatar({}));
      expect(result.current.displayAlt).toBe("Avatar");
    });
  });

  describe("Has Image", () => {
    it("returns true when src is provided", () => {
      const { result } = renderHook(() =>
        useAvatar({ src: "https://example.com/avatar.jpg" }),
      );
      expect(result.current.hasImage).toBe(true);
    });

    it("returns false when src is not provided", () => {
      const { result } = renderHook(() => useAvatar({}));
      expect(result.current.hasImage).toBe(false);
    });

    it("returns false when src is empty string", () => {
      const { result } = renderHook(() => useAvatar({ src: "" }));
      expect(result.current.hasImage).toBe(false);
    });

    it("returns false when src is undefined", () => {
      const { result } = renderHook(() => useAvatar({ src: undefined }));
      expect(result.current.hasImage).toBe(false);
    });
  });

  describe("Has Icon", () => {
    it("returns true when icon is provided", () => {
      const { result } = renderHook(() => useAvatar({ icon: <StarIcon /> }));
      expect(result.current.hasIcon).toBe(true);
    });

    it("returns false when icon is not provided", () => {
      const { result } = renderHook(() => useAvatar({}));
      expect(result.current.hasIcon).toBe(false);
    });

    it("returns false when icon is undefined", () => {
      const { result } = renderHook(() => useAvatar({ icon: undefined }));
      expect(result.current.hasIcon).toBe(false);
    });
  });

  describe("Has Initials", () => {
    it("returns true when initials are provided and no image/icon", () => {
      const { result } = renderHook(() => useAvatar({ initials: "JD" }));
      expect(result.current.hasInitials).toBe(true);
    });

    it("returns true when name is provided and no image/icon", () => {
      const { result } = renderHook(() => useAvatar({ name: "John Doe" }));
      expect(result.current.hasInitials).toBe(true);
    });

    it("returns false when image is provided", () => {
      const { result } = renderHook(() =>
        useAvatar({ src: "https://example.com/avatar.jpg", initials: "JD" }),
      );
      expect(result.current.hasInitials).toBe(false);
    });

    it("returns false when icon is provided", () => {
      const { result } = renderHook(() =>
        useAvatar({ icon: <StarIcon />, initials: "JD" }),
      );
      expect(result.current.hasInitials).toBe(false);
    });

    it("returns false when no initials or name", () => {
      const { result } = renderHook(() => useAvatar({}));
      expect(result.current.hasInitials).toBe(false);
    });
  });

  describe("Priority Logic", () => {
    it("prioritizes image over icon and initials", () => {
      const { result } = renderHook(() =>
        useAvatar({
          src: "https://example.com/avatar.jpg",
          icon: <StarIcon />,
          initials: "JD",
        }),
      );
      expect(result.current.hasImage).toBe(true);
      expect(result.current.hasIcon).toBe(true);
      expect(result.current.hasInitials).toBe(false);
    });

    it("prioritizes icon over initials when no image", () => {
      const { result } = renderHook(() =>
        useAvatar({
          icon: <StarIcon />,
          initials: "JD",
        }),
      );
      expect(result.current.hasImage).toBe(false);
      expect(result.current.hasIcon).toBe(true);
      expect(result.current.hasInitials).toBe(false);
    });

    it("shows initials when no image or icon", () => {
      const { result } = renderHook(() => useAvatar({ initials: "JD" }));
      expect(result.current.hasImage).toBe(false);
      expect(result.current.hasIcon).toBe(false);
      expect(result.current.hasInitials).toBe(true);
    });
  });

  describe("Memoization", () => {
    it("memoizes displayInitials based on initials and name", () => {
      const { result, rerender } = renderHook(
        ({ initials, name }) => useAvatar({ initials, name }),
        {
          initialProps: {
            initials: "JD",
            name: undefined as string | undefined,
          },
        },
      );

      const firstInitials = result.current.displayInitials;
      rerender({ initials: "JD", name: undefined });
      expect(result.current.displayInitials).toBe(firstInitials);
    });

    it("updates displayInitials when initials change", () => {
      const { result, rerender } = renderHook(
        ({ initials }) => useAvatar({ initials }),
        {
          initialProps: { initials: "JD" },
        },
      );

      expect(result.current.displayInitials).toBe("JD");
      rerender({ initials: "AB" });
      expect(result.current.displayInitials).toBe("AB");
    });

    it("updates displayInitials when name changes", () => {
      const { result, rerender } = renderHook(
        ({ name }) => useAvatar({ name }),
        {
          initialProps: { name: "John Doe" },
        },
      );

      expect(result.current.displayInitials).toBe("JD");
      rerender({ name: "Alice Brown" });
      expect(result.current.displayInitials).toBe("AB");
    });

    it("memoizes displayAlt based on name and initials", () => {
      const { result, rerender } = renderHook(
        ({ name, initials }) => useAvatar({ name, initials }),
        {
          initialProps: {
            name: "John Doe",
            initials: undefined as string | undefined,
          },
        },
      );

      const firstAlt = result.current.displayAlt;
      rerender({ name: "John Doe", initials: undefined });
      expect(result.current.displayAlt).toBe(firstAlt);
    });

    it("memoizes hasImage based on src", () => {
      const { result, rerender } = renderHook(({ src }) => useAvatar({ src }), {
        initialProps: { src: "https://example.com/avatar.jpg" },
      });

      const firstHasImage = result.current.hasImage;
      rerender({ src: "https://example.com/avatar.jpg" });
      expect(result.current.hasImage).toBe(firstHasImage);
    });

    it("memoizes hasIcon based on icon", () => {
      const icon = <StarIcon />;
      const { result, rerender } = renderHook(
        ({ icon }) => useAvatar({ icon }),
        {
          initialProps: { icon },
        },
      );

      const firstHasIcon = result.current.hasIcon;
      rerender({ icon });
      expect(result.current.hasIcon).toBe(firstHasIcon);
    });

    it("memoizes hasInitials based on hasImage, hasIcon, and displayInitials", () => {
      const { result, rerender } = renderHook(
        ({ initials }) => useAvatar({ initials }),
        {
          initialProps: { initials: "JD" },
        },
      );

      const firstHasInitials = result.current.hasInitials;
      rerender({ initials: "JD" });
      expect(result.current.hasInitials).toBe(firstHasInitials);
    });
  });

  describe("Edge Cases", () => {
    it("handles all undefined props", () => {
      const { result } = renderHook(() =>
        useAvatar({
          src: undefined,
          initials: undefined,
          name: undefined,
          icon: undefined,
        }),
      );
      expect(result.current.displayInitials).toBe("");
      expect(result.current.displayAlt).toBe("Avatar");
      expect(result.current.hasImage).toBe(false);
      expect(result.current.hasIcon).toBe(false);
      expect(result.current.hasInitials).toBe(false);
    });

    it("handles special characters in name", () => {
      const { result } = renderHook(() => useAvatar({ name: "John O'Brien" }));
      expect(result.current.displayInitials).toBe("JO");
    });

    it("handles numbers in name", () => {
      const { result } = renderHook(() => useAvatar({ name: "John 123" }));
      expect(result.current.displayInitials).toBe("J1");
    });

    it("handles unicode characters in name", () => {
      const { result } = renderHook(() => useAvatar({ name: "José García" }));
      expect(result.current.displayInitials).toBe("JG");
    });
  });
});
