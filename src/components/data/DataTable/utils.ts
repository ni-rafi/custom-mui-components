/**
 * Utility functions for DataTable.
 */

import type { Column, ExportConfig } from "./types";

function getColumnValue<T>(row: T, column: Column<T>): unknown {
  return typeof column.accessor === "function"
    ? column.accessor(row)
    : row[column.accessor];
}

function stringifyValue(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (typeof value === "string") {
    return value;
  }
  if (
    typeof value === "number" ||
    typeof value === "boolean" ||
    typeof value === "bigint"
  ) {
    return String(value);
  }
  if (typeof value === "symbol") {
    return value.toString();
  }
  if (typeof value === "function") {
    return value.name || "[function]";
  }
  if (typeof value === "object") {
    try {
      return JSON.stringify(value);
    } catch {
      return "";
    }
  }
  return "";
}

function compareValues(aValue: unknown, bValue: unknown): number {
  const toNumber = (value: unknown): number | null => {
    if (value instanceof Date) {
      return value.getTime();
    }
    if (typeof value === "number") {
      return value;
    }
    if (typeof value === "bigint") {
      return Number(value);
    }
    if (typeof value === "boolean") {
      return value ? 1 : 0;
    }
    if (typeof value === "string") {
      const parsed = Number(value);
      return Number.isNaN(parsed) ? null : parsed;
    }
    return null;
  };

  const aNumber = toNumber(aValue);
  const bNumber = toNumber(bValue);

  if (aNumber !== null && bNumber !== null) {
    if (aNumber < bNumber) return -1;
    if (aNumber > bNumber) return 1;
    return 0;
  }

  const aString = stringifyValue(aValue);
  const bString = stringifyValue(bValue);

  return aString.localeCompare(bString, undefined, {
    numeric: true,
    sensitivity: "base",
  });
}

/**
 * Export data to CSV format.
 *
 * @param data - Data rows to export.
 * @param columns - Column definitions.
 * @param config - Export configuration.
 */
export function exportToCSV<T>(
  data: T[],
  columns: Column<T>[],
  config: ExportConfig,
): void {
  const { filename = "export", columns: columnIds } = config;

  // Filter columns to export
  const exportColumns = columnIds
    ? columns.filter((col) => columnIds.includes(col.id))
    : columns.filter((col) => !col.hidden);

  // Create CSV header
  const headers = exportColumns.map((col) => col.label).join(",");

  // Create CSV rows
  const rows = data.map((row) => {
    return exportColumns
      .map((col) => {
        const value = stringifyValue(getColumnValue(row, col));
        if (
          value.includes(",") ||
          value.includes('"') ||
          value.includes("\n")
        ) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      })
      .join(",");
  });

  // Combine header and rows
  const csv = [headers, ...rows].join("\n");

  // Create blob and download
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}.csv`);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Export data to JSON format.
 *
 * @param data - Data rows to export.
 * @param columns - Column definitions.
 * @param config - Export configuration.
 */
export function exportToJSON<T>(
  data: T[],
  columns: Column<T>[],
  config: ExportConfig,
): void {
  const { filename = "export", columns: columnIds } = config;

  // Filter columns to export
  const exportColumns = columnIds
    ? columns.filter((col) => columnIds.includes(col.id))
    : columns.filter((col) => !col.hidden);

  // Create JSON data
  const jsonData = data.map((row) => {
    const obj: Record<string, unknown> = {};
    exportColumns.forEach((col) => {
      obj[col.id] = getColumnValue(row, col);
    });
    return obj;
  });

  // Create blob and download
  const json = JSON.stringify(jsonData, null, 2);
  const blob = new Blob([json], { type: "application/json;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}.json`);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Filter data based on search value.
 *
 * @param data - Data rows to filter.
 * @param columns - Column definitions.
 * @param searchValue - Search string.
 * @returns Filtered data.
 */
export function filterDataBySearch<T>(
  data: T[],
  columns: Column<T>[],
  searchValue: string,
): T[] {
  if (!searchValue || searchValue.trim() === "") {
    return data;
  }

  const searchLower = searchValue.toLowerCase().trim();

  return data.filter((row) => {
    return columns.some((col) => {
      const stringValue = stringifyValue(
        getColumnValue(row, col),
      ).toLowerCase();
      return stringValue.includes(searchLower);
    });
  });
}

/**
 * Sort data based on sort configuration.
 *
 * @param data - Data rows to sort.
 * @param columns - Column definitions.
 * @param columnId - Column ID to sort by.
 * @param direction - Sort direction.
 * @returns Sorted data.
 */
export function sortData<T>(
  data: T[],
  columns: Column<T>[],
  columnId: string,
  direction: "asc" | "desc" | null,
): T[] {
  if (!direction) {
    return data;
  }

  const column = columns.find((col) => col.id === columnId);
  if (!column) {
    return data;
  }

  const sorted = [...data].sort((a, b) => {
    const aValue = getColumnValue(a, column);
    const bValue = getColumnValue(b, column);

    if (aValue == null && bValue == null) return 0;
    if (aValue == null) return 1;
    if (bValue == null) return -1;

    const comparison = compareValues(aValue, bValue);
    if (comparison === 0) {
      return 0;
    }
    return direction === "asc" ? comparison : -comparison;
  });

  return sorted;
}
