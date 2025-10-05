/**
 * Type definitions for DataTable component.
 */

import type { ReactNode } from "react";

/**
 * Column alignment options.
 */
export type ColumnAlign = "left" | "center" | "right";

/**
 * Sort direction.
 */
export type SortDirection = "asc" | "desc" | null;

/**
 * Column definition for DataTable.
 */
export interface Column<T = unknown> {
  /**
   * Unique identifier for the column.
   */
  id: string;

  /**
   * Column header label.
   */
  label: string;

  /**
   * Accessor function or key to get cell value from row data.
   */
  accessor: keyof T | ((row: T) => unknown);

  /**
   * Column width (CSS value).
   */
  width?: string | number;

  /**
   * Minimum column width (CSS value).
   */
  minWidth?: string | number;

  /**
   * Column alignment.
   * @default 'left'
   */
  align?: ColumnAlign;

  /**
   * Whether column is sortable.
   * @default true
   */
  sortable?: boolean;

  /**
   * Custom cell renderer function.
   */
  render?: (value: unknown, row: T, index: number) => ReactNode;

  /**
   * Whether column is hidden.
   * @default false
   */
  hidden?: boolean;

  /**
   * Whether column is filterable.
   * @default true
   */
  filterable?: boolean;

  /**
   * Filter type for the column.
   * @default 'text'
   */
  filterType?: "text" | "select" | "date" | "number";

  /**
   * Filter options for select type.
   */
  filterOptions?: { label: string; value: unknown }[];
}

/**
 * Row selection mode.
 */
export type SelectionMode = "none" | "single" | "multiple";

/**
 * Pagination configuration.
 */
export interface PaginationConfig {
  /**
   * Current page (0-indexed).
   */
  page: number;

  /**
   * Number of rows per page.
   */
  pageSize: number;

  /**
   * Total number of rows.
   */
  totalRows: number;

  /**
   * Available page size options.
   * @default [10, 25, 50, 100]
   */
  pageSizeOptions?: number[];
}

/**
 * Sort configuration.
 */
export interface SortConfig {
  /**
   * Column ID to sort by.
   */
  columnId: string;

  /**
   * Sort direction.
   */
  direction: SortDirection;
}

/**
 * Row action definition.
 */
export interface RowAction<T = unknown> {
  /**
   * Action label.
   */
  label: string;

  /**
   * Action icon.
   */
  icon?: ReactNode;

  /**
   * Action handler.
   */
  onClick: (row: T, index: number) => void;

  /**
   * Whether action is disabled for this row.
   */
  disabled?: boolean | ((row: T) => boolean);

  /**
   * Action color/severity.
   */
  color?: "default" | "primary" | "secondary" | "error" | "warning" | "success";
}

/**
 * Filter configuration for a column.
 */
export interface ColumnFilter {
  /**
   * Column ID to filter.
   */
  columnId: string;

  /**
   * Filter value.
   */
  value: unknown;
}

/**
 * Toolbar action button.
 */
export interface ToolbarAction {
  /**
   * Action label.
   */
  label: string;

  /**
   * Action icon.
   */
  icon?: ReactNode;

  /**
   * Action handler.
   */
  onClick: () => void;

  /**
   * Action color.
   */
  color?: "primary" | "secondary" | "error" | "warning" | "success" | "info";

  /**
   * Whether action is disabled.
   */
  disabled?: boolean;
}

/**
 * Bulk action for selected rows.
 */
export interface BulkAction<T = unknown> {
  /**
   * Action label.
   */
  label: string;

  /**
   * Action icon.
   */
  icon?: ReactNode;

  /**
   * Action handler with selected rows.
   */
  onClick: (selectedRows: T[], selectedKeys: (string | number)[]) => void;

  /**
   * Action color.
   */
  color?: "primary" | "secondary" | "error" | "warning" | "success" | "info";

  /**
   * Whether action is disabled.
   */
  disabled?: boolean;
}

/**
 * Export format options.
 */
export type ExportFormat = "csv" | "json";

/**
 * Export configuration.
 */
export interface ExportConfig {
  /**
   * Export format.
   */
  format: ExportFormat;

  /**
   * Filename (without extension).
   */
  filename?: string;

  /**
   * Columns to include in export.
   */
  columns?: string[];
}

/**
 * DataTable props.
 */
export interface DataTableProps<T = unknown> {
  /**
   * Column definitions.
   */
  columns: Column<T>[];

  /**
   * Table data rows.
   */
  data: T[];

  /**
   * Unique key accessor for rows.
   * @default 'id'
   */
  rowKey?: keyof T | ((row: T) => string | number);

  /**
   * Row selection mode.
   * @default 'none'
   */
  selectionMode?: SelectionMode;

  /**
   * Selected row keys.
   */
  selectedRows?: (string | number)[];

  /**
   * Selection change handler.
   */
  onSelectionChange?: (selectedKeys: (string | number)[]) => void;

  /**
   * Sort configuration.
   */
  sortConfig?: SortConfig;

  /**
   * Sort change handler.
   */
  onSortChange?: (config: SortConfig) => void;

  /**
   * Pagination configuration.
   */
  pagination?: PaginationConfig;

  /**
   * Page change handler.
   */
  onPageChange?: (page: number) => void;

  /**
   * Page size change handler.
   */
  onPageSizeChange?: (pageSize: number) => void;

  /**
   * Row actions.
   */
  rowActions?: RowAction<T>[];

  /**
   * Global search value.
   */
  searchValue?: string;

  /**
   * Search change handler.
   */
  onSearchChange?: (value: string) => void;

  /**
   * Search placeholder text.
   * @default 'Search...'
   */
  searchPlaceholder?: string;

  /**
   * Column filters.
   */
  filters?: ColumnFilter[];

  /**
   * Filter change handler.
   */
  onFilterChange?: (filters: ColumnFilter[]) => void;

  /**
   * Toolbar actions.
   */
  toolbarActions?: ToolbarAction[];

  /**
   * Bulk actions for selected rows.
   */
  bulkActions?: BulkAction<T>[];

  /**
   * Toolbar title.
   */
  title?: string;

  /**
   * Whether to show toolbar.
   * @default true if title, search, or actions provided
   */
  showToolbar?: boolean;

  /**
   * Whether to enable column visibility toggle.
   * @default false
   */
  enableColumnVisibility?: boolean;

  /**
   * Hidden column IDs.
   */
  hiddenColumns?: string[];

  /**
   * Column visibility change handler.
   */
  onColumnVisibilityChange?: (hiddenColumns: string[]) => void;

  /**
   * Whether to enable export functionality.
   * @default false
   */
  enableExport?: boolean;

  /**
   * Export handler.
   */
  onExport?: (config: ExportConfig) => void;

  /**
   * Whether table is loading.
   * @default false
   */
  loading?: boolean;

  /**
   * Number of skeleton rows to show when loading.
   * @default 5
   */
  loadingRows?: number;

  /**
   * Empty state message.
   */
  emptyMessage?: string;

  /**
   * Empty state component.
   */
  emptyState?: ReactNode;

  /**
   * Row click handler.
   */
  onRowClick?: (row: T, index: number) => void;

  /**
   * Whether rows are hoverable.
   * @default true
   */
  hoverable?: boolean;

  /**
   * Whether rows are striped (alternating colors).
   * @default false
   */
  striped?: boolean;

  /**
   * Table density.
   * @default 'medium'
   */
  density?: "compact" | "medium" | "comfortable";

  /**
   * Whether to show table borders.
   * @default true
   */
  bordered?: boolean;

  /**
   * Whether to enable sticky header.
   * @default false
   */
  stickyHeader?: boolean;

  /**
   * Maximum table height (enables scrolling).
   */
  maxHeight?: string | number;

  /**
   * Custom className for styling.
   */
  className?: string;

  /**
   * Test ID for testing purposes.
   */
  testId?: string;
}
