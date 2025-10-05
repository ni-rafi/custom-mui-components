/**
 * Tests for useSidebar hook.
 */

import { renderHook } from "@testing-library/react";
import { act } from "react";
import { describe, expect, it, vi } from "vitest";

import { useSidebar } from "@/components/navigation/Sidebar/hooks";
import type { MenuSection } from "@/components/navigation/Sidebar/types";

// Mock dependencies
vi.mock("react-router-dom", () => ({
  useNavigate: () => vi.fn(),
  useLocation: () => ({ pathname: "/dashboard" }),
}));

vi.mock("@/core/roles", () => ({
  useGrantedRoles: () => new Set(["admin"]),
}));

const mockSections: MenuSection[] = [
  {
    id: "main",
    label: "MAIN",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        path: "/dashboard",
      },
      {
        id: "settings",
        label: "Settings",
        path: "/settings",
        children: [
          {
            id: "general",
            label: "General",
            path: "/settings/general",
          },
        ],
      },
    ],
  },
];

describe("useSidebar", () => {
  describe("Initialization", () => {
    it("initializes with default collapsed state", () => {
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
        }),
      );

      expect(result.current.collapsed).toBe(false);
    });

    it("initializes with controlled collapsed state", () => {
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
          collapsed: true,
        }),
      );

      expect(result.current.collapsed).toBe(true);
    });

    it("uses location pathname as current path", () => {
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
        }),
      );

      expect(result.current.currentPath).toBe("/dashboard");
    });

    it("uses provided activePath over location pathname", () => {
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
          activePath: "/custom-path",
        }),
      );

      expect(result.current.currentPath).toBe("/custom-path");
    });
  });

  describe("Collapse Toggle", () => {
    it("toggles internal collapsed state", () => {
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
        }),
      );

      expect(result.current.collapsed).toBe(false);

      act(() => {
        result.current.handleCollapseToggle();
      });

      expect(result.current.collapsed).toBe(true);

      act(() => {
        result.current.handleCollapseToggle();
      });

      expect(result.current.collapsed).toBe(false);
    });

    it("calls onCollapseChange callback", () => {
      const onCollapseChange = vi.fn();
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
          onCollapseChange,
        }),
      );

      act(() => {
        result.current.handleCollapseToggle();
      });

      expect(onCollapseChange).toHaveBeenCalledWith(true);
    });

    it("does not change controlled collapsed state", () => {
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
          collapsed: false,
        }),
      );

      act(() => {
        result.current.handleCollapseToggle();
      });

      // Controlled state should not change internally
      expect(result.current.collapsed).toBe(false);
    });
  });

  describe("Item Toggle", () => {
    it("expands menu item", () => {
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
        }),
      );

      expect(result.current.expandedItems.has("settings")).toBe(false);

      act(() => {
        result.current.handleItemToggle("settings");
      });

      expect(result.current.expandedItems.has("settings")).toBe(true);
    });

    it("collapses expanded menu item", () => {
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
        }),
      );

      act(() => {
        result.current.handleItemToggle("settings");
      });

      expect(result.current.expandedItems.has("settings")).toBe(true);

      act(() => {
        result.current.handleItemToggle("settings");
      });

      expect(result.current.expandedItems.has("settings")).toBe(false);
    });

    it("handles multiple expanded items", () => {
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
        }),
      );

      act(() => {
        result.current.handleItemToggle("settings");
        result.current.handleItemToggle("dashboard");
      });

      expect(result.current.expandedItems.has("settings")).toBe(true);
      expect(result.current.expandedItems.has("dashboard")).toBe(true);
    });
  });

  describe("Item Click", () => {
    it("calls onMenuItemClick callback", () => {
      const onMenuItemClick = vi.fn();
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
          onMenuItemClick,
        }),
      );

      const item = mockSections[0].items[0];
      act(() => {
        result.current.handleItemClick(item);
      });

      expect(onMenuItemClick).toHaveBeenCalledWith(item);
    });
  });

  describe("Active Item Detection", () => {
    it("detects exact path match", () => {
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
          activePath: "/dashboard",
        }),
      );

      const item = mockSections[0].items[0];
      expect(result.current.isItemActive(item)).toBe(true);
    });

    it("detects path prefix match", () => {
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
          activePath: "/settings/general",
        }),
      );

      const item = mockSections[0].items[1];
      expect(result.current.isItemActive(item)).toBe(true);
    });

    it("detects active child item", () => {
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
          activePath: "/settings/general",
        }),
      );

      const parentItem = mockSections[0].items[1];
      expect(result.current.isItemActive(parentItem)).toBe(true);
    });

    it("returns false for non-matching paths", () => {
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
          activePath: "/other",
        }),
      );

      const item = mockSections[0].items[0];
      expect(result.current.isItemActive(item)).toBe(false);
    });
  });

  describe("Section Filtering", () => {
    it("returns filtered sections", () => {
      const { result } = renderHook(() =>
        useSidebar({
          sections: mockSections,
        }),
      );

      expect(result.current.filteredSections).toHaveLength(1);
      expect(result.current.filteredSections[0].id).toBe("main");
    });
  });
});
