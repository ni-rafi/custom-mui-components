/**
 * Tests for useAppLayout hook.
 */

import type { Theme } from "@mui/material";
import * as MuiHooks from "@mui/material";
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useAppLayout } from "@/components/navigation/AppLayout/hooks/useAppLayout";

// Mock MUI hooks
vi.mock("@mui/material", async () => {
  const actual = await vi.importActual("@mui/material");
  return {
    ...actual,
    useTheme: vi.fn(),
    useMediaQuery: vi.fn(),
  };
});

describe("useAppLayout", () => {
  const mockTheme = {
    spacing: (value: number) => value * 8,
    breakpoints: {
      down: () => "(max-width:900px)",
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(MuiHooks.useTheme).mockReturnValue(mockTheme as unknown as Theme);
    vi.mocked(MuiHooks.useMediaQuery).mockReturnValue(false);
  });

  describe("initialization", () => {
    it("should initialize with default values", () => {
      const { result } = renderHook(() => useAppLayout());

      expect(result.current.sidebarCollapsed).toBe(false);
      expect(result.current.mobileDrawerOpen).toBe(false);
      expect(result.current.isMobile).toBe(false);
      expect(result.current.sidebarWidth).toBe(280);
      expect(result.current.contentPadding).toBe(24);
    });

    it("should initialize with custom collapsed state", () => {
      const { result } = renderHook(() => useAppLayout(true));

      expect(result.current.sidebarCollapsed).toBe(true);
      expect(result.current.sidebarWidth).toBe(90);
    });

    it("should initialize with custom content config", () => {
      const { result } = renderHook(() =>
        useAppLayout(false, { disablePadding: true }),
      );

      expect(result.current.contentPadding).toBe(0);
    });

    it("should initialize with gutters disabled", () => {
      const { result } = renderHook(() =>
        useAppLayout(false, { disableGutters: true }),
      );

      expect(result.current.contentPadding).toBe(16);
    });
  });

  describe("sidebar state", () => {
    it("should toggle sidebar collapsed state", () => {
      const { result } = renderHook(() => useAppLayout());

      expect(result.current.sidebarCollapsed).toBe(false);

      act(() => {
        result.current.toggleSidebar();
      });

      expect(result.current.sidebarCollapsed).toBe(true);

      act(() => {
        result.current.toggleSidebar();
      });

      expect(result.current.sidebarCollapsed).toBe(false);
    });

    it("should set sidebar collapsed state directly", () => {
      const { result } = renderHook(() => useAppLayout());

      act(() => {
        result.current.setSidebarCollapsed(true);
      });

      expect(result.current.sidebarCollapsed).toBe(true);

      act(() => {
        result.current.setSidebarCollapsed(false);
      });

      expect(result.current.sidebarCollapsed).toBe(false);
    });

    it("should update sidebar width when collapsed", () => {
      const { result } = renderHook(() => useAppLayout());

      expect(result.current.sidebarWidth).toBe(280);

      act(() => {
        result.current.setSidebarCollapsed(true);
      });

      expect(result.current.sidebarWidth).toBe(90);
    });
  });

  describe("mobile drawer", () => {
    it("should toggle mobile drawer", () => {
      const { result } = renderHook(() => useAppLayout());

      expect(result.current.mobileDrawerOpen).toBe(false);

      act(() => {
        result.current.toggleMobileDrawer();
      });

      expect(result.current.mobileDrawerOpen).toBe(true);

      act(() => {
        result.current.toggleMobileDrawer();
      });

      expect(result.current.mobileDrawerOpen).toBe(false);
    });

    it("should close mobile drawer", () => {
      const { result } = renderHook(() => useAppLayout());

      act(() => {
        result.current.toggleMobileDrawer();
      });

      expect(result.current.mobileDrawerOpen).toBe(true);

      act(() => {
        result.current.closeMobileDrawer();
      });

      expect(result.current.mobileDrawerOpen).toBe(false);
    });
  });

  describe("mobile behavior", () => {
    it("should detect mobile viewport", () => {
      vi.mocked(MuiHooks.useMediaQuery).mockReturnValue(true);

      const { result } = renderHook(() => useAppLayout());

      expect(result.current.isMobile).toBe(true);
      expect(result.current.sidebarWidth).toBe(0);
    });

    it("should auto-collapse sidebar on mobile", () => {
      vi.mocked(MuiHooks.useMediaQuery).mockReturnValue(true);

      const { result } = renderHook(() => useAppLayout(false));

      expect(result.current.sidebarCollapsed).toBe(true);
    });

    it("should not auto-collapse if already collapsed", () => {
      vi.mocked(MuiHooks.useMediaQuery).mockReturnValue(true);

      const { result } = renderHook(() => useAppLayout(true));

      expect(result.current.sidebarCollapsed).toBe(true);
    });
  });

  describe("content padding", () => {
    it("should return 0 when padding disabled", () => {
      const { result } = renderHook(() =>
        useAppLayout(false, { disablePadding: true }),
      );

      expect(result.current.contentPadding).toBe(0);
    });

    it("should return spacing(2) when gutters disabled", () => {
      const { result } = renderHook(() =>
        useAppLayout(false, { disableGutters: true }),
      );

      expect(result.current.contentPadding).toBe(16);
    });

    it("should return spacing(3) by default", () => {
      const { result } = renderHook(() => useAppLayout());

      expect(result.current.contentPadding).toBe(24);
    });
  });

  describe("sidebar width", () => {
    it("should return 280 when expanded on desktop", () => {
      const { result } = renderHook(() => useAppLayout(false));

      expect(result.current.sidebarWidth).toBe(280);
    });

    it("should return 90 when collapsed on desktop", () => {
      const { result } = renderHook(() => useAppLayout(true));

      expect(result.current.sidebarWidth).toBe(90);
    });

    it("should return 0 on mobile", () => {
      vi.mocked(MuiHooks.useMediaQuery).mockReturnValue(true);

      const { result } = renderHook(() => useAppLayout());

      expect(result.current.sidebarWidth).toBe(0);
    });
  });
});
