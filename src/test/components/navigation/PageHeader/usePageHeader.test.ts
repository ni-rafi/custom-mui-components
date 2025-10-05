/**
 * Tests for usePageHeader hook.
 */

import { act, renderHook } from "@testing-library/react";
import type React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { usePageHeader } from "@/components/navigation/PageHeader/hooks/usePageHeader";
import type {
  PageHeaderAction,
  PageHeaderBreadcrumb,
} from "@/components/navigation/PageHeader/types";

describe("usePageHeader", () => {
  const mockBreadcrumb: PageHeaderBreadcrumb = {
    id: "home",
    label: "Home",
    path: "/",
  };

  const mockAction: PageHeaderAction = {
    id: "save",
    label: "Save",
    onClick: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("initialization", () => {
    it("should initialize with default values", () => {
      const { result } = renderHook(() => usePageHeader({}));

      expect(result.current.activeTab).toBeUndefined();
    });

    it("should initialize with provided active tab", () => {
      const { result } = renderHook(() => usePageHeader({ activeTab: "tab1" }));

      expect(result.current.activeTab).toBe("tab1");
    });
  });

  describe("tab handling", () => {
    it("should update active tab on change", () => {
      const onTabChange = vi.fn();
      const { result } = renderHook(() => usePageHeader({ onTabChange }));

      act(() => {
        result.current.handleTabChange({} as React.SyntheticEvent, "tab2");
      });

      expect(result.current.activeTab).toBe("tab2");
      expect(onTabChange).toHaveBeenCalledWith("tab2");
    });

    it("should handle multiple tab changes", () => {
      const onTabChange = vi.fn();
      const { result } = renderHook(() =>
        usePageHeader({ activeTab: "tab1", onTabChange }),
      );

      expect(result.current.activeTab).toBe("tab1");

      act(() => {
        result.current.handleTabChange({} as React.SyntheticEvent, "tab2");
      });

      expect(result.current.activeTab).toBe("tab2");

      act(() => {
        result.current.handleTabChange({} as React.SyntheticEvent, "tab3");
      });

      expect(result.current.activeTab).toBe("tab3");
      expect(onTabChange).toHaveBeenCalledTimes(2);
    });

    it("should work without onTabChange callback", () => {
      const { result } = renderHook(() => usePageHeader({}));

      act(() => {
        result.current.handleTabChange({} as React.SyntheticEvent, "tab1");
      });

      expect(result.current.activeTab).toBe("tab1");
    });
  });

  describe("breadcrumb handling", () => {
    it("should call onBreadcrumbClick when breadcrumb is clicked", () => {
      const onBreadcrumbClick = vi.fn();
      const { result } = renderHook(() => usePageHeader({ onBreadcrumbClick }));

      act(() => {
        result.current.handleBreadcrumbClick(mockBreadcrumb);
      });

      expect(onBreadcrumbClick).toHaveBeenCalledWith(mockBreadcrumb);
    });

    it("should work without onBreadcrumbClick callback", () => {
      const { result } = renderHook(() => usePageHeader({}));

      act(() => {
        result.current.handleBreadcrumbClick(mockBreadcrumb);
      });

      // Should not throw
      expect(true).toBe(true);
    });
  });

  describe("action handling", () => {
    it("should call action onClick when action is clicked", () => {
      const { result } = renderHook(() => usePageHeader({}));

      act(() => {
        result.current.handleActionClick(mockAction);
      });

      expect(mockAction.onClick).toHaveBeenCalled();
    });

    it("should handle multiple action clicks", () => {
      const action1 = { id: "a1", label: "Action 1", onClick: vi.fn() };
      const action2 = { id: "a2", label: "Action 2", onClick: vi.fn() };

      const { result } = renderHook(() => usePageHeader({}));

      act(() => {
        result.current.handleActionClick(action1);
      });

      act(() => {
        result.current.handleActionClick(action2);
      });

      expect(action1.onClick).toHaveBeenCalledTimes(1);
      expect(action2.onClick).toHaveBeenCalledTimes(1);
    });
  });
});
