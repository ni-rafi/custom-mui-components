/**
 * Tests for useFormLayout hook.
 */

import { act, renderHook } from "@testing-library/react";
import type React from "react";
import { describe, expect, it, vi } from "vitest";

import type { FormSection } from "@/components/forms/FormLayout/types";
import { useFormLayout } from "@/components/forms/FormLayout/useFormLayout";

describe("useFormLayout", () => {
  describe("Initialization", () => {
    it("initializes with empty collapsed sections", () => {
      const { result } = renderHook(() => useFormLayout({}));
      expect(result.current.collapsedSections.size).toBe(0);
    });

    it("initializes with default collapsed sections", () => {
      const sections: FormSection[] = [
        {
          id: "section1",
          content: <div>Content</div>,
          collapsible: true,
          defaultCollapsed: true,
        },
        {
          id: "section2",
          content: <div>Content</div>,
          collapsible: true,
          defaultCollapsed: false,
        },
      ];

      const { result } = renderHook(() => useFormLayout({ sections }));
      expect(result.current.collapsedSections.has("section1")).toBe(true);
      expect(result.current.collapsedSections.has("section2")).toBe(false);
    });

    it("does not disable submit by default", () => {
      const { result } = renderHook(() => useFormLayout({}));
      expect(result.current.isSubmitDisabled).toBe(false);
    });
  });

  describe("Toggle Section", () => {
    it("collapses an expanded section", () => {
      const { result } = renderHook(() => useFormLayout({}));

      act(() => {
        result.current.toggleSection("section1");
      });

      expect(result.current.collapsedSections.has("section1")).toBe(true);
    });

    it("expands a collapsed section", () => {
      const sections: FormSection[] = [
        {
          id: "section1",
          content: <div>Content</div>,
          collapsible: true,
          defaultCollapsed: true,
        },
      ];

      const { result } = renderHook(() => useFormLayout({ sections }));
      expect(result.current.collapsedSections.has("section1")).toBe(true);

      act(() => {
        result.current.toggleSection("section1");
      });

      expect(result.current.collapsedSections.has("section1")).toBe(false);
    });

    it("toggles section multiple times", () => {
      const { result } = renderHook(() => useFormLayout({}));

      act(() => {
        result.current.toggleSection("section1");
      });
      expect(result.current.collapsedSections.has("section1")).toBe(true);

      act(() => {
        result.current.toggleSection("section1");
      });
      expect(result.current.collapsedSections.has("section1")).toBe(false);

      act(() => {
        result.current.toggleSection("section1");
      });
      expect(result.current.collapsedSections.has("section1")).toBe(true);
    });

    it("handles multiple sections independently", () => {
      const { result } = renderHook(() => useFormLayout({}));

      act(() => {
        result.current.toggleSection("section1");
        result.current.toggleSection("section2");
      });

      expect(result.current.collapsedSections.has("section1")).toBe(true);
      expect(result.current.collapsedSections.has("section2")).toBe(true);

      act(() => {
        result.current.toggleSection("section1");
      });

      expect(result.current.collapsedSections.has("section1")).toBe(false);
      expect(result.current.collapsedSections.has("section2")).toBe(true);
    });
  });

  describe("Form Submission", () => {
    it("calls onSubmit when handleSubmit is invoked", () => {
      const onSubmit = vi.fn();
      const { result } = renderHook(() => useFormLayout({ onSubmit }));

      const preventDefault = vi.fn();
      const mockEvent = {
        preventDefault,
      } as unknown as React.FormEvent<HTMLFormElement>;

      act(() => {
        result.current.handleSubmit(mockEvent);
      });

      expect(preventDefault).toHaveBeenCalled();
      expect(onSubmit).toHaveBeenCalledWith(mockEvent);
    });

    it("does not call onSubmit when loading", () => {
      const onSubmit = vi.fn();
      const { result } = renderHook(() =>
        useFormLayout({ onSubmit, loading: true }),
      );

      const preventDefault = vi.fn();
      const mockEvent = {
        preventDefault,
      } as unknown as React.FormEvent<HTMLFormElement>;

      act(() => {
        result.current.handleSubmit(mockEvent);
      });

      expect(preventDefault).toHaveBeenCalled();
      expect(onSubmit).not.toHaveBeenCalled();
    });

    it("does not call onSubmit when not provided", () => {
      const { result } = renderHook(() => useFormLayout({}));

      const preventDefault = vi.fn();
      const mockEvent = {
        preventDefault,
      } as unknown as React.FormEvent<HTMLFormElement>;

      act(() => {
        result.current.handleSubmit(mockEvent);
      });

      expect(preventDefault).toHaveBeenCalled();
    });

    it("always prevents default form behavior", () => {
      const onSubmit = vi.fn();
      const { result } = renderHook(() => useFormLayout({ onSubmit }));

      const preventDefault = vi.fn();
      const mockEvent = {
        preventDefault,
      } as unknown as React.FormEvent<HTMLFormElement>;

      act(() => {
        result.current.handleSubmit(mockEvent);
      });

      expect(preventDefault).toHaveBeenCalled();
    });
  });

  describe("Submit Disabled State", () => {
    it("disables submit when loading", () => {
      const { result } = renderHook(() => useFormLayout({ loading: true }));
      expect(result.current.isSubmitDisabled).toBe(true);
    });

    it("enables submit when not loading", () => {
      const { result } = renderHook(() => useFormLayout({ loading: false }));
      expect(result.current.isSubmitDisabled).toBe(false);
    });

    it("updates when loading state changes", () => {
      const { result, rerender } = renderHook(
        ({ loading }) => useFormLayout({ loading }),
        {
          initialProps: { loading: false },
        },
      );

      expect(result.current.isSubmitDisabled).toBe(false);

      rerender({ loading: true });
      expect(result.current.isSubmitDisabled).toBe(true);

      rerender({ loading: false });
      expect(result.current.isSubmitDisabled).toBe(false);
    });
  });

  describe("Callback Stability", () => {
    it("maintains stable toggleSection reference", () => {
      const { result, rerender } = renderHook(() => useFormLayout({}));

      const firstToggle = result.current.toggleSection;
      rerender();
      const secondToggle = result.current.toggleSection;

      expect(firstToggle).toBe(secondToggle);
    });

    it("maintains stable handleSubmit reference", () => {
      const onSubmit = vi.fn();
      const { result, rerender } = renderHook(() =>
        useFormLayout({ onSubmit }),
      );

      const firstHandle = result.current.handleSubmit;
      rerender();
      const secondHandle = result.current.handleSubmit;

      expect(firstHandle).toBe(secondHandle);
    });
  });

  describe("Edge Cases", () => {
    it("handles undefined sections", () => {
      const { result } = renderHook(() =>
        useFormLayout({ sections: undefined }),
      );
      expect(result.current.collapsedSections.size).toBe(0);
    });

    it("handles empty sections array", () => {
      const { result } = renderHook(() => useFormLayout({ sections: [] }));
      expect(result.current.collapsedSections.size).toBe(0);
    });

    it("handles sections without collapsible property", () => {
      const sections: FormSection[] = [
        {
          id: "section1",
          content: <div>Content</div>,
        },
      ];

      const { result } = renderHook(() => useFormLayout({ sections }));
      expect(result.current.collapsedSections.size).toBe(0);
    });
  });
});
