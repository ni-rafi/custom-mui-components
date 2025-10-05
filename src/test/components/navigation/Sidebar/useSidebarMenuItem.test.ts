/**
 * Tests for useSidebarMenuItem hook.
 */

import { renderHook } from "@testing-library/react";
import { act } from "react";
import { describe, expect, it, vi } from "vitest";

import { useSidebarMenuItem } from "@/components/navigation/Sidebar/hooks";
import type { MenuItem } from "@/components/navigation/Sidebar/types";

describe("useSidebarMenuItem", () => {
  describe("hasChildren", () => {
    it("returns true when item has children", () => {
      const item: MenuItem = {
        id: "parent",
        label: "Parent",
        children: [{ id: "child", label: "Child", path: "/child" }],
      };

      const { result } = renderHook(() =>
        useSidebarMenuItem({
          item,
          onItemClick: vi.fn(),
          onToggleExpand: vi.fn(),
        }),
      );

      expect(result.current.hasChildren).toBe(true);
    });

    it("returns false when item has no children", () => {
      const item: MenuItem = {
        id: "leaf",
        label: "Leaf",
        path: "/leaf",
      };

      const { result } = renderHook(() =>
        useSidebarMenuItem({
          item,
          onItemClick: vi.fn(),
          onToggleExpand: vi.fn(),
        }),
      );

      expect(result.current.hasChildren).toBe(false);
    });

    it("returns false when children array is empty", () => {
      const item: MenuItem = {
        id: "empty",
        label: "Empty",
        children: [],
      };

      const { result } = renderHook(() =>
        useSidebarMenuItem({
          item,
          onItemClick: vi.fn(),
          onToggleExpand: vi.fn(),
        }),
      );

      expect(result.current.hasChildren).toBe(false);
    });
  });

  describe("handleClick", () => {
    it("does nothing when item is disabled", () => {
      const item: MenuItem = {
        id: "disabled",
        label: "Disabled",
        disabled: true,
        path: "/disabled",
      };

      const onItemClick = vi.fn();
      const onToggleExpand = vi.fn();

      const { result } = renderHook(() =>
        useSidebarMenuItem({
          item,
          onItemClick,
          onToggleExpand,
        }),
      );

      act(() => {
        result.current.handleClick();
      });

      expect(onItemClick).not.toHaveBeenCalled();
      expect(onToggleExpand).not.toHaveBeenCalled();
    });

    it("calls custom onClick when provided", () => {
      const customOnClick = vi.fn();
      const item: MenuItem = {
        id: "custom",
        label: "Custom",
        onClick: customOnClick,
      };

      const onItemClick = vi.fn();
      const onToggleExpand = vi.fn();

      const { result } = renderHook(() =>
        useSidebarMenuItem({
          item,
          onItemClick,
          onToggleExpand,
        }),
      );

      act(() => {
        result.current.handleClick();
      });

      expect(customOnClick).toHaveBeenCalled();
      expect(onItemClick).not.toHaveBeenCalled();
      expect(onToggleExpand).not.toHaveBeenCalled();
    });

    it("calls onToggleExpand when item has children", () => {
      const item: MenuItem = {
        id: "parent",
        label: "Parent",
        children: [{ id: "child", label: "Child", path: "/child" }],
      };

      const onItemClick = vi.fn();
      const onToggleExpand = vi.fn();

      const { result } = renderHook(() =>
        useSidebarMenuItem({
          item,
          onItemClick,
          onToggleExpand,
        }),
      );

      act(() => {
        result.current.handleClick();
      });

      expect(onToggleExpand).toHaveBeenCalledWith("parent");
      expect(onItemClick).not.toHaveBeenCalled();
    });

    it("calls onItemClick for leaf items", () => {
      const item: MenuItem = {
        id: "leaf",
        label: "Leaf",
        path: "/leaf",
      };

      const onItemClick = vi.fn();
      const onToggleExpand = vi.fn();

      const { result } = renderHook(() =>
        useSidebarMenuItem({
          item,
          onItemClick,
          onToggleExpand,
        }),
      );

      act(() => {
        result.current.handleClick();
      });

      expect(onItemClick).toHaveBeenCalledWith(item);
      expect(onToggleExpand).not.toHaveBeenCalled();
    });
  });

  describe("Priority Order", () => {
    it("prioritizes disabled over custom onClick", () => {
      const customOnClick = vi.fn();
      const item: MenuItem = {
        id: "disabled-custom",
        label: "Disabled Custom",
        disabled: true,
        onClick: customOnClick,
      };

      const { result } = renderHook(() =>
        useSidebarMenuItem({
          item,
          onItemClick: vi.fn(),
          onToggleExpand: vi.fn(),
        }),
      );

      act(() => {
        result.current.handleClick();
      });

      expect(customOnClick).not.toHaveBeenCalled();
    });

    it("prioritizes custom onClick over children", () => {
      const customOnClick = vi.fn();
      const item: MenuItem = {
        id: "custom-with-children",
        label: "Custom with Children",
        onClick: customOnClick,
        children: [{ id: "child", label: "Child", path: "/child" }],
      };

      const onToggleExpand = vi.fn();

      const { result } = renderHook(() =>
        useSidebarMenuItem({
          item,
          onItemClick: vi.fn(),
          onToggleExpand,
        }),
      );

      act(() => {
        result.current.handleClick();
      });

      expect(customOnClick).toHaveBeenCalled();
      expect(onToggleExpand).not.toHaveBeenCalled();
    });

    it("prioritizes children over navigation", () => {
      const item: MenuItem = {
        id: "parent-with-path",
        label: "Parent with Path",
        path: "/parent",
        children: [{ id: "child", label: "Child", path: "/child" }],
      };

      const onItemClick = vi.fn();
      const onToggleExpand = vi.fn();

      const { result } = renderHook(() =>
        useSidebarMenuItem({
          item,
          onItemClick,
          onToggleExpand,
        }),
      );

      act(() => {
        result.current.handleClick();
      });

      expect(onToggleExpand).toHaveBeenCalledWith("parent-with-path");
      expect(onItemClick).not.toHaveBeenCalled();
    });
  });
});
