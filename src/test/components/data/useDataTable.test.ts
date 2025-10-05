/**
 * Tests for useDataTable hook.
 */

import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { Column } from "@/components/data/DataTable";
import { useDataTable } from "@/components/data/DataTable";

interface TestUser {
  id: number;
  name: string;
  email: string;
}

const mockUsers: TestUser[] = [
  { id: 1, name: "John", email: "john@example.com" },
  { id: 2, name: "Jane", email: "jane@example.com" },
  { id: 3, name: "Bob", email: "bob@example.com" },
];

const mockColumns: Column<TestUser>[] = [
  { id: "id", label: "ID", accessor: "id" },
  { id: "name", label: "Name", accessor: "name" },
  { id: "email", label: "Email", accessor: "email" },
];

describe("useDataTable", () => {
  describe("Visible Columns", () => {
    it("returns all columns when none are hidden", () => {
      const { result } = renderHook(() =>
        useDataTable({ data: mockUsers, columns: mockColumns }),
      );
      expect(result.current.visibleColumns).toHaveLength(3);
    });

    it("filters out hidden columns", () => {
      const columns = [
        ...mockColumns,
        {
          id: "hidden",
          label: "Hidden",
          accessor: "id" as keyof TestUser,
          hidden: true,
        },
      ];
      const { result } = renderHook(() =>
        useDataTable({ data: mockUsers, columns }),
      );
      expect(result.current.visibleColumns).toHaveLength(3);
    });
  });

  describe("Row Keys", () => {
    it("uses id as default row key", () => {
      const { result } = renderHook(() =>
        useDataTable({ data: mockUsers, columns: mockColumns }),
      );
      expect(result.current.getRowKey(mockUsers[0], 0)).toBe(1);
    });

    it("uses custom row key accessor", () => {
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns: mockColumns,
          rowKey: "email",
        }),
      );
      expect(result.current.getRowKey(mockUsers[0], 0)).toBe(
        "john@example.com",
      );
    });

    it("uses row key function", () => {
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns: mockColumns,
          rowKey: (row) => `user-${row.id}`,
        }),
      );
      expect(result.current.getRowKey(mockUsers[0], 0)).toBe("user-1");
    });
  });

  describe("Row Selection", () => {
    it("checks if row is selected", () => {
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns: mockColumns,
          selectedRows: [1, 2],
        }),
      );
      expect(result.current.isRowSelected(1)).toBe(true);
      expect(result.current.isRowSelected(3)).toBe(false);
    });

    it("detects all rows selected", () => {
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns: mockColumns,
          selectedRows: [1, 2, 3],
        }),
      );
      expect(result.current.isAllSelected).toBe(true);
    });

    it("detects some rows selected", () => {
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns: mockColumns,
          selectedRows: [1, 2],
        }),
      );
      expect(result.current.isSomeSelected).toBe(true);
      expect(result.current.isAllSelected).toBe(false);
    });

    it("handles select all", () => {
      const onSelectionChange = vi.fn();
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns: mockColumns,
          selectedRows: [],
          onSelectionChange,
          selectionMode: "multiple",
        }),
      );

      act(() => {
        result.current.handleSelectAll();
      });

      expect(onSelectionChange).toHaveBeenCalledWith([1, 2, 3]);
    });

    it("handles deselect all", () => {
      const onSelectionChange = vi.fn();
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns: mockColumns,
          selectedRows: [1, 2, 3],
          onSelectionChange,
          selectionMode: "multiple",
        }),
      );

      act(() => {
        result.current.handleSelectAll();
      });

      expect(onSelectionChange).toHaveBeenCalledWith([]);
    });

    it("handles single row selection", () => {
      const onSelectionChange = vi.fn();
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns: mockColumns,
          selectedRows: [],
          onSelectionChange,
          selectionMode: "single",
        }),
      );

      act(() => {
        result.current.handleSelectRow(1);
      });

      expect(onSelectionChange).toHaveBeenCalledWith([1]);
    });

    it("handles multiple row selection", () => {
      const onSelectionChange = vi.fn();
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns: mockColumns,
          selectedRows: [1],
          onSelectionChange,
          selectionMode: "multiple",
        }),
      );

      act(() => {
        result.current.handleSelectRow(2);
      });

      expect(onSelectionChange).toHaveBeenCalledWith([1, 2]);
    });

    it("handles row deselection", () => {
      const onSelectionChange = vi.fn();
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns: mockColumns,
          selectedRows: [1, 2],
          onSelectionChange,
          selectionMode: "multiple",
        }),
      );

      act(() => {
        result.current.handleSelectRow(1);
      });

      expect(onSelectionChange).toHaveBeenCalledWith([2]);
    });
  });

  describe("Sorting", () => {
    it("handles sort change", () => {
      const onSortChange = vi.fn();
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns: mockColumns,
          onSortChange,
        }),
      );

      act(() => {
        result.current.handleSort("name");
      });

      expect(onSortChange).toHaveBeenCalledWith({
        columnId: "name",
        direction: "asc",
      });
    });

    it("cycles through sort directions", () => {
      const onSortChange = vi.fn();
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns: mockColumns,
          sortConfig: { columnId: "name", direction: "asc" },
          onSortChange,
        }),
      );

      act(() => {
        result.current.handleSort("name");
      });

      expect(onSortChange).toHaveBeenCalledWith({
        columnId: "name",
        direction: "desc",
      });
    });

    it("resets sort to null after desc", () => {
      const onSortChange = vi.fn();
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns: mockColumns,
          sortConfig: { columnId: "name", direction: "desc" },
          onSortChange,
        }),
      );

      act(() => {
        result.current.handleSort("name");
      });

      expect(onSortChange).toHaveBeenCalledWith({
        columnId: "name",
        direction: null,
      });
    });

    it("gets sort direction for column", () => {
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns: mockColumns,
          sortConfig: { columnId: "name", direction: "asc" },
        }),
      );

      expect(result.current.getSortDirection("name")).toBe("asc");
      expect(result.current.getSortDirection("email")).toBe(null);
    });

    it("does not sort non-sortable columns", () => {
      const onSortChange = vi.fn();
      const columns = [
        {
          id: "name",
          label: "Name",
          accessor: "name" as keyof TestUser,
          sortable: false,
        },
      ];
      const { result } = renderHook(() =>
        useDataTable({
          data: mockUsers,
          columns,
          onSortChange,
        }),
      );

      act(() => {
        result.current.handleSort("name");
      });

      expect(onSortChange).not.toHaveBeenCalled();
    });
  });

  describe("Cell Values", () => {
    it("gets cell value from accessor key", () => {
      const { result } = renderHook(() =>
        useDataTable({ data: mockUsers, columns: mockColumns }),
      );

      const value = result.current.getCellValue(mockUsers[0], mockColumns[1]);
      expect(value).toBe("John");
    });

    it("gets cell value from accessor function", () => {
      const columns: Column<TestUser>[] = [
        {
          id: "fullName",
          label: "Full Name",
          accessor: (row) => `${row.name} (${row.email})`,
        },
      ];
      const { result } = renderHook(() =>
        useDataTable({ data: mockUsers, columns }),
      );

      const value = result.current.getCellValue(mockUsers[0], columns[0]);
      expect(value).toBe("John (john@example.com)");
    });
  });
});
