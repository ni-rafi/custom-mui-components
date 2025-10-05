/**
 * Tests for PageHeader component.
 */

import DashboardIcon from "@mui/icons-material/Dashboard";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { PageHeader } from "@/components/navigation/PageHeader";
import type {
  PageHeaderAction,
  PageHeaderBreadcrumb,
  PageHeaderTab,
} from "@/components/navigation/PageHeader/types";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("PageHeader", () => {
  const mockBreadcrumbs: PageHeaderBreadcrumb[] = [
    { id: "home", label: "Home", path: "/" },
    { id: "dashboard", label: "Dashboard", path: "/dashboard" },
    { id: "settings", label: "Settings" },
  ];

  const mockActions: PageHeaderAction[] = [
    {
      id: "save",
      label: "Save",
      icon: SaveIcon,
      variant: "contained",
      onClick: vi.fn(),
    },
    {
      id: "delete",
      label: "Delete",
      icon: DeleteIcon,
      variant: "outlined",
      color: "error",
      onClick: vi.fn(),
    },
  ];

  const mockTabs: PageHeaderTab[] = [
    { id: "overview", label: "Overview" },
    { id: "details", label: "Details", badge: 5 },
    { id: "settings", label: "Settings", disabled: true },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("rendering", () => {
    it("should render with title only", () => {
      renderWithProviders(<PageHeader title="Page Title" />);

      expect(
        screen.getByRole("heading", { name: "Page Title" }),
      ).toBeInTheDocument();
    });

    it("should render with title and subtitle", () => {
      renderWithProviders(
        <PageHeader title="Page Title" subtitle="Page description" />,
      );

      expect(
        screen.getByRole("heading", { name: "Page Title" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Page description")).toBeInTheDocument();
    });

    it("should render with icon", () => {
      renderWithProviders(
        <PageHeader title="Dashboard" icon={DashboardIcon} />,
      );

      expect(
        screen.getByRole("heading", { name: "Dashboard" }),
      ).toBeInTheDocument();
    });

    it("should render breadcrumbs", () => {
      renderWithProviders(
        <PageHeader title="Settings" breadcrumbs={mockBreadcrumbs} />,
      );

      const breadcrumbNav = screen.getByRole("navigation", {
        name: /breadcrumb/i,
      });
      expect(within(breadcrumbNav).getByText("Home")).toBeInTheDocument();
      expect(within(breadcrumbNav).getByText("Dashboard")).toBeInTheDocument();
      expect(within(breadcrumbNav).getByText("Settings")).toBeInTheDocument();
    });

    it("should render actions", () => {
      renderWithProviders(<PageHeader title="Page" actions={mockActions} />);

      expect(screen.getByRole("button", { name: /save/i })).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /delete/i }),
      ).toBeInTheDocument();
    });

    it("should render tabs", () => {
      renderWithProviders(<PageHeader title="Page" tabs={mockTabs} />);

      expect(
        screen.getByRole("tab", { name: /overview/i }),
      ).toBeInTheDocument();
      expect(screen.getByRole("tab", { name: /details/i })).toBeInTheDocument();
      expect(
        screen.getByRole("tab", { name: /settings/i }),
      ).toBeInTheDocument();
    });

    it("should render tab badges", () => {
      renderWithProviders(<PageHeader title="Page" tabs={mockTabs} />);

      expect(screen.getByText("5")).toBeInTheDocument();
    });

    it("should render custom children", () => {
      renderWithProviders(
        <PageHeader title="Page">
          <div>Custom Content</div>
        </PageHeader>,
      );

      expect(screen.getByText("Custom Content")).toBeInTheDocument();
    });

    it("should render divider by default", () => {
      const { container } = renderWithProviders(<PageHeader title="Page" />);

      expect(container.querySelector(".MuiDivider-root")).toBeInTheDocument();
    });

    it("should not render divider when showDivider is false", () => {
      const { container } = renderWithProviders(
        <PageHeader title="Page" showDivider={false} />,
      );

      expect(
        container.querySelector(".MuiDivider-root"),
      ).not.toBeInTheDocument();
    });
  });

  describe("breadcrumb interactions", () => {
    it("should call onBreadcrumbClick when breadcrumb is clicked", async () => {
      const user = userEvent.setup();
      const onBreadcrumbClick = vi.fn();

      renderWithProviders(
        <PageHeader
          title="Settings"
          breadcrumbs={mockBreadcrumbs}
          onBreadcrumbClick={onBreadcrumbClick}
        />,
      );
      await user.click(screen.getByText("Home"));

      expect(onBreadcrumbClick).toHaveBeenCalledWith(mockBreadcrumbs[0]);
    });

    it("should not make last breadcrumb clickable", () => {
      const onBreadcrumbClick = vi.fn();

      renderWithProviders(
        <PageHeader
          title="Settings"
          breadcrumbs={mockBreadcrumbs}
          onBreadcrumbClick={onBreadcrumbClick}
        />,
      );

      // Get the breadcrumb specifically (not the title)
      const breadcrumbNav = screen.getByRole("navigation", {
        name: /breadcrumb/i,
      });
      const lastBreadcrumb = within(breadcrumbNav).getByText("Settings");
      expect(lastBreadcrumb.tagName).not.toBe("BUTTON");
    });
  });

  describe("action interactions", () => {
    it("should call action onClick when clicked", async () => {
      const user = userEvent.setup();

      renderWithProviders(<PageHeader title="Page" actions={mockActions} />);

      await user.click(screen.getByRole("button", { name: /save/i }));

      expect(mockActions[0].onClick).toHaveBeenCalled();
    });

    it("should handle multiple action clicks", async () => {
      const user = userEvent.setup();

      renderWithProviders(<PageHeader title="Page" actions={mockActions} />);

      await user.click(screen.getByRole("button", { name: /save/i }));
      await user.click(screen.getByRole("button", { name: /delete/i }));

      expect(mockActions[0].onClick).toHaveBeenCalledTimes(1);
      expect(mockActions[1].onClick).toHaveBeenCalledTimes(1);
    });

    it("should disable action when disabled prop is true", () => {
      const disabledAction: PageHeaderAction = {
        id: "disabled",
        label: "Disabled",
        disabled: true,
        onClick: vi.fn(),
      };

      renderWithProviders(
        <PageHeader title="Page" actions={[disabledAction]} />,
      );

      expect(screen.getByRole("button", { name: /disabled/i })).toBeDisabled();
    });

    it("should show loading state", () => {
      const loadingAction: PageHeaderAction = {
        id: "loading",
        label: "Loading",
        loading: true,
        onClick: vi.fn(),
      };

      renderWithProviders(
        <PageHeader title="Page" actions={[loadingAction]} />,
      );

      expect(screen.getByRole("progressbar")).toBeInTheDocument();
    });
  });

  describe("tab interactions", () => {
    it("should call onTabChange when tab is clicked", async () => {
      const user = userEvent.setup();
      const onTabChange = vi.fn();

      renderWithProviders(
        <PageHeader title="Page" tabs={mockTabs} onTabChange={onTabChange} />,
      );

      await user.click(screen.getByRole("tab", { name: /details/i }));

      expect(onTabChange).toHaveBeenCalledWith("details");
    });

    it("should set first tab as active by default", () => {
      renderWithProviders(<PageHeader title="Page" tabs={mockTabs} />);

      expect(screen.getByRole("tab", { name: /overview/i })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });

    it("should set specified tab as active", () => {
      renderWithProviders(
        <PageHeader title="Page" tabs={mockTabs} activeTab="details" />,
      );

      expect(screen.getByRole("tab", { name: /details/i })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });

    it("should disable tab when disabled prop is true", () => {
      renderWithProviders(<PageHeader title="Page" tabs={mockTabs} />);

      const settingsTab = screen.getByRole("tab", { name: /settings/i });
      // MUI Tabs set disabled attribute
      expect(settingsTab).toBeDisabled();
    });
  });

  describe("variants", () => {
    it("should apply default variant", () => {
      renderWithProviders(<PageHeader title="Page" variant="default" />);

      expect(screen.getByRole("heading", { name: "Page" })).toBeInTheDocument();
    });

    it("should apply paper variant", () => {
      renderWithProviders(<PageHeader title="Page" variant="paper" />);

      expect(screen.getByRole("heading", { name: "Page" })).toBeInTheDocument();
    });

    it("should apply transparent variant", () => {
      renderWithProviders(<PageHeader title="Page" variant="transparent" />);

      expect(screen.getByRole("heading", { name: "Page" })).toBeInTheDocument();
    });
  });

  describe("accessibility", () => {
    it("should have proper heading hierarchy", () => {
      renderWithProviders(<PageHeader title="Page Title" />);

      const heading = screen.getByRole("heading", { name: "Page Title" });
      expect(heading.tagName).toBe("H1");
    });

    it("should have proper ARIA labels for tabs", () => {
      renderWithProviders(<PageHeader title="Page" tabs={mockTabs} />);

      expect(
        screen.getByRole("tablist", { name: "page tabs" }),
      ).toBeInTheDocument();
    });

    it("should have proper ARIA labels for breadcrumbs", () => {
      renderWithProviders(
        <PageHeader title="Page" breadcrumbs={mockBreadcrumbs} />,
      );

      expect(screen.getByLabelText("breadcrumb")).toBeInTheDocument();
    });
  });

  describe("edge cases", () => {
    it("should handle empty breadcrumbs array", () => {
      renderWithProviders(<PageHeader title="Page" breadcrumbs={[]} />);

      expect(screen.queryByLabelText("breadcrumb")).not.toBeInTheDocument();
    });

    it("should handle empty actions array", () => {
      renderWithProviders(<PageHeader title="Page" actions={[]} />);

      expect(screen.getByRole("heading", { name: "Page" })).toBeInTheDocument();
    });

    it("should handle empty tabs array", () => {
      renderWithProviders(<PageHeader title="Page" tabs={[]} />);

      expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
    });

    it("should handle long title text", () => {
      const longTitle =
        "This is a very long page title that should still render correctly";

      renderWithProviders(<PageHeader title={longTitle} />);

      expect(
        screen.getByRole("heading", { name: longTitle }),
      ).toBeInTheDocument();
    });

    it("should apply custom className", () => {
      const { container } = renderWithProviders(
        <PageHeader title="Page" className="custom-header" />,
      );

      expect(container.querySelector(".custom-header")).toBeInTheDocument();
    });
  });

  describe("complex scenarios", () => {
    it("should render all features together", () => {
      renderWithProviders(
        <PageHeader
          title="Dashboard"
          subtitle="Overview of your data"
          icon={DashboardIcon}
          breadcrumbs={mockBreadcrumbs}
          actions={mockActions}
          tabs={mockTabs}
          activeTab="overview"
        >
          <div>Custom content area</div>
        </PageHeader>,
      );

      expect(
        screen.getByRole("heading", { name: "Dashboard" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Overview of your data")).toBeInTheDocument();
      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /save/i })).toBeInTheDocument();
      expect(
        screen.getByRole("tab", { name: /overview/i }),
      ).toBeInTheDocument();
      expect(screen.getByText("Custom content area")).toBeInTheDocument();
    });
  });
});
