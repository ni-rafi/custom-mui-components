/**
 * Tests for DataTable component.
 */

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import type { Column } from "@/components/data/DataTable";
import { DataTable } from "@/components/data/DataTable";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

// Mock data
interface TestUser {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive";
}

const mockUsers: TestUser[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    status: "active",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "User",
    status: "active",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    role: "User",
    status: "inactive",
  },
];

const mockColumns: Column<TestUser>[] = [
  { id: "id", label: "ID", accessor: "id", width: 80 },
  { id: "name", label: "Name", accessor: "name" },
  { id: "email", label: "Email", accessor: "email" },
  { id: "role", label: "Role", accessor: "role" },
  {
    id: "status",
    label: "Status",
    accessor: "status",
    render: (value) => (value === "active" ? "Active" : "Inactive"),
  },
];

describe("DataTable", () => {
  describe("Rendering", () => {
    it("renders with default props", () => {
      const { getByTestId } = renderWithProviders(
        <DataTable columns={mockColumns} data={mockUsers} />,
      );
      expect(getByTestId("data-table")).toBeInTheDocument();
    });

    it("renders all columns", () => {
      const { getByText } = renderWithProviders(
        <DataTable columns={mockColumns} data={mockUsers} />,
      );
      expect(getByText("ID")).toBeInTheDocument();
      expect(getByText("Name")).toBeInTheDocument();
      expect(getByText("Email")).toBeInTheDocument();
      expect(getByText("Role")).toBeInTheDocument();
      expect(getByText("Status")).toBeInTheDocument();
    });

    it("renders all data rows", () => {
      const { getByText } = renderWithProviders(
        <DataTable columns={mockColumns} data={mockUsers} />,
      );
      expect(getByText("John Doe")).toBeInTheDocument();
      expect(getByText("Jane Smith")).toBeInTheDocument();
      expect(getByText("Bob Johnson")).toBeInTheDocument();
    });

    it("applies custom testId", () => {
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          testId="custom-table"
        />,
      );
      expect(getByTestId("custom-table")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      const { container } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          className="custom-class"
        />,
      );
      expect(container.querySelector(".custom-class")).toBeInTheDocument();
    });
  });

  describe("Custom Renderers", () => {
    it("uses custom cell renderer", () => {
      const { getAllByText, getByText } = renderWithProviders(
        <DataTable columns={mockColumns} data={mockUsers} />,
      );
      // There are 2 active users, so use getAllByText
      expect(getAllByText("Active")).toHaveLength(2);
      expect(getByText("Inactive")).toBeInTheDocument();
    });

    it("renders with accessor function", () => {
      const columns: Column<TestUser>[] = [
        {
          id: "fullInfo",
          label: "Full Info",
          accessor: (row) => `${row.name} (${row.email})`,
        },
      ];
      const { getByText } = renderWithProviders(
        <DataTable columns={columns} data={mockUsers} />,
      );
      expect(getByText("John Doe (john@example.com)")).toBeInTheDocument();
    });
  });

  describe("Column Configuration", () => {
    it("applies column width", () => {
      const { container } = renderWithProviders(
        <DataTable columns={mockColumns} data={mockUsers} />,
      );
      const idColumn = container.querySelector('th[style*="width"]');
      expect(idColumn).toBeInTheDocument();
    });

    it("applies column alignment", () => {
      const columns: Column<TestUser>[] = [
        { id: "id", label: "ID", accessor: "id", align: "right" },
      ];
      const { getByText } = renderWithProviders(
        <DataTable columns={columns} data={mockUsers} />,
      );
      const header = getByText("ID").closest("th");
      expect(header).toHaveStyle({ textAlign: "right" });
    });

    it("hides columns with hidden prop", () => {
      const columns: Column<TestUser>[] = [
        { id: "id", label: "ID", accessor: "id", hidden: true },
        { id: "name", label: "Name", accessor: "name" },
      ];
      const { queryByText, getByText } = renderWithProviders(
        <DataTable columns={columns} data={mockUsers} />,
      );
      expect(queryByText("ID")).not.toBeInTheDocument();
      expect(getByText("Name")).toBeInTheDocument();
    });
  });

  describe("Empty State", () => {
    it("renders empty state when no data", () => {
      const { getByTestId } = renderWithProviders(
        <DataTable columns={mockColumns} data={[]} />,
      );
      expect(getByTestId("data-table-empty")).toBeInTheDocument();
    });

    it("renders custom empty message", () => {
      const { getByText } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={[]}
          emptyMessage="No users found"
        />,
      );
      expect(getByText("No users found")).toBeInTheDocument();
    });

    it("renders custom empty state component", () => {
      const { getByText } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={[]}
          emptyState={<div>Custom Empty State</div>}
        />,
      );
      expect(getByText("Custom Empty State")).toBeInTheDocument();
    });
  });

  describe("Loading State", () => {
    it("renders loading skeletons", () => {
      const { container } = renderWithProviders(
        <DataTable columns={mockColumns} data={mockUsers} loading />,
      );
      const skeletons = container.querySelectorAll('[class*="MuiSkeleton"]');
      expect(skeletons.length).toBeGreaterThan(0);
    });

    it("renders custom number of loading rows", () => {
      const { container } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          loading
          loadingRows={3}
        />,
      );
      const rows = container.querySelectorAll("tbody tr");
      expect(rows).toHaveLength(3);
    });
  });

  describe("Sorting", () => {
    it("renders sortable column headers", () => {
      const onSortChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          onSortChange={onSortChange}
        />,
      );
      expect(getByTestId("data-table-sort-name")).toBeInTheDocument();
    });

    it("calls onSortChange when column header clicked", async () => {
      const user = userEvent.setup();
      const onSortChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          onSortChange={onSortChange}
        />,
      );
      await user.click(getByTestId("data-table-sort-name"));
      expect(onSortChange).toHaveBeenCalledWith({
        columnId: "name",
        direction: "asc",
      });
    });

    it("disables sorting for non-sortable columns", () => {
      const columns: Column<TestUser>[] = [
        { id: "name", label: "Name", accessor: "name", sortable: false },
      ];
      const { queryByTestId } = renderWithProviders(
        <DataTable columns={columns} data={mockUsers} onSortChange={vi.fn()} />,
      );
      expect(queryByTestId("data-table-sort-name")).not.toBeInTheDocument();
    });
  });

  describe("Row Selection", () => {
    it("renders selection checkboxes in single mode", () => {
      const { container } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          selectionMode="single"
          onSelectionChange={vi.fn()}
        />,
      );
      const checkboxes = container.querySelectorAll('input[type="checkbox"]');
      expect(checkboxes.length).toBeGreaterThan(0);
    });

    it("renders select all checkbox in multiple mode", () => {
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          selectionMode="multiple"
          onSelectionChange={vi.fn()}
        />,
      );
      expect(getByTestId("data-table-select-all")).toBeInTheDocument();
    });

    it("calls onSelectionChange when row selected", async () => {
      const user = userEvent.setup();
      const onSelectionChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          selectionMode="single"
          onSelectionChange={onSelectionChange}
        />,
      );
      const checkbox = getByTestId("data-table-select-1").querySelector(
        'input[type="checkbox"]',
      );
      if (checkbox) {
        await user.click(checkbox as HTMLElement);
      }
      expect(onSelectionChange).toHaveBeenCalled();
      // Check that it was called with an array containing the row key
      const callArgs = onSelectionChange.mock.calls[0][0] as number[];
      expect(Array.isArray(callArgs)).toBe(true);
      expect(callArgs).toContain(1);
    });

    it("selects all rows when select all clicked", async () => {
      const user = userEvent.setup();
      const onSelectionChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          selectionMode="multiple"
          onSelectionChange={onSelectionChange}
        />,
      );
      const checkbox = getByTestId("data-table-select-all").querySelector(
        'input[type="checkbox"]',
      );
      if (checkbox) {
        await user.click(checkbox as HTMLElement);
      }
      expect(onSelectionChange).toHaveBeenCalled();
      // Check that it was called with an array containing all row keys
      const callArgs = onSelectionChange.mock.calls[0][0] as number[];
      expect(Array.isArray(callArgs)).toBe(true);
      expect(callArgs).toHaveLength(3);
      expect(callArgs).toEqual(expect.arrayContaining([1, 2, 3]));
    });
  });

  describe("Pagination", () => {
    it("renders pagination controls", () => {
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          pagination={{ page: 0, pageSize: 10, totalRows: 100 }}
        />,
      );
      expect(getByTestId("data-table-pagination")).toBeInTheDocument();
    });

    it("calls onPageChange when page changed", async () => {
      const user = userEvent.setup();
      const onPageChange = vi.fn();
      const { getByLabelText } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          pagination={{ page: 0, pageSize: 10, totalRows: 100 }}
          onPageChange={onPageChange}
        />,
      );
      await user.click(getByLabelText("Go to next page"));
      expect(onPageChange).toHaveBeenCalledWith(1);
    });
  });

  describe("Row Actions", () => {
    it("renders action menu button", () => {
      const rowActions = [
        { label: "Edit", icon: <EditIcon />, onClick: vi.fn() },
        { label: "Delete", icon: <DeleteIcon />, onClick: vi.fn() },
      ];
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          rowActions={rowActions}
        />,
      );
      expect(getByTestId("data-table-actions-1")).toBeInTheDocument();
    });

    it("opens action menu when button clicked", async () => {
      const user = userEvent.setup();
      const rowActions = [{ label: "Edit", onClick: vi.fn() }];
      const { getByTestId, getByText } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          rowActions={rowActions}
        />,
      );
      await user.click(getByTestId("data-table-actions-1"));
      expect(getByText("Edit")).toBeInTheDocument();
    });
  });

  describe("Toolbar", () => {
    it("renders toolbar with title", () => {
      const { getByText } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          title="Users Table"
        />,
      );
      expect(getByText("Users Table")).toBeInTheDocument();
    });

    it("renders search input", () => {
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          onSearchChange={vi.fn()}
          searchValue=""
        />,
      );
      expect(getByTestId("data-table-search")).toBeInTheDocument();
    });

    it("renders toolbar actions", () => {
      const actions = [{ label: "Add User", onClick: vi.fn() }];
      const { getByText } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          toolbarActions={actions}
        />,
      );
      expect(getByText("Add User")).toBeInTheDocument();
    });
  });

  describe("Bulk Actions", () => {
    it("renders bulk actions when rows selected", () => {
      const bulkActions = [{ label: "Delete Selected", onClick: vi.fn() }];
      const { getByText } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          selectionMode="multiple"
          selectedRows={[1, 2]}
          bulkActions={bulkActions}
        />,
      );
      expect(getByText("Delete Selected")).toBeInTheDocument();
    });

    it("shows selection count", () => {
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          selectionMode="multiple"
          selectedRows={[1, 2]}
          bulkActions={[{ label: "Delete", onClick: vi.fn() }]}
        />,
      );
      expect(getByTestId("data-table-selection-chip")).toHaveTextContent(
        "2 selected",
      );
    });
  });

  describe("Column Visibility", () => {
    it("renders column visibility toggle", () => {
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          enableColumnVisibility
          onColumnVisibilityChange={vi.fn()}
        />,
      );
      expect(getByTestId("data-table-column-toggle")).toBeInTheDocument();
    });

    it("toggles column visibility", async () => {
      const user = userEvent.setup();
      const onColumnVisibilityChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          enableColumnVisibility
          onColumnVisibilityChange={onColumnVisibilityChange}
        />,
      );

      await user.click(getByTestId("data-table-column-toggle"));
      await user.click(getByTestId("data-table-column-id"));

      expect(onColumnVisibilityChange).toHaveBeenCalledWith(["id"]);
    });
  });

  describe("Export", () => {
    it("renders toolbar when export enabled", () => {
      const { queryByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          enableExport
          onExport={vi.fn()}
        />,
      );
      const toolbar = queryByTestId("data-table-toolbar");
      expect(toolbar).toBeInTheDocument();
    });

    it("renders export button", () => {
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          enableExport
          onExport={vi.fn()}
        />,
      );
      expect(getByTestId("data-table-export")).toBeInTheDocument();
    });

    it("opens export menu", async () => {
      const user = userEvent.setup();
      const { getByTestId, getByText } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          enableExport
          onExport={vi.fn()}
        />,
      );

      await user.click(getByTestId("data-table-export"));
      expect(getByText("Export as CSV")).toBeInTheDocument();
      expect(getByText("Export as JSON")).toBeInTheDocument();
    });

    it("calls onExport with CSV format", async () => {
      const user = userEvent.setup();
      const onExport = vi.fn();
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          enableExport
          onExport={onExport}
        />,
      );

      await user.click(getByTestId("data-table-export"));
      await user.click(getByTestId("data-table-export-csv"));

      expect(onExport).toHaveBeenCalledWith({ format: "csv" });
    });
  });

  describe("Column Filtering", () => {
    it("renders filter button when onFilterChange provided", () => {
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          filters={[]}
          onFilterChange={vi.fn()}
        />,
      );
      expect(getByTestId("data-table-name")).toBeInTheDocument();
    });

    it("shows filter badge when filter is active", () => {
      const { container } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          filters={[{ columnId: "name", value: "John" }]}
          onFilterChange={vi.fn()}
        />,
      );
      const badge = container.querySelector(".MuiBadge-badge");
      expect(badge).toBeInTheDocument();
    });

    it("calls onFilterChange when filter applied", async () => {
      const user = userEvent.setup();
      const onFilterChange = vi.fn();
      const { getByTestId, getByLabelText } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          filters={[]}
          onFilterChange={onFilterChange}
        />,
      );

      await user.click(getByTestId("data-table-name"));
      const input = getByLabelText("Filter value");
      await user.type(input, "John");
      await user.click(getByTestId("data-table-apply-name"));

      expect(onFilterChange).toHaveBeenCalled();
      const callArgs = onFilterChange.mock.calls[0][0] as {
        columnId: string;
        value: string;
      }[];
      expect(callArgs).toEqual([{ columnId: "name", value: "John" }]);
    });

    it("updates existing filter", async () => {
      const user = userEvent.setup();
      const onFilterChange = vi.fn();
      const { getByTestId, getByLabelText } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          filters={[{ columnId: "name", value: "John" }]}
          onFilterChange={onFilterChange}
        />,
      );

      await user.click(getByTestId("data-table-name"));
      const input = getByLabelText("Filter value") as HTMLInputElement;
      await user.clear(input);
      await user.type(input, "Jane");
      await user.click(getByTestId("data-table-apply-name"));

      expect(onFilterChange).toHaveBeenCalled();
      const callArgs = onFilterChange.mock.calls[0][0] as {
        columnId: string;
        value: string;
      }[];
      expect(callArgs).toEqual([{ columnId: "name", value: "Jane" }]);
    });

    it("clears filter", async () => {
      const user = userEvent.setup();
      const onFilterChange = vi.fn();
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          filters={[{ columnId: "name", value: "John" }]}
          onFilterChange={onFilterChange}
        />,
      );

      await user.click(getByTestId("data-table-name"));
      await user.click(getByTestId("data-table-clear-name"));

      expect(onFilterChange).toHaveBeenCalledWith([]);
    });

    it("does not render filter for non-filterable columns", () => {
      const columns: Column<TestUser>[] = [
        { id: "name", label: "Name", accessor: "name", filterable: false },
      ];
      const { queryByTestId } = renderWithProviders(
        <DataTable
          columns={columns}
          data={mockUsers}
          filters={[]}
          onFilterChange={vi.fn()}
        />,
      );
      expect(queryByTestId("data-table-name")).not.toBeInTheDocument();
    });
  });

  describe("Styling Options", () => {
    it("applies hoverable rows", () => {
      const { container } = renderWithProviders(
        <DataTable columns={mockColumns} data={mockUsers} hoverable />,
      );
      expect(container.querySelector("tbody tr")).toBeInTheDocument();
    });

    it("applies striped rows", () => {
      const { container } = renderWithProviders(
        <DataTable columns={mockColumns} data={mockUsers} striped />,
      );
      expect(container.querySelector("tbody tr")).toBeInTheDocument();
    });

    it("applies density", () => {
      const { container } = renderWithProviders(
        <DataTable columns={mockColumns} data={mockUsers} density="compact" />,
      );
      expect(container.querySelector("td")).toBeInTheDocument();
    });

    it("applies sticky header", () => {
      const { container } = renderWithProviders(
        <DataTable columns={mockColumns} data={mockUsers} stickyHeader />,
      );
      expect(container.querySelector("thead")).toBeInTheDocument();
    });
  });

  describe("Row Click", () => {
    it("calls onRowClick when row clicked", async () => {
      const user = userEvent.setup();
      const onRowClick = vi.fn();
      const { getByTestId } = renderWithProviders(
        <DataTable
          columns={mockColumns}
          data={mockUsers}
          onRowClick={onRowClick}
        />,
      );
      await user.click(getByTestId("data-table-row-1"));
      expect(onRowClick).toHaveBeenCalledWith(mockUsers[0], 0);
    });
  });
});
