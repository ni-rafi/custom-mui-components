/**
 * Tests for useBreadcrumbs hook.
 */

import { renderHook } from "@testing-library/react";
import { act } from "react";
import { describe, expect, it, vi } from "vitest";

import { useBreadcrumbs } from "@/components/navigation/Breadcrumbs/hooks";
import type { BreadcrumbItem } from "@/components/navigation/Breadcrumbs/types";

// Mock react-router-dom
vi.mock("react-router-dom", () => ({
  useNavigate: () => vi.fn(),
  useLocation: () => ({ pathname: "/dashboard/settings" }),
}));

const mockItems: BreadcrumbItem[] = [
  {
    id: "home",
    label: "Home",
    path: "/",
  },
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/dashboard",
  },
  {
    id: "settings",
    label: "Settings",
    path: "/dashboard/settings",
    isCurrentPage: true,
  },
];

describe("useBreadcrumbs", () => {
  describe("Initialization", () => {
    it("initializes with current path from location", () => {
      const { result } = renderHook(() =>
        useBreadcrumbs({
          items: mockItems,
        }),
      );

      expect(result.current.currentPath).toBe("/dashboard/settings");
    });
  });

  describe("Item Click Handling", () => {
    it("does not navigate when clicking current page", () => {
      const onItemClick = vi.fn();
      const { result } = renderHook(() =>
        useBreadcrumbs({
          items: mockItems,
          onItemClick,
        }),
      );

      const currentPageItem = mockItems[2];
      act(() => {
        result.current.handleItemClick(currentPageItem);
      });

      // Should not call onItemClick for current page
      expect(onItemClick).not.toHaveBeenCalled();
    });

    it("calls custom onClick when provided", () => {
      const customOnClick = vi.fn();
      const onItemClick = vi.fn();

      const itemWithCustomClick: BreadcrumbItem = {
        id: "custom",
        label: "Custom",
        onClick: customOnClick,
      };

      const { result } = renderHook(() =>
        useBreadcrumbs({
          items: [itemWithCustomClick],
          onItemClick,
        }),
      );

      act(() => {
        result.current.handleItemClick(itemWithCustomClick);
      });

      expect(customOnClick).toHaveBeenCalled();
      expect(onItemClick).not.toHaveBeenCalled();
    });

    it("calls onItemClick for regular items", () => {
      const onItemClick = vi.fn();
      const { result } = renderHook(() =>
        useBreadcrumbs({
          items: mockItems,
          onItemClick,
        }),
      );

      const homeItem = mockItems[0];
      act(() => {
        result.current.handleItemClick(homeItem);
      });

      expect(onItemClick).toHaveBeenCalledWith(homeItem);
    });
  });

  describe("Active Item Detection", () => {
    it("detects current page as active", () => {
      const { result } = renderHook(() =>
        useBreadcrumbs({
          items: mockItems,
        }),
      );

      const currentPageItem = mockItems[2];
      expect(result.current.isItemActive(currentPageItem)).toBe(true);
    });

    it("detects item with matching path as active", () => {
      const { result } = renderHook(() =>
        useBreadcrumbs({
          items: mockItems,
        }),
      );

      const settingsItem = mockItems[2];
      expect(result.current.isItemActive(settingsItem)).toBe(true);
    });

    it("returns false for non-active items", () => {
      const { result } = renderHook(() =>
        useBreadcrumbs({
          items: mockItems,
        }),
      );

      const homeItem = mockItems[0];
      expect(result.current.isItemActive(homeItem)).toBe(false);
    });
  });

  describe("Edge Cases", () => {
    it("handles empty items array", () => {
      const { result } = renderHook(() =>
        useBreadcrumbs({
          items: [],
        }),
      );

      expect(result.current.currentPath).toBe("/dashboard/settings");
    });

    it("handles items without paths", () => {
      const itemsWithoutPaths: BreadcrumbItem[] = [
        {
          id: "item1",
          label: "Item 1",
        },
        {
          id: "item2",
          label: "Item 2",
        },
      ];

      const onItemClick = vi.fn();
      const { result } = renderHook(() =>
        useBreadcrumbs({
          items: itemsWithoutPaths,
          onItemClick,
        }),
      );

      act(() => {
        result.current.handleItemClick(itemsWithoutPaths[0]);
      });

      expect(onItemClick).toHaveBeenCalledWith(itemsWithoutPaths[0]);
    });

    it("handles items with only onClick", () => {
      const customOnClick = vi.fn();
      const itemWithOnlyOnClick: BreadcrumbItem = {
        id: "custom",
        label: "Custom",
        onClick: customOnClick,
      };

      const { result } = renderHook(() =>
        useBreadcrumbs({
          items: [itemWithOnlyOnClick],
        }),
      );

      act(() => {
        result.current.handleItemClick(itemWithOnlyOnClick);
      });

      expect(customOnClick).toHaveBeenCalled();
    });
  });
});
