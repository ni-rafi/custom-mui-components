/**
 * Custom hook for DataTable component logic.
 */

import { useCallback, useMemo } from "react";

import type { Column, SortConfig, SortDirection } from "./types";

interface UseDataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  rowKey?: keyof T | ((row: T) => string | number);
  selectedRows?: (string | number)[];
  onSelectionChange?: (selectedKeys: (string | number)[]) => void;
  sortConfig?: SortConfig;
  onSortChange?: (config: SortConfig) => void;
  selectionMode?: "none" | "single" | "multiple";
}

interface UseDataTableReturn<T> {
  visibleColumns: Column<T>[];
  getRowKey: (row: T, index: number) => string | number;
  isRowSelected: (rowKey: string | number) => boolean;
  isAllSelected: boolean;
  isSomeSelected: boolean;
  handleSelectAll: () => void;
  handleSelectRow: (rowKey: string | number) => void;
  handleSort: (columnId: string) => void;
  getSortDirection: (columnId: string) => SortDirection;
  getCellValue: (row: T, column: Column<T>) => unknown;
}

/**
 * Hook to manage DataTable state and interactions.
 *
 * @param props - DataTable configuration.
 * @returns DataTable state and handlers.
 */
export function useDataTable<T = unknown>({
  data,
  columns,
  rowKey = "id" as keyof T,
  selectedRows = [],
  onSelectionChange,
  sortConfig,
  onSortChange,
  selectionMode = "none",
}: UseDataTableProps<T>): UseDataTableReturn<T> {
  // Filter out hidden columns
  const visibleColumns = useMemo(
    () => columns.filter((col) => !col.hidden),
    [columns],
  );

  // Get row key function
  const getRowKey = useCallback(
    (row: T, index: number): string | number => {
      if (typeof rowKey === "function") {
        return rowKey(row);
      }
      return (row[rowKey] as string | number) ?? index;
    },
    [rowKey],
  );

  // Get all row keys
  const allRowKeys = useMemo(
    () => data.map((row, index) => getRowKey(row, index)),
    [data, getRowKey],
  );

  // Check if row is selected
  const isRowSelected = useCallback(
    (rowKey: string | number): boolean => {
      return selectedRows.includes(rowKey);
    },
    [selectedRows],
  );

  // Check if all rows are selected
  const isAllSelected = useMemo(() => {
    if (data.length === 0) return false;
    return allRowKeys.every((key) => selectedRows.includes(key));
  }, [allRowKeys, selectedRows, data.length]);

  // Check if some (but not all) rows are selected
  const isSomeSelected = useMemo(() => {
    if (selectedRows.length === 0) return false;
    return (
      !isAllSelected && allRowKeys.some((key) => selectedRows.includes(key))
    );
  }, [allRowKeys, selectedRows, isAllSelected]);

  // Handle select all
  const handleSelectAll = useCallback(() => {
    if (!onSelectionChange || selectionMode === "none") return;

    if (isAllSelected) {
      // Deselect all
      onSelectionChange([]);
    } else {
      // Select all
      onSelectionChange(allRowKeys);
    }
  }, [isAllSelected, allRowKeys, onSelectionChange, selectionMode]);

  // Handle select single row
  const handleSelectRow = useCallback(
    (rowKey: string | number) => {
      if (!onSelectionChange || selectionMode === "none") return;

      if (selectionMode === "single") {
        // Single selection: toggle or replace
        if (selectedRows.includes(rowKey)) {
          onSelectionChange([]);
        } else {
          onSelectionChange([rowKey]);
        }
      } else {
        // Multiple selection: toggle
        if (selectedRows.includes(rowKey)) {
          onSelectionChange(selectedRows.filter((key) => key !== rowKey));
        } else {
          onSelectionChange([...selectedRows, rowKey]);
        }
      }
    },
    [selectedRows, onSelectionChange, selectionMode],
  );

  // Handle column sort
  const handleSort = useCallback(
    (columnId: string) => {
      if (!onSortChange) return;

      const column = columns.find((col) => col.id === columnId);
      if (!column || column.sortable === false) return;

      let newDirection: SortDirection = "asc";

      if (sortConfig?.columnId === columnId) {
        // Cycle through: asc -> desc -> null
        if (sortConfig.direction === "asc") {
          newDirection = "desc";
        } else if (sortConfig.direction === "desc") {
          newDirection = null;
        }
      }

      onSortChange({
        columnId,
        direction: newDirection,
      });
    },
    [columns, sortConfig, onSortChange],
  );

  // Get sort direction for a column
  const getSortDirection = useCallback(
    (columnId: string): SortDirection => {
      if (sortConfig?.columnId === columnId) {
        return sortConfig.direction;
      }
      return null;
    },
    [sortConfig],
  );

  // Get cell value from row
  const getCellValue = useCallback((row: T, column: Column<T>): unknown => {
    if (typeof column.accessor === "function") {
      return column.accessor(row);
    }
    return row[column.accessor];
  }, []);

  return {
    visibleColumns,
    getRowKey,
    isRowSelected,
    isAllSelected,
    isSomeSelected,
    handleSelectAll,
    handleSelectRow,
    handleSort,
    getSortDirection,
    getCellValue,
  };
}
