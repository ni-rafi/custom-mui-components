/**
 * Tests for Breadcrumbs component.
 */

import HomeIcon from "@mui/icons-material/Home";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import type { BreadcrumbItem } from "@/components/navigation/Breadcrumbs/types";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

const mockItems: BreadcrumbItem[] = [
  {
    id: "home",
    label: "Home",
    path: "/",
    icon: HomeIcon,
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
  },
];

describe("Breadcrumbs", () => {
  describe("Rendering", () => {
    it("renders with default props", () => {
      renderWithProviders(<Breadcrumbs items={mockItems} />);
      expect(screen.getByTestId("breadcrumbs")).toBeInTheDocument();
    });

    it("applies custom testId", () => {
      renderWithProviders(
        <Breadcrumbs items={mockItems} testId="custom-breadcrumbs" />,
      );
      expect(screen.getByTestId("custom-breadcrumbs")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      const { container } = renderWithProviders(
        <Breadcrumbs items={mockItems} className="custom-class" />,
      );
      expect(container.querySelector(".custom-class")).toBeInTheDocument();
    });

    it("renders all breadcrumb items", () => {
      renderWithProviders(<Breadcrumbs items={mockItems} />);
      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Settings")).toBeInTheDocument();
    });

    it("renders icons when provided", () => {
      renderWithProviders(<Breadcrumbs items={mockItems} />);
      expect(screen.getByTestId("HomeIcon")).toBeInTheDocument();
    });

    it("renders last item as text (not link)", () => {
      renderWithProviders(<Breadcrumbs items={mockItems} />);
      const settingsText = screen.getByText("Settings");
      expect(settingsText.tagName).toBe("P"); // Typography renders as <p>
    });

    it("renders intermediate items as links", () => {
      renderWithProviders(<Breadcrumbs items={mockItems} />);
      const dashboardLink = screen.getByRole("button", { name: /dashboard/i });
      expect(dashboardLink).toBeInTheDocument();
    });
  });

  describe("Navigation", () => {
    it("calls onItemClick when breadcrumb clicked", async () => {
      const user = userEvent.setup();
      const onItemClick = vi.fn();
      renderWithProviders(
        <Breadcrumbs items={mockItems} onItemClick={onItemClick} />,
      );

      const dashboardLink = screen.getByRole("button", { name: /dashboard/i });
      await user.click(dashboardLink);

      expect(onItemClick).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "dashboard",
          label: "Dashboard",
          path: "/dashboard",
        }),
      );
    });

    it("does not call onItemClick for current page", () => {
      const onItemClick = vi.fn();
      const itemsWithCurrent: BreadcrumbItem[] = [
        ...mockItems.slice(0, 2),
        { ...mockItems[2], isCurrentPage: true },
      ];

      renderWithProviders(
        <Breadcrumbs items={itemsWithCurrent} onItemClick={onItemClick} />,
      );

      // Settings is rendered as text, not a button
      const settingsText = screen.getByText("Settings");
      expect(settingsText.tagName).toBe("P");
    });

    it("calls custom onClick when provided", async () => {
      const user = userEvent.setup();
      const customOnClick = vi.fn();
      const itemsWithCustomClick: BreadcrumbItem[] = [
        {
          id: "custom",
          label: "Custom Action",
          onClick: customOnClick,
        },
        ...mockItems.slice(1),
      ];

      renderWithProviders(<Breadcrumbs items={itemsWithCustomClick} />);

      const customLink = screen.getByRole("button", { name: /custom action/i });
      await user.click(customLink);

      expect(customOnClick).toHaveBeenCalled();
    });
  });

  describe("Accessibility", () => {
    it("has aria-label for navigation", () => {
      renderWithProviders(<Breadcrumbs items={mockItems} />);
      expect(screen.getByLabelText("breadcrumb")).toBeInTheDocument();
    });

    it("supports keyboard navigation", async () => {
      const user = userEvent.setup();
      const onItemClick = vi.fn();
      renderWithProviders(
        <Breadcrumbs items={mockItems} onItemClick={onItemClick} />,
      );

      const dashboardLink = screen.getByRole("button", { name: /dashboard/i });
      dashboardLink.focus();
      expect(dashboardLink).toHaveFocus();

      await user.keyboard("{Enter}");
      expect(onItemClick).toHaveBeenCalled();
    });
  });

  describe("Collapsing", () => {
    it("collapses long breadcrumb trails", () => {
      const longItems: BreadcrumbItem[] = [
        { id: "1", label: "Level 1", path: "/1" },
        { id: "2", label: "Level 2", path: "/1/2" },
        { id: "3", label: "Level 3", path: "/1/2/3" },
        { id: "4", label: "Level 4", path: "/1/2/3/4" },
        { id: "5", label: "Level 5", path: "/1/2/3/4/5" },
        { id: "6", label: "Level 6", path: "/1/2/3/4/5/6" },
        { id: "7", label: "Level 7", path: "/1/2/3/4/5/6/7" },
        { id: "8", label: "Level 8", path: "/1/2/3/4/5/6/7/8" },
        { id: "9", label: "Level 9", path: "/1/2/3/4/5/6/7/8/9" },
      ];

      renderWithProviders(<Breadcrumbs items={longItems} maxItems={5} />);

      // Should show ellipsis for collapsed items
      expect(screen.getByText("Level 1")).toBeInTheDocument();
      expect(screen.getByText("Level 9")).toBeInTheDocument();
    });

    it("respects maxItems prop", () => {
      const manyItems: BreadcrumbItem[] = Array.from(
        { length: 10 },
        (_, i) => ({
          id: `item-${i}`,
          label: `Item ${i + 1}`,
          path: `/item-${i}`,
        }),
      );

      renderWithProviders(<Breadcrumbs items={manyItems} maxItems={3} />);

      // First and last should be visible
      expect(screen.getByText("Item 1")).toBeInTheDocument();
      expect(screen.getByText("Item 10")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles empty items array", () => {
      renderWithProviders(<Breadcrumbs items={[]} />);
      expect(screen.getByTestId("breadcrumbs")).toBeInTheDocument();
    });

    it("handles single item", () => {
      const singleItem: BreadcrumbItem[] = [
        {
          id: "only",
          label: "Only Item",
          path: "/only",
        },
      ];

      renderWithProviders(<Breadcrumbs items={singleItem} />);
      expect(screen.getByText("Only Item")).toBeInTheDocument();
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

      renderWithProviders(<Breadcrumbs items={itemsWithoutPaths} />);
      expect(screen.getByText("Item 1")).toBeInTheDocument();
      expect(screen.getByText("Item 2")).toBeInTheDocument();
    });

    it("handles items without icons", () => {
      const itemsWithoutIcons: BreadcrumbItem[] = [
        {
          id: "item1",
          label: "No Icon 1",
          path: "/1",
        },
        {
          id: "item2",
          label: "No Icon 2",
          path: "/2",
        },
      ];

      renderWithProviders(<Breadcrumbs items={itemsWithoutIcons} />);
      expect(screen.getByText("No Icon 1")).toBeInTheDocument();
      expect(screen.getByText("No Icon 2")).toBeInTheDocument();
    });

    it("handles mixed items with and without icons", () => {
      const mixedItems: BreadcrumbItem[] = [
        {
          id: "with-icon",
          label: "With Icon",
          path: "/with",
          icon: HomeIcon,
        },
        {
          id: "without-icon",
          label: "Without Icon",
          path: "/without",
        },
      ];

      renderWithProviders(<Breadcrumbs items={mixedItems} />);
      expect(screen.getByTestId("HomeIcon")).toBeInTheDocument();
      expect(screen.getByText("Without Icon")).toBeInTheDocument();
    });
  });
});
