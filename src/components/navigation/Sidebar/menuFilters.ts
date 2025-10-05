/**
 * Utilities for filtering menu items based on roles and permissions.
 */

import type { RoleSet } from "@/core/roles";

import type { MenuItem, MenuSection } from "./types";

/**
 * Check if a user has the required roles for a menu item.
 *
 * @param userRoles - Set of roles assigned to the user.
 * @param requiredRoles - Array of required roles (any match grants access).
 * @returns `true` if user has at least one required role or no roles are required.
 */
function hasRequiredRoles(
  userRoles: RoleSet,
  requiredRoles?: string[],
): boolean {
  if (!requiredRoles || requiredRoles.length === 0) {
    return true;
  }

  return requiredRoles.some((role) => {
    // Type assertion is safe here as menu config roles should match Role enum values
    type RoleType = Parameters<RoleSet["has"]>[0];
    return userRoles.has(role as unknown as RoleType);
  });
}

/**
 * Check if a user has the required permissions for a menu item.
 *
 * Note: This is a placeholder for future permission system integration.
 * Currently returns true if no permissions are required.
 *
 * @param _userPermissions - Set of permissions assigned to the user.
 * @param requiredPermissions - Array of required permissions (all must match).
 * @returns `true` if user has all required permissions or no permissions are required.
 */
function hasRequiredPermissions(
  _userPermissions: Set<string>,
  requiredPermissions?: string[],
): boolean {
  if (!requiredPermissions || requiredPermissions.length === 0) {
    return true;
  }

  // TODO: Implement permission checking when permission system is ready
  // For now, return true to allow access
  return true;
}

/**
 * Filter a single menu item based on user roles and permissions.
 *
 * @param item - Menu item to filter.
 * @param userRoles - Set of roles assigned to the user.
 * @param userPermissions - Set of permissions assigned to the user.
 * @returns Filtered menu item or null if user doesn't have access.
 */
export function filterMenuItem(
  item: MenuItem,
  userRoles: RoleSet,
  userPermissions = new Set<string>(),
): MenuItem | null {
  // Check if item should be hidden
  if (item.hidden) {
    return null;
  }

  // Check role requirements
  if (!hasRequiredRoles(userRoles, item.requiredRoles)) {
    return null;
  }

  // Check permission requirements
  if (!hasRequiredPermissions(userPermissions, item.requiredPermissions)) {
    return null;
  }

  // If item has children, filter them recursively
  if (item.children && item.children.length > 0) {
    const filteredChildren = item.children
      .map((child) => filterMenuItem(child, userRoles, userPermissions))
      .filter((child): child is MenuItem => child !== null);

    // If all children are filtered out, hide the parent too
    if (filteredChildren.length === 0) {
      return null;
    }

    return {
      ...item,
      children: filteredChildren,
    };
  }

  return item;
}

/**
 * Filter menu sections based on user roles and permissions.
 *
 * @param sections - Array of menu sections to filter.
 * @param userRoles - Set of roles assigned to the user.
 * @param userPermissions - Set of permissions assigned to the user.
 * @returns Filtered array of menu sections.
 */
export function filterMenuSections(
  sections: MenuSection[],
  userRoles: RoleSet,
  userPermissions = new Set<string>(),
): MenuSection[] {
  return sections
    .map((section) => {
      const filteredItems = section.items
        .map((item) => filterMenuItem(item, userRoles, userPermissions))
        .filter((item): item is MenuItem => item !== null);

      // If all items are filtered out, hide the section
      if (filteredItems.length === 0) {
        return null;
      }

      return {
        ...section,
        items: filteredItems,
      };
    })
    .filter((section): section is MenuSection => section !== null);
}
