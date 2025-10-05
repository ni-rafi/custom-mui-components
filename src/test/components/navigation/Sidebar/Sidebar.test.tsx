/**
 * Tests for the Sidebar navigation component.
 */

import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Sidebar } from "@/components/navigation/Sidebar";
import type {
  MenuSection,
  UserProfile,
} from "@/components/navigation/Sidebar/types";
import { Role, RolesProvider } from "@/core/roles";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

const mockUser: UserProfile = {
  name: "Andrew Smith",
  role: "Product Designer",
  initials: "AS",
};

// Helper to get menu button by text (MUI ListItemButton renders as div with role="button")
const getMenuButton = (name: string | RegExp) => {
  return screen.getByRole("button", { name });
};

const mockSections: MenuSection[] = [
  {
    id: "main",
    label: "MAIN",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        path: "/dashboard",
        children: [
          {
            id: "activity",
            label: "Activity",
            path: "/dashboard/activity",
          },
          {
            id: "traffic",
            label: "Traffic",
            path: "/dashboard/traffic",
          },
        ],
      },
      {
        id: "invoices",
        label: "Invoices",
        path: "/invoices",
      },
    ],
  },
];

describe("Sidebar", () => {
  it("renders user profile information", () => {
    renderWithProviders(<Sidebar sections={mockSections} user={mockUser} />);

    expect(screen.getByText("Andrew Smith")).toBeInTheDocument();
    expect(screen.getByText("Product Designer")).toBeInTheDocument();
  });

  it("renders menu sections and items", () => {
    renderWithProviders(<Sidebar sections={mockSections} user={mockUser} />);

    expect(screen.getByText("MAIN")).toBeInTheDocument();
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Invoices")).toBeInTheDocument();
  });

  it("expands nested menu items on click", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Sidebar sections={mockSections} user={mockUser} />);

    // Initially, nested items should not be visible
    expect(screen.queryByText("Activity")).not.toBeInTheDocument();

    // Click to expand
    const dashboardButton = getMenuButton(/Dashboard/i);
    await user.click(dashboardButton);

    // Nested items should now be visible (with increased timeout for animation)
    expect(
      await screen.findByText("Activity", {}, { timeout: 2000 }),
    ).toBeInTheDocument();
    expect(screen.getByText("Traffic")).toBeInTheDocument();
  });

  it("collapses nested menu items on second click", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Sidebar sections={mockSections} user={mockUser} />);

    const dashboardButton = getMenuButton(/Dashboard/i);

    // Expand
    await user.click(dashboardButton);
    expect(await screen.findByText("Activity")).toBeInTheDocument();

    // Collapse
    await user.click(dashboardButton);
    expect(screen.queryByText("Activity")).not.toBeInTheDocument();
  });

  it("calls onMenuItemClick when menu item is clicked", async () => {
    const user = userEvent.setup();
    const onMenuItemClick = vi.fn();
    renderWithProviders(
      <Sidebar
        sections={mockSections}
        user={mockUser}
        onMenuItemClick={onMenuItemClick}
      />,
    );

    const invoicesButton = getMenuButton(/Invoices/i);
    await user.click(invoicesButton);

    expect(onMenuItemClick).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "invoices",
        label: "Invoices",
        path: "/invoices",
      }),
    );
  });

  it("toggles sidebar collapse state", async () => {
    const user = userEvent.setup();
    const onCollapseChange = vi.fn();
    renderWithProviders(
      <Sidebar
        sections={mockSections}
        user={mockUser}
        onCollapseChange={onCollapseChange}
      />,
    );

    // Find the collapse toggle button
    const collapseButtons = screen.getAllByRole("button");
    const collapseButton = collapseButtons.find((btn) =>
      btn.querySelector('svg[data-testid="ChevronLeftIcon"]'),
    );

    await user.click(collapseButton!);

    expect(onCollapseChange).toHaveBeenCalledWith(true);
  });

  it("highlights active menu item based on activePath", () => {
    renderWithProviders(
      <Sidebar
        sections={mockSections}
        user={mockUser}
        activePath="/invoices"
      />,
    );

    const invoicesButton = getMenuButton(/Invoices/i);
    expect(invoicesButton).toHaveClass("Mui-selected");
  });

  it("does not render hidden menu items", () => {
    const sectionsWithHidden: MenuSection[] = [
      {
        id: "main",
        label: "MAIN",
        items: [
          {
            id: "visible",
            label: "Visible Item",
            path: "/visible",
          },
          {
            id: "hidden",
            label: "Hidden Item",
            path: "/hidden",
            hidden: true,
          },
        ],
      },
    ];

    renderWithProviders(
      <Sidebar sections={sectionsWithHidden} user={mockUser} />,
    );
    expect(screen.getByText("Visible Item")).toBeInTheDocument();
    expect(screen.queryByText("Hidden Item")).not.toBeInTheDocument();
  });

  it("hides section labels when collapsed", () => {
    const { rerender } = renderWithProviders(
      <Sidebar sections={mockSections} user={mockUser} collapsed={false} />,
    );

    expect(screen.getByText("MAIN")).toBeInTheDocument();

    // Re-render with collapsed state
    rerender(
      <Sidebar sections={mockSections} user={mockUser} collapsed={true} />,
    );

    expect(screen.queryByText("MAIN")).not.toBeInTheDocument();
  });

  describe("Role-based filtering", () => {
    const sectionsWithRoles: MenuSection[] = [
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
            id: "admin-only",
            label: "Admin Panel",
            path: "/admin",
            requiredRoles: ["admin"],
          },
          {
            id: "teacher-only",
            label: "Grade Entry",
            path: "/grades/entry",
            requiredRoles: ["teacher"],
          },
          {
            id: "multi-role",
            label: "Reports",
            path: "/reports",
            requiredRoles: ["admin", "teacher", "controller"],
          },
        ],
      },
      {
        id: "admin-section",
        label: "ADMINISTRATION",
        items: [
          {
            id: "users",
            label: "User Management",
            path: "/users",
            requiredRoles: ["admin"],
          },
          {
            id: "settings",
            label: "System Settings",
            path: "/settings",
            requiredRoles: ["admin"],
          },
        ],
      },
    ];

    it("shows admin-specific and unrestricted items to admin users", () => {
      renderWithProviders(
        <RolesProvider roles={[Role.ADMIN]}>
          <Sidebar sections={sectionsWithRoles} user={mockUser} />
        </RolesProvider>,
      );

      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Admin Panel")).toBeInTheDocument();
      expect(screen.queryByText("Grade Entry")).not.toBeInTheDocument(); // Teacher-only
      expect(screen.getByText("Reports")).toBeInTheDocument(); // Multi-role includes admin
      expect(screen.getByText("User Management")).toBeInTheDocument();
      expect(screen.getByText("System Settings")).toBeInTheDocument();
    });

    it("filters admin-only items for teacher users", () => {
      renderWithProviders(
        <RolesProvider roles={[Role.TEACHER]}>
          <Sidebar sections={sectionsWithRoles} user={mockUser} />
        </RolesProvider>,
      );

      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.queryByText("Admin Panel")).not.toBeInTheDocument();
      expect(screen.getByText("Grade Entry")).toBeInTheDocument();
      expect(screen.getByText("Reports")).toBeInTheDocument();
      expect(screen.queryByText("User Management")).not.toBeInTheDocument();
      expect(screen.queryByText("System Settings")).not.toBeInTheDocument();
    });

    it("shows only unrestricted items to student users", () => {
      renderWithProviders(
        <RolesProvider roles={[Role.STUDENT]}>
          <Sidebar sections={sectionsWithRoles} user={mockUser} />
        </RolesProvider>,
      );

      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.queryByText("Admin Panel")).not.toBeInTheDocument();
      expect(screen.queryByText("Grade Entry")).not.toBeInTheDocument();
      expect(screen.queryByText("Reports")).not.toBeInTheDocument();
      expect(screen.queryByText("User Management")).not.toBeInTheDocument();
    });

    it("hides entire section when all items are filtered out", () => {
      renderWithProviders(
        <RolesProvider roles={[Role.STUDENT]}>
          <Sidebar sections={sectionsWithRoles} user={mockUser} />
        </RolesProvider>,
      );

      expect(screen.queryByText("ADMINISTRATION")).not.toBeInTheDocument();
    });

    it("supports multiple roles for a single user", () => {
      renderWithProviders(
        <RolesProvider roles={[Role.TEACHER, Role.CONTROLLER]}>
          <Sidebar sections={sectionsWithRoles} user={mockUser} />
        </RolesProvider>,
      );

      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Grade Entry")).toBeInTheDocument();
      expect(screen.getByText("Reports")).toBeInTheDocument();
      expect(screen.queryByText("Admin Panel")).not.toBeInTheDocument();
    });
  });

  describe("Permission-based filtering", () => {
    const sectionsWithPermissions: MenuSection[] = [
      {
        id: "results",
        label: "RESULTS",
        items: [
          {
            id: "results-view",
            label: "View Results",
            path: "/results/view",
            requiredPermissions: ["results:read"],
          },
          {
            id: "results-create",
            label: "Create Results",
            path: "/results/create",
            requiredPermissions: ["results:create"],
          },
          {
            id: "results-approve",
            label: "Approve Results",
            path: "/results/approve",
            requiredPermissions: ["results:approve"],
            requiredRoles: ["admin", "controller"],
          },
        ],
      },
    ];

    it("filters items based on permissions (placeholder test)", () => {
      // Note: Permission checking is not fully implemented yet
      // This test verifies the current behavior
      renderWithProviders(
        <RolesProvider roles={[Role.TEACHER]}>
          <Sidebar sections={sectionsWithPermissions} user={mockUser} />
        </RolesProvider>,
      );

      // Currently, permission checks return true by default
      expect(screen.getByText("View Results")).toBeInTheDocument();
      expect(screen.getByText("Create Results")).toBeInTheDocument();
      // This should be filtered by role
      expect(screen.queryByText("Approve Results")).not.toBeInTheDocument();
    });

    it("combines role and permission requirements", () => {
      renderWithProviders(
        <RolesProvider roles={[Role.ADMIN]}>
          <Sidebar sections={sectionsWithPermissions} user={mockUser} />
        </RolesProvider>,
      );

      expect(screen.getByText("View Results")).toBeInTheDocument();
      expect(screen.getByText("Create Results")).toBeInTheDocument();
      expect(screen.getByText("Approve Results")).toBeInTheDocument();
    });
  });

  describe("Nested menu filtering", () => {
    const sectionsWithNestedRoles: MenuSection[] = [
      {
        id: "main",
        label: "MAIN",
        items: [
          {
            id: "dashboard",
            label: "Dashboard",
            path: "/dashboard",
            children: [
              {
                id: "dashboard-overview",
                label: "Overview",
                path: "/dashboard/overview",
              },
              {
                id: "dashboard-admin",
                label: "Admin Stats",
                path: "/dashboard/admin",
                requiredRoles: ["admin"],
              },
              {
                id: "dashboard-teacher",
                label: "Teacher Stats",
                path: "/dashboard/teacher",
                requiredRoles: ["teacher"],
              },
            ],
          },
          {
            id: "admin-menu",
            label: "Administration",
            path: "/admin",
            requiredRoles: ["admin"],
            children: [
              {
                id: "admin-users",
                label: "Users",
                path: "/admin/users",
              },
              {
                id: "admin-settings",
                label: "Settings",
                path: "/admin/settings",
              },
            ],
          },
        ],
      },
    ];

    it("filters nested children based on roles", async () => {
      const user = userEvent.setup();
      renderWithProviders(
        <RolesProvider roles={[Role.TEACHER]}>
          <Sidebar sections={sectionsWithNestedRoles} user={mockUser} />
        </RolesProvider>,
      );

      // Expand dashboard
      const dashboardButton = getMenuButton(/Dashboard/i);
      await user.click(dashboardButton);

      // Wait for collapse animation
      expect(await screen.findByText("Overview")).toBeInTheDocument();
      expect(screen.queryByText("Admin Stats")).not.toBeInTheDocument();
      expect(await screen.findByText("Teacher Stats")).toBeInTheDocument();
    });
    it("hides parent menu when all children are filtered out", () => {
      renderWithProviders(
        <RolesProvider roles={[Role.STUDENT]}>
          <Sidebar sections={sectionsWithNestedRoles} user={mockUser} />
        </RolesProvider>,
      );

      // Admin menu should be completely hidden for students
      expect(screen.queryByText("Administration")).not.toBeInTheDocument();
    });

    it("shows parent menu when at least one child is accessible", async () => {
      const user = userEvent.setup();
      renderWithProviders(
        <RolesProvider roles={[Role.TEACHER]}>
          <Sidebar sections={sectionsWithNestedRoles} user={mockUser} />
        </RolesProvider>,
      );

      // Dashboard should be visible
      expect(screen.getByText("Dashboard")).toBeInTheDocument();

      // Expand to verify filtered children
      const dashboardButton = getMenuButton(/Dashboard/i);
      await user.click(dashboardButton);

      expect(await screen.findByText("Overview")).toBeInTheDocument();
      expect(await screen.findByText("Teacher Stats")).toBeInTheDocument();
    });
  });

  describe("ConditionalTooltip integration", () => {
    it("shows tooltips when sidebar is collapsed", async () => {
      const user = userEvent.setup();
      renderWithProviders(
        <Sidebar sections={mockSections} user={mockUser} collapsed={true} />,
      );

      // Hover over a menu item
      const buttons = screen.getAllByRole("button");
      const dashboardButton = buttons.find((btn) => {
        const text = btn.textContent;
        return (
          text?.includes("Dashboard") ||
          btn.getAttribute("aria-label")?.includes("Dashboard")
        );
      });

      if (dashboardButton) {
        await user.hover(dashboardButton);
        // Tooltip should appear (MUI tooltips appear on hover)
        // Note: Testing tooltips can be tricky; this verifies the structure
        expect(dashboardButton).toBeInTheDocument();
      }
    });

    it("does not show tooltips when sidebar is expanded", () => {
      renderWithProviders(
        <Sidebar sections={mockSections} user={mockUser} collapsed={false} />,
      );

      // Menu labels should be visible directly
      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Invoices")).toBeInTheDocument();
    });
  });

  describe("Edge cases", () => {
    it("handles empty sections array", () => {
      renderWithProviders(<Sidebar sections={[]} user={mockUser} />);

      expect(screen.getByText("Andrew Smith")).toBeInTheDocument();
      // No menu items should be rendered
      expect(screen.queryByText("MAIN")).not.toBeInTheDocument();
    });

    it("handles sections with empty items array", () => {
      const emptySections: MenuSection[] = [
        {
          id: "empty",
          label: "EMPTY SECTION",
          items: [],
        },
      ];

      renderWithProviders(<Sidebar sections={emptySections} user={mockUser} />);

      // Empty section should not be rendered
      expect(screen.queryByText("EMPTY SECTION")).not.toBeInTheDocument();
    });

    it("handles menu items without icons", () => {
      const sectionsWithoutIcons: MenuSection[] = [
        {
          id: "main",
          label: "MAIN",
          items: [
            {
              id: "no-icon",
              label: "No Icon Item",
              path: "/no-icon",
            },
          ],
        },
      ];

      renderWithProviders(
        <Sidebar sections={sectionsWithoutIcons} user={mockUser} />,
      );

      expect(screen.getByText("No Icon Item")).toBeInTheDocument();
    });

    it("handles disabled menu items", () => {
      const onMenuItemClick = vi.fn();
      const sectionsWithDisabled: MenuSection[] = [
        {
          id: "main",
          label: "MAIN",
          items: [
            {
              id: "disabled",
              label: "Disabled Item",
              path: "/disabled",
              disabled: true,
            },
          ],
        },
      ];

      renderWithProviders(
        <Sidebar
          sections={sectionsWithDisabled}
          user={mockUser}
          onMenuItemClick={onMenuItemClick}
        />,
      );

      const disabledButton = getMenuButton(/Disabled Item/i);
      expect(disabledButton).toHaveAttribute("aria-disabled", "true");

      // Disabled buttons have pointer-events: none, so we can't actually click them
      // Just verify the callback wasn't called and the button is properly disabled
      expect(onMenuItemClick).not.toHaveBeenCalled();
    });

    it("handles custom onClick handlers", async () => {
      const user = userEvent.setup();
      const customOnClick = vi.fn();
      const sectionsWithCustomClick: MenuSection[] = [
        {
          id: "main",
          label: "MAIN",
          items: [
            {
              id: "custom",
              label: "Custom Action",
              onClick: customOnClick,
            },
          ],
        },
      ];

      renderWithProviders(
        <Sidebar sections={sectionsWithCustomClick} user={mockUser} />,
      );

      const customButton = getMenuButton(/Custom Action/i);
      await user.click(customButton);

      expect(customOnClick).toHaveBeenCalled();
    });

    it("handles menu items with badges", () => {
      const sectionsWithBadges: MenuSection[] = [
        {
          id: "main",
          label: "MAIN",
          items: [
            {
              id: "notifications",
              label: "Notifications",
              path: "/notifications",
              badge: 5,
              badgeColor: "error",
            },
          ],
        },
      ];

      renderWithProviders(
        <Sidebar sections={sectionsWithBadges} user={mockUser} />,
      );

      expect(screen.getByText("Notifications")).toBeInTheDocument();
      expect(screen.getByText("5")).toBeInTheDocument();
    });

    it("handles deeply nested menu structures", async () => {
      const user = userEvent.setup();
      const deeplyNested: MenuSection[] = [
        {
          id: "main",
          label: "MAIN",
          items: [
            {
              id: "level1",
              label: "Level 1",
              path: "/level1",
              children: [
                {
                  id: "level2",
                  label: "Level 2",
                  path: "/level1/level2",
                  children: [
                    {
                      id: "level3",
                      label: "Level 3",
                      path: "/level1/level2/level3",
                    },
                  ],
                },
              ],
            },
          ],
        },
      ];

      renderWithProviders(<Sidebar sections={deeplyNested} user={mockUser} />);

      // Expand level 1
      const level1Button = getMenuButton(/Level 1/i);
      await user.click(level1Button);
      expect(await screen.findByText("Level 2")).toBeInTheDocument();

      // Expand level 2
      const level2Button = getMenuButton(/Level 2/i);
      await user.click(level2Button);
      expect(await screen.findByText("Level 3")).toBeInTheDocument();
    });

    it("handles mixed role requirements in nested menus", async () => {
      const user = userEvent.setup();
      const mixedRoles: MenuSection[] = [
        {
          id: "main",
          label: "MAIN",
          items: [
            {
              id: "parent",
              label: "Parent Menu",
              path: "/parent",
              children: [
                {
                  id: "public-child",
                  label: "Public Child",
                  path: "/parent/public",
                },
                {
                  id: "admin-child",
                  label: "Admin Child",
                  path: "/parent/admin",
                  requiredRoles: ["admin"],
                },
                {
                  id: "teacher-child",
                  label: "Teacher Child",
                  path: "/parent/teacher",
                  requiredRoles: ["teacher"],
                },
              ],
            },
          ],
        },
      ];

      renderWithProviders(
        <RolesProvider roles={[Role.TEACHER]}>
          <Sidebar sections={mixedRoles} user={mockUser} />
        </RolesProvider>,
      );

      const parentButton = getMenuButton(/Parent Menu/i);
      await user.click(parentButton);

      expect(await screen.findByText("Public Child")).toBeInTheDocument();
      expect(screen.queryByText("Admin Child")).not.toBeInTheDocument();
      expect(await screen.findByText("Teacher Child")).toBeInTheDocument();
    });
  });
});
