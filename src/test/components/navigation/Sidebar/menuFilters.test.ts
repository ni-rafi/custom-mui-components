/**
 * Tests for menu filtering utilities.
 */

import { describe, expect, it } from "vitest";

import {
  filterMenuItem,
  filterMenuSections,
} from "@/components/navigation/Sidebar/menuFilters";
import type {
  MenuItem,
  MenuSection,
} from "@/components/navigation/Sidebar/types";
import type { Role, RoleSet } from "@/core/roles";

// Helper to create a RoleSet
const createRoleSet = (roles: string[]): RoleSet => {
  const roleSet = new Set<Role>();
  roles.forEach((role) => {
    roleSet.add(role as Role);
  });
  return roleSet;
};

describe("menuFilters", () => {
  describe("filterMenuItem", () => {
    it("returns null for hidden items", () => {
      const item: MenuItem = {
        id: "hidden",
        label: "Hidden",
        hidden: true,
      };

      const result = filterMenuItem(item, createRoleSet(["admin"]));
      expect(result).toBeNull();
    });

    it("returns item when no role requirements", () => {
      const item: MenuItem = {
        id: "public",
        label: "Public",
        path: "/public",
      };

      const result = filterMenuItem(item, createRoleSet(["student"]));
      expect(result).toEqual(item);
    });

    it("returns item when user has required role", () => {
      const item: MenuItem = {
        id: "admin-only",
        label: "Admin Only",
        path: "/admin",
        requiredRoles: ["admin"],
      };

      const result = filterMenuItem(item, createRoleSet(["admin"]));
      expect(result).toEqual(item);
    });

    it("returns null when user lacks required role", () => {
      const item: MenuItem = {
        id: "admin-only",
        label: "Admin Only",
        path: "/admin",
        requiredRoles: ["admin"],
      };

      const result = filterMenuItem(item, createRoleSet(["student"]));
      expect(result).toBeNull();
    });

    it("returns item when user has any of multiple required roles", () => {
      const item: MenuItem = {
        id: "multi-role",
        label: "Multi Role",
        path: "/multi",
        requiredRoles: ["admin", "teacher", "controller"],
      };

      const result = filterMenuItem(item, createRoleSet(["teacher"]));
      expect(result).toEqual(item);
    });

    it("filters children recursively", () => {
      const item: MenuItem = {
        id: "parent",
        label: "Parent",
        children: [
          {
            id: "public-child",
            label: "Public Child",
            path: "/public",
          },
          {
            id: "admin-child",
            label: "Admin Child",
            path: "/admin",
            requiredRoles: ["admin"],
          },
        ],
      };

      const result = filterMenuItem(item, createRoleSet(["student"]));
      expect(result).not.toBeNull();
      expect(result?.children).toHaveLength(1);
      expect(result?.children?.[0].id).toBe("public-child");
    });

    it("returns null when all children are filtered out", () => {
      const item: MenuItem = {
        id: "parent",
        label: "Parent",
        children: [
          {
            id: "admin-child",
            label: "Admin Child",
            path: "/admin",
            requiredRoles: ["admin"],
          },
          {
            id: "teacher-child",
            label: "Teacher Child",
            path: "/teacher",
            requiredRoles: ["teacher"],
          },
        ],
      };

      const result = filterMenuItem(item, createRoleSet(["student"]));
      expect(result).toBeNull();
    });

    it("handles deeply nested children", () => {
      const item: MenuItem = {
        id: "level1",
        label: "Level 1",
        children: [
          {
            id: "level2",
            label: "Level 2",
            children: [
              {
                id: "level3-public",
                label: "Level 3 Public",
                path: "/public",
              },
              {
                id: "level3-admin",
                label: "Level 3 Admin",
                path: "/admin",
                requiredRoles: ["admin"],
              },
            ],
          },
        ],
      };

      const result = filterMenuItem(item, createRoleSet(["student"]));
      expect(result).not.toBeNull();
      expect(result?.children).toHaveLength(1);
      expect(result?.children?.[0].children).toHaveLength(1);
      expect(result?.children?.[0].children?.[0].id).toBe("level3-public");
    });

    it("handles permission requirements (placeholder)", () => {
      const item: MenuItem = {
        id: "with-permission",
        label: "With Permission",
        path: "/protected",
        requiredPermissions: ["resource:read"],
      };

      // Currently returns true for all permissions
      const result = filterMenuItem(
        item,
        createRoleSet(["student"]),
        new Set(["resource:read"]),
      );
      expect(result).toEqual(item);
    });

    it("combines role and permission requirements", () => {
      const item: MenuItem = {
        id: "combined",
        label: "Combined",
        path: "/combined",
        requiredRoles: ["admin"],
        requiredPermissions: ["resource:write"],
      };

      const result = filterMenuItem(
        item,
        createRoleSet(["admin"]),
        new Set(["resource:write"]),
      );
      expect(result).toEqual(item);
    });
  });

  describe("filterMenuSections", () => {
    const mockSections: MenuSection[] = [
      {
        id: "public",
        label: "PUBLIC",
        items: [
          {
            id: "dashboard",
            label: "Dashboard",
            path: "/dashboard",
          },
        ],
      },
      {
        id: "admin",
        label: "ADMIN",
        items: [
          {
            id: "users",
            label: "Users",
            path: "/users",
            requiredRoles: ["admin"],
          },
          {
            id: "settings",
            label: "Settings",
            path: "/settings",
            requiredRoles: ["admin"],
          },
        ],
      },
      {
        id: "mixed",
        label: "MIXED",
        items: [
          {
            id: "public-item",
            label: "Public Item",
            path: "/public-item",
          },
          {
            id: "admin-item",
            label: "Admin Item",
            path: "/admin-item",
            requiredRoles: ["admin"],
          },
        ],
      },
    ];

    it("returns all sections for admin users", () => {
      const result = filterMenuSections(mockSections, createRoleSet(["admin"]));
      expect(result).toHaveLength(3);
    });

    it("filters out admin-only sections for students", () => {
      const result = filterMenuSections(
        mockSections,
        createRoleSet(["student"]),
      );
      expect(result).toHaveLength(2);
      expect(result.find((s) => s.id === "admin")).toBeUndefined();
    });

    it("filters items within sections", () => {
      const result = filterMenuSections(
        mockSections,
        createRoleSet(["student"]),
      );
      const mixedSection = result.find((s) => s.id === "mixed");

      expect(mixedSection).toBeDefined();
      expect(mixedSection?.items).toHaveLength(1);
      expect(mixedSection?.items[0].id).toBe("public-item");
    });

    it("handles empty sections array", () => {
      const result = filterMenuSections([], createRoleSet(["admin"]));
      expect(result).toEqual([]);
    });

    it("handles sections with all items filtered out", () => {
      const sections: MenuSection[] = [
        {
          id: "admin-only",
          label: "ADMIN ONLY",
          items: [
            {
              id: "admin-item",
              label: "Admin Item",
              requiredRoles: ["admin"],
            },
          ],
        },
      ];

      const result = filterMenuSections(sections, createRoleSet(["student"]));
      expect(result).toHaveLength(0);
    });

    it("preserves section structure", () => {
      const result = filterMenuSections(mockSections, createRoleSet(["admin"]));
      const publicSection = result.find((s) => s.id === "public");

      expect(publicSection).toBeDefined();
      expect(publicSection?.label).toBe("PUBLIC");
      expect(publicSection?.items[0].label).toBe("Dashboard");
    });

    it("handles multiple user roles", () => {
      const result = filterMenuSections(
        mockSections,
        createRoleSet(["teacher", "controller"]),
      );
      expect(result).toHaveLength(2); // public and mixed
      expect(result.find((s) => s.id === "admin")).toBeUndefined();
    });
  });
});
