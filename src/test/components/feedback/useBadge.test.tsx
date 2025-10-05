/**
 * Tests for useBadge hook.
 */

import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useBadge } from "@/components/feedback/Badge/useBadge";

describe("useBadge", () => {
  describe("Display content", () => {
    it("returns numeric content as-is when below max", () => {
      const { result } = renderHook(() => useBadge({ content: 50, max: 99 }));
      expect(result.current.displayContent).toBe(50);
    });

    it("returns max+ when content exceeds max", () => {
      const { result } = renderHook(() => useBadge({ content: 150, max: 99 }));
      expect(result.current.displayContent).toBe("99+");
    });

    it("returns text content as-is", () => {
      const { result } = renderHook(() => useBadge({ content: "NEW" }));
      expect(result.current.displayContent).toBe("NEW");
    });

    it("returns null when content is undefined", () => {
      const { result } = renderHook(() => useBadge({}));
      expect(result.current.displayContent).toBeNull();
    });

    it("returns null when content is null", () => {
      const { result } = renderHook(() => useBadge({ content: null }));
      expect(result.current.displayContent).toBeNull();
    });

    it("returns null for zero when showZero is false", () => {
      const { result } = renderHook(() =>
        useBadge({ content: 0, showZero: false }),
      );
      expect(result.current.displayContent).toBeNull();
    });

    it("returns zero when showZero is true", () => {
      const { result } = renderHook(() =>
        useBadge({ content: 0, showZero: true }),
      );
      expect(result.current.displayContent).toBe(0);
    });
  });

  describe("Visibility", () => {
    it("returns visible when content is provided", () => {
      const { result } = renderHook(() => useBadge({ content: 5 }));
      expect(result.current.isVisible).toBe(true);
    });

    it("returns not visible when content is undefined", () => {
      const { result } = renderHook(() => useBadge({}));
      expect(result.current.isVisible).toBe(false);
    });

    it("returns not visible when invisible is true", () => {
      const { result } = renderHook(() =>
        useBadge({ content: 5, invisible: true }),
      );
      expect(result.current.isVisible).toBe(false);
    });

    it("returns not visible for zero without showZero", () => {
      const { result } = renderHook(() =>
        useBadge({ content: 0, showZero: false }),
      );
      expect(result.current.isVisible).toBe(false);
    });

    it("returns visible for zero with showZero", () => {
      const { result } = renderHook(() =>
        useBadge({ content: 0, showZero: true }),
      );
      expect(result.current.isVisible).toBe(true);
    });
  });

  describe("Numeric detection", () => {
    it("detects numeric content", () => {
      const { result } = renderHook(() => useBadge({ content: 42 }));
      expect(result.current.isNumeric).toBe(true);
    });

    it("detects non-numeric content", () => {
      const { result } = renderHook(() => useBadge({ content: "text" }));
      expect(result.current.isNumeric).toBe(false);
    });

    it("detects zero as numeric", () => {
      const { result } = renderHook(() => useBadge({ content: 0 }));
      expect(result.current.isNumeric).toBe(true);
    });

    it("detects negative numbers as numeric", () => {
      const { result } = renderHook(() => useBadge({ content: -5 }));
      expect(result.current.isNumeric).toBe(true);
    });

    it("detects decimals as numeric", () => {
      const { result } = renderHook(() => useBadge({ content: 3.14 }));
      expect(result.current.isNumeric).toBe(true);
    });
  });

  describe("Over max detection", () => {
    it("detects when value exceeds max", () => {
      const { result } = renderHook(() => useBadge({ content: 150, max: 99 }));
      expect(result.current.isOverMax).toBe(true);
    });

    it("detects when value is below max", () => {
      const { result } = renderHook(() => useBadge({ content: 50, max: 99 }));
      expect(result.current.isOverMax).toBe(false);
    });

    it("detects when value equals max", () => {
      const { result } = renderHook(() => useBadge({ content: 99, max: 99 }));
      expect(result.current.isOverMax).toBe(false);
    });

    it("returns false for non-numeric content", () => {
      const { result } = renderHook(() =>
        useBadge({ content: "text", max: 99 }),
      );
      expect(result.current.isOverMax).toBe(false);
    });
  });

  describe("Max value handling", () => {
    it("uses default max of 99", () => {
      const { result } = renderHook(() => useBadge({ content: 100 }));
      expect(result.current.displayContent).toBe("99+");
    });

    it("uses custom max value", () => {
      const { result } = renderHook(() => useBadge({ content: 25, max: 20 }));
      expect(result.current.displayContent).toBe("20+");
    });

    it("handles max of 1", () => {
      const { result } = renderHook(() => useBadge({ content: 5, max: 1 }));
      expect(result.current.displayContent).toBe("1+");
    });

    it("handles very large max", () => {
      const { result } = renderHook(() =>
        useBadge({ content: 5000, max: 9999 }),
      );
      expect(result.current.displayContent).toBe(5000);
    });
  });

  describe("Edge cases", () => {
    it("handles negative numbers", () => {
      const { result } = renderHook(() => useBadge({ content: -5 }));
      expect(result.current.displayContent).toBe(-5);
      expect(result.current.isNumeric).toBe(true);
    });

    it("handles decimal numbers", () => {
      const { result } = renderHook(() => useBadge({ content: 3.14 }));
      expect(result.current.displayContent).toBe(3.14);
    });

    it("handles empty string", () => {
      const { result } = renderHook(() => useBadge({ content: "" }));
      expect(result.current.displayContent).toBe("");
      expect(result.current.isVisible).toBe(false);
    });

    it("handles boolean content", () => {
      const { result } = renderHook(() =>
        useBadge({ content: true as unknown as string }),
      );
      expect(result.current.isNumeric).toBe(false);
    });
  });

  describe("Memoization", () => {
    it("returns consistent results with same inputs", () => {
      const { result, rerender } = renderHook(
        ({ content, max }) => useBadge({ content, max }),
        {
          initialProps: { content: 50, max: 99 },
        },
      );

      const firstDisplay = result.current.displayContent;
      const firstVisible = result.current.isVisible;

      rerender({ content: 50, max: 99 });

      expect(result.current.displayContent).toBe(firstDisplay);
      expect(result.current.isVisible).toBe(firstVisible);
    });

    it("updates when content changes", () => {
      const { result, rerender } = renderHook(
        ({ content }: { content: number }) => useBadge({ content }),
        {
          initialProps: { content: 50 },
        },
      );

      expect(result.current.displayContent).toBe(50);

      rerender({ content: 75 });

      expect(result.current.displayContent).toBe(75);
    });

    it("updates when max changes", () => {
      const { result, rerender } = renderHook(
        ({ max }: { max: number }) => useBadge({ content: 50, max }),
        {
          initialProps: { max: 99 },
        },
      );

      expect(result.current.displayContent).toBe(50);

      rerender({ max: 40 });

      expect(result.current.displayContent).toBe("40+");
    });

    it("updates when showZero changes", () => {
      const { result, rerender } = renderHook(
        ({ showZero }: { showZero: boolean }) =>
          useBadge({ content: 0, showZero }),
        {
          initialProps: { showZero: false },
        },
      );

      expect(result.current.isVisible).toBe(false);

      rerender({ showZero: true });

      expect(result.current.isVisible).toBe(true);
    });

    it("updates when invisible changes", () => {
      const { result, rerender } = renderHook(
        ({ invisible }: { invisible: boolean }) =>
          useBadge({ content: 5, invisible }),
        {
          initialProps: { invisible: false },
        },
      );

      expect(result.current.isVisible).toBe(true);

      rerender({ invisible: true });

      expect(result.current.isVisible).toBe(false);
    });
  });
});
