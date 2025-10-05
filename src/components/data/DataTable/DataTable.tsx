/**
 * DataTable component for displaying tabular data with sorting, selection, and pagination.
 */

import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
  Box,
  Checkbox,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import type React from "react";
import { useState } from "react";

import { EmptyState } from "@/components/feedback/EmptyState/EmptyState";
import { LoadingSkeleton } from "@/components/feedback/LoadingSkeleton/LoadingSkeleton";

import { ColumnFilterPopover } from "./ColumnFilterPopover";
import { DataTableMobileCard } from "./DataTableMobileCard";
import { DataTableToolbar } from "./DataTableToolbar";
import type { ColumnFilter, DataTableProps, RowAction } from "./types";
import { useDataTable } from "./useDataTable";

// Styled components
const StyledTableContainer = styled(TableContainer, {
  shouldForwardProp: (prop) =>
    !["maxHeight", "bordered"].includes(prop as string),
})<{ maxHeight?: string | number; bordered: boolean }>(
  ({ theme, maxHeight, bordered }) => ({
    maxHeight,
    ...(bordered && {
      border: `1px solid ${theme.palette.divider}`,
    }),
  }),
);

const StyledTableRow = styled(TableRow, {
  shouldForwardProp: (prop) =>
    !["hoverable", "clickable"].includes(prop as string),
})<{ hoverable: boolean; clickable: boolean }>(
  ({ theme, hoverable, clickable }) => ({
    ...(hoverable && {
      "&:hover": {
        backgroundColor: theme.palette.action.hover,
      },
    }),
    ...(clickable && {
      cursor: "pointer",
    }),
  }),
);

const StyledTableCell = styled(TableCell, {
  shouldForwardProp: (prop) => prop !== "density",
})<{ density: "compact" | "medium" | "comfortable" }>(({ theme, density }) => {
  const paddingMap = {
    compact: theme.spacing(1),
    medium: theme.spacing(2),
    comfortable: theme.spacing(3),
  };

  return {
    padding: paddingMap[density],
  };
});

/**
 * DataTable component for displaying and managing tabular data.
 *
 * @param props - DataTable configuration.
 * @returns Rendered data table component.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function DataTable<T = any>({
  columns,
  data,
  rowKey,
  selectionMode = "none",
  selectedRows = [] as (string | number)[],
  onSelectionChange,
  sortConfig,
  onSortChange,
  pagination,
  onPageChange,
  onPageSizeChange,
  rowActions,
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search...",
  filters = [] as ColumnFilter[],
  onFilterChange,
  toolbarActions,
  bulkActions,
  title,
  showToolbar,
  enableColumnVisibility = false,
  hiddenColumns: hiddenColumnsProp = [],
  onColumnVisibilityChange,
  enableExport = false,
  onExport,
  loading = false,
  loadingRows = 5,
  emptyMessage = "No data available",
  emptyState,
  onRowClick,
  hoverable = true,
  striped = false,
  density = "medium",
  bordered = true,
  stickyHeader = false,
  maxHeight,
  className,
  testId = "data-table",
}: DataTableProps<T>) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // Apply hidden columns filter
  const filteredColumns = columns.map((col) => {
    const isHiddenProp = col.hidden ?? false;
    const isHiddenOverride = hiddenColumnsProp.includes(col.id);
    return {
      ...col,
      hidden: isHiddenProp || isHiddenOverride,
    };
  });

  const {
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
  } = useDataTable({
    data,
    columns: filteredColumns,
    rowKey,
    selectedRows,
    onSelectionChange,
    sortConfig,
    onSortChange,
    selectionMode,
  });

  // Get selected rows data
  const selectedRowsData = data.filter((row, index) => {
    const key = getRowKey(row, index);
    return selectedRows.includes(key);
  });

  const [actionMenuAnchor, setActionMenuAnchor] = useState<null | HTMLElement>(
    null,
  );
  const [actionMenuRow, setActionMenuRow] = useState<T | null>(null);
  const [actionMenuIndex, setActionMenuIndex] = useState<number>(-1);

  const hasSelection = selectionMode !== "none";
  const hasActions = (rowActions?.length ?? 0) > 0;
  const isClickable = !!onRowClick;
  const hasFilters = !!onFilterChange;

  // Handle filter change
  const handleFilterChange = (columnId: string, value: unknown) => {
    if (!onFilterChange) return;

    const existingFilter = filters.find((f) => f.columnId === columnId);
    if (existingFilter) {
      // Update existing filter
      onFilterChange(
        filters.map((f) => (f.columnId === columnId ? { columnId, value } : f)),
      );
    } else {
      // Add new filter
      onFilterChange([...filters, { columnId, value }]);
    }
  };

  // Handle clear filter
  const handleClearFilter = (columnId: string) => {
    if (!onFilterChange) return;
    onFilterChange(filters.filter((f) => f.columnId !== columnId));
  };

  // Get filter value for column
  const getFilterValue = (columnId: string) =>
    filters.find((f) => f.columnId === columnId)?.value;

  // Handle action menu open
  const handleActionMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    row: T,
    index: number,
  ) => {
    event.stopPropagation();
    setActionMenuAnchor(event.currentTarget);
    setActionMenuRow(row);
    setActionMenuIndex(index);
  };

  // Handle action menu close
  const handleActionMenuClose = () => {
    setActionMenuAnchor(null);
    setActionMenuRow(null);
    setActionMenuIndex(-1);
  };

  // Handle action click
  const handleActionClick = (action: RowAction<T>) => {
    if (actionMenuRow !== null) {
      action.onClick(actionMenuRow, actionMenuIndex);
    }
    handleActionMenuClose();
  };

  // Handle row click
  const handleRowClickInternal = (row: T, index: number) => {
    if (onRowClick) {
      onRowClick(row, index);
    }
  };

  // Render loading state
  if (loading) {
    return (
      <Paper className={className}>
        <StyledTableContainer
          maxHeight={maxHeight}
          bordered={bordered}
          data-testid={testId}
        >
          <Table stickyHeader={stickyHeader}>
            <TableHead>
              <TableRow>
                {hasSelection && (
                  <StyledTableCell density={density} padding="checkbox">
                    <Checkbox disabled />
                  </StyledTableCell>
                )}
                {visibleColumns.map((column) => (
                  <StyledTableCell
                    key={column.id}
                    density={density}
                    align={column.align}
                  >
                    {column.label}
                  </StyledTableCell>
                ))}
                {hasActions && (
                  <StyledTableCell density={density} align="right" />
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {Array.from({ length: loadingRows }).map((_, index) => (
                <TableRow key={index}>
                  {hasSelection && (
                    <TableCell padding="checkbox">
                      <LoadingSkeleton
                        variant="rectangular"
                        width={18}
                        height={18}
                      />
                    </TableCell>
                  )}
                  {visibleColumns.map((column) => (
                    <TableCell key={column.id}>
                      <LoadingSkeleton variant="text" />
                    </TableCell>
                  ))}
                  {hasActions && (
                    <TableCell>
                      <LoadingSkeleton
                        variant="circular"
                        width={24}
                        height={24}
                      />
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </StyledTableContainer>
      </Paper>
    );
  }

  // Determine if toolbar should be shown
  const toolbarHasContent = [
    Boolean(title),
    Boolean(onSearchChange),
    (toolbarActions?.length ?? 0) > 0,
    (bulkActions?.length ?? 0) > 0,
    Boolean(enableColumnVisibility),
    Boolean(enableExport),
  ].some(Boolean);

  const shouldShowToolbar = showToolbar !== false && toolbarHasContent;

  // Render empty state
  if (data.length === 0) {
    return (
      <Box data-testid={`${testId}-empty`}>
        {shouldShowToolbar && (
          <DataTableToolbar
            title={title}
            searchValue={searchValue}
            onSearchChange={onSearchChange}
            searchPlaceholder={searchPlaceholder}
            actions={toolbarActions}
            bulkActions={bulkActions}
            selectedCount={selectedRows.length}
            selectedRows={selectedRowsData}
            selectedKeys={selectedRows}
            columns={enableColumnVisibility ? columns : undefined}
            hiddenColumns={hiddenColumnsProp}
            onColumnVisibilityChange={onColumnVisibilityChange}
            enableExport={enableExport}
            onExport={onExport}
            testId={testId}
          />
        )}
        {emptyState ?? (
          <EmptyState
            title={emptyMessage}
            description="Try adjusting your filters or search criteria"
          />
        )}
      </Box>
    );
  }

  // Render mobile card view
  if (isMobile) {
    return (
      <Box data-testid={testId}>
        {shouldShowToolbar && (
          <DataTableToolbar
            title={title}
            searchValue={searchValue}
            onSearchChange={onSearchChange}
            searchPlaceholder={searchPlaceholder}
            actions={toolbarActions}
            bulkActions={bulkActions}
            selectedCount={selectedRows.length}
            selectedRows={selectedRowsData}
            selectedKeys={selectedRows}
            columns={enableColumnVisibility ? columns : undefined}
            hiddenColumns={hiddenColumnsProp}
            onColumnVisibilityChange={onColumnVisibilityChange}
            enableExport={enableExport}
            onExport={onExport}
            testId={testId}
          />
        )}
        <Box p={2}>
          {data.map((row, index) => {
            const rowKeyValue = getRowKey(row, index);
            const isSelected = isRowSelected(rowKeyValue);

            return (
              <DataTableMobileCard
                key={rowKeyValue}
                row={row}
                index={index}
                columns={visibleColumns}
                rowKey={rowKeyValue}
                selected={isSelected}
                onSelect={() => handleSelectRow(rowKeyValue)}
                onClick={
                  onRowClick
                    ? () => handleRowClickInternal(row, index)
                    : undefined
                }
                onActionsClick={(e) => handleActionMenuOpen(e, row, index)}
                selectionEnabled={Boolean(hasSelection)}
                actionsEnabled={Boolean(hasActions)}
                getCellValue={getCellValue}
                testId={testId}
              />
            );
          })}
        </Box>
        {pagination && (
          <TablePagination
            component="div"
            count={pagination.totalRows}
            page={pagination.page}
            onPageChange={(_, newPage) => onPageChange?.(newPage)}
            rowsPerPage={pagination.pageSize}
            onRowsPerPageChange={(e) =>
              onPageSizeChange?.(parseInt(e.target.value, 10))
            }
            rowsPerPageOptions={pagination.pageSizeOptions ?? [10, 25, 50, 100]}
            data-testid={`${testId}-pagination`}
          />
        )}
        {/* Action Menu */}
        {hasActions && (
          <Menu
            anchorEl={actionMenuAnchor}
            open={Boolean(actionMenuAnchor)}
            onClose={handleActionMenuClose}
            data-testid={`${testId}-action-menu`}
          >
            {rowActions?.map((action, idx) => {
              const isDisabled =
                typeof action.disabled === "function"
                  ? actionMenuRow && action.disabled(actionMenuRow)
                  : action.disabled;

              return (
                <MenuItem
                  key={idx}
                  onClick={() => handleActionClick(action)}
                  disabled={Boolean(isDisabled)}
                  data-testid={`${testId}-action-${idx}`}
                >
                  {action.icon && <Box mr={1}>{action.icon}</Box>}
                  {action.label}
                </MenuItem>
              );
            })}
          </Menu>
        )}
      </Box>
    );
  }

  // Render desktop table view
  return (
    <>
      {shouldShowToolbar && (
        <DataTableToolbar
          title={title}
          searchValue={searchValue}
          onSearchChange={onSearchChange}
          searchPlaceholder={searchPlaceholder}
          actions={toolbarActions}
          bulkActions={bulkActions}
          selectedCount={selectedRows.length}
          selectedRows={selectedRowsData}
          selectedKeys={selectedRows}
          columns={enableColumnVisibility ? columns : undefined}
          hiddenColumns={hiddenColumnsProp}
          onColumnVisibilityChange={onColumnVisibilityChange}
          enableExport={enableExport}
          onExport={onExport}
          testId={testId}
        />
      )}
      <Paper className={className}>
        <StyledTableContainer
          maxHeight={maxHeight}
          bordered={bordered}
          data-testid={testId}
        >
          <Table stickyHeader={stickyHeader}>
            <TableHead>
              <TableRow>
                {hasSelection && (
                  <StyledTableCell density={density} padding="checkbox">
                    {selectionMode === "multiple" && (
                      <Checkbox
                        checked={isAllSelected}
                        indeterminate={isSomeSelected}
                        onChange={handleSelectAll}
                        data-testid={`${testId}-select-all`}
                      />
                    )}
                  </StyledTableCell>
                )}
                {visibleColumns.map((column) => {
                  const sortDirection = getSortDirection(column.id);
                  const isSortable = column.sortable !== false;

                  return (
                    <StyledTableCell
                      key={column.id}
                      density={density}
                      align={column.align}
                      style={{ width: column.width, minWidth: column.minWidth }}
                    >
                      <Box display="flex" alignItems="center">
                        {isSortable && onSortChange ? (
                          <TableSortLabel
                            active={sortDirection !== null}
                            direction={sortDirection === "asc" ? "asc" : "desc"}
                            onClick={() => handleSort(column.id)}
                            IconComponent={
                              sortDirection === "asc"
                                ? ArrowUpwardIcon
                                : ArrowDownwardIcon
                            }
                            data-testid={`${testId}-sort-${column.id}`}
                          >
                            {column.label}
                          </TableSortLabel>
                        ) : (
                          <Typography variant="subtitle2" fontWeight="medium">
                            {column.label}
                          </Typography>
                        )}
                        {hasFilters && column.filterable !== false && (
                          <ColumnFilterPopover
                            column={column}
                            filterValue={getFilterValue(column.id)}
                            onFilterChange={handleFilterChange}
                            onClearFilter={handleClearFilter}
                            testId={testId}
                          />
                        )}
                      </Box>
                    </StyledTableCell>
                  );
                })}
                {hasActions && (
                  <StyledTableCell density={density} align="right">
                    <Typography variant="subtitle2" fontWeight="medium">
                      Actions
                    </Typography>
                  </StyledTableCell>
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((row, index) => {
                const rowKeyValue = getRowKey(row, index);
                const isSelected = isRowSelected(rowKeyValue);
                const isStriped = striped && index % 2 === 1;

                return (
                  <StyledTableRow
                    key={rowKeyValue}
                    selected={isSelected}
                    hoverable={hoverable}
                    clickable={isClickable}
                    onClick={() => handleRowClickInternal(row, index)}
                    sx={
                      isStriped
                        ? { backgroundColor: "action.hover" }
                        : undefined
                    }
                    data-testid={`${testId}-row-${rowKeyValue}`}
                  >
                    {hasSelection && (
                      <StyledTableCell density={density} padding="checkbox">
                        <Checkbox
                          checked={isSelected}
                          onChange={() => handleSelectRow(rowKeyValue)}
                          onClick={(e) => e.stopPropagation()}
                          data-testid={`${testId}-select-${rowKeyValue}`}
                        />
                      </StyledTableCell>
                    )}
                    {visibleColumns.map((column) => {
                      const cellValue = getCellValue(row, column);
                      const renderedValue: React.ReactNode = column.render
                        ? column.render(cellValue, row, index)
                        : (cellValue as React.ReactNode);

                      return (
                        <StyledTableCell
                          key={column.id}
                          density={density}
                          align={column.align}
                          data-testid={`${testId}-cell-${rowKeyValue}-${column.id}`}
                        >
                          {renderedValue}
                        </StyledTableCell>
                      );
                    })}
                    {hasActions && (
                      <StyledTableCell density={density} align="right">
                        <IconButton
                          size="small"
                          onClick={(e) => handleActionMenuOpen(e, row, index)}
                          data-testid={`${testId}-actions-${rowKeyValue}`}
                        >
                          <MoreVertIcon />
                        </IconButton>
                      </StyledTableCell>
                    )}
                  </StyledTableRow>
                );
              })}
            </TableBody>
          </Table>
        </StyledTableContainer>
      </Paper>

      {/* Pagination */}
      {pagination && (
        <TablePagination
          component="div"
          count={pagination.totalRows}
          page={pagination.page}
          onPageChange={(_, newPage) => onPageChange?.(newPage)}
          rowsPerPage={pagination.pageSize}
          onRowsPerPageChange={(e) =>
            onPageSizeChange?.(parseInt(e.target.value, 10))
          }
          rowsPerPageOptions={pagination.pageSizeOptions ?? [10, 25, 50, 100]}
          data-testid={`${testId}-pagination`}
        />
      )}

      {/* Action Menu */}
      {hasActions && (
        <Menu
          anchorEl={actionMenuAnchor}
          open={Boolean(actionMenuAnchor)}
          onClose={handleActionMenuClose}
          data-testid={`${testId}-action-menu`}
        >
          {rowActions?.map((action, idx) => {
            const isDisabled =
              typeof action.disabled === "function"
                ? actionMenuRow && action.disabled(actionMenuRow)
                : action.disabled;

            return (
              <MenuItem
                key={idx}
                onClick={() => handleActionClick(action)}
                disabled={Boolean(isDisabled)}
                data-testid={`${testId}-action-${idx}`}
              >
                {action.icon && <Box mr={1}>{action.icon}</Box>}
                {action.label}
              </MenuItem>
            );
          })}
        </Menu>
      )}
    </>
  );
}
