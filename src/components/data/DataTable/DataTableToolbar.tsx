/**
 * DataTableToolbar component for search and actions.
 */

import DownloadIcon from "@mui/icons-material/Download";
import SearchIcon from "@mui/icons-material/Search";
import ViewColumnIcon from "@mui/icons-material/ViewColumn";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  IconButton,
  InputAdornment,
  ListItemText,
  Menu,
  MenuItem,
  TextField,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState } from "react";

import type { BulkAction, Column, ExportConfig, ToolbarAction } from "./types";

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(1),
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: theme.spacing(2),
  flexWrap: "wrap",
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    alignItems: "stretch",
  },
}));

const TitleSection = styled(Box)({
  flex: "0 0 auto",
});

const SearchSection = styled(Box)(({ theme }) => ({
  flex: "1 1 auto",
  minWidth: 200,
  maxWidth: 400,
  [theme.breakpoints.down("sm")]: {
    maxWidth: "100%",
  },
}));

const ActionsSection = styled(Box)(({ theme }) => ({
  flex: "0 0 auto",
  display: "flex",
  gap: theme.spacing(1),
  [theme.breakpoints.down("sm")]: {
    width: "100%",
    justifyContent: "flex-end",
  },
}));

export interface DataTableToolbarProps<T = unknown> {
  /**
   * Toolbar title.
   */
  title?: string;

  /**
   * Search value.
   */
  searchValue?: string;

  /**
   * Search change handler.
   */
  onSearchChange?: (value: string) => void;

  /**
   * Search placeholder.
   */
  searchPlaceholder?: string;

  /**
   * Toolbar actions.
   */
  actions?: ToolbarAction[];

  /**
   * Bulk actions for selected rows.
   */
  bulkActions?: BulkAction<T>[];

  /**
   * Selected row count.
   */
  selectedCount?: number;

  /**
   * Selected rows data.
   */
  selectedRows?: T[];

  /**
   * Selected row keys.
   */
  selectedKeys?: (string | number)[];

  /**
   * Columns for visibility toggle.
   */
  columns?: Column<T>[];

  /**
   * Hidden column IDs.
   */
  hiddenColumns?: string[];

  /**
   * Column visibility change handler.
   */
  onColumnVisibilityChange?: (hiddenColumns: string[]) => void;

  /**
   * Whether export is enabled.
   */
  enableExport?: boolean;

  /**
   * Export handler.
   */
  onExport?: (config: ExportConfig) => void;

  /**
   * Test ID.
   */
  testId?: string;
}

/**
 * Toolbar component for DataTable with search and actions.
 *
 * @param props - Toolbar configuration.
 * @returns Rendered toolbar component.
 */
export function DataTableToolbar<T = unknown>({
  title,
  searchValue = "",
  onSearchChange,
  searchPlaceholder = "Search...",
  actions,
  bulkActions,
  selectedCount = 0,
  selectedRows = [],
  selectedKeys = [],
  columns,
  hiddenColumns = [],
  onColumnVisibilityChange,
  enableExport = false,
  onExport,
  testId = "data-table-toolbar",
}: DataTableToolbarProps<T>) {
  const [columnMenuAnchor, setColumnMenuAnchor] = useState<null | HTMLElement>(
    null,
  );
  const [exportMenuAnchor, setExportMenuAnchor] = useState<null | HTMLElement>(
    null,
  );

  const hasSearch = !!onSearchChange;
  const resolvedActions = actions ?? [];
  const resolvedBulkActions = bulkActions ?? [];
  const resolvedColumns = columns ?? [];

  const hasActions = resolvedActions.length > 0;
  const hasBulkActions = resolvedBulkActions.length > 0 && selectedCount > 0;
  const hasColumnToggle =
    resolvedColumns.length > 0 && !!onColumnVisibilityChange;

  const handleColumnToggle = (columnId: string) => {
    if (!onColumnVisibilityChange) return;

    const newHidden = hiddenColumns.includes(columnId)
      ? hiddenColumns.filter((id) => id !== columnId)
      : [...hiddenColumns, columnId];

    onColumnVisibilityChange(newHidden);
  };

  const handleExport = (format: "csv" | "json") => {
    if (onExport) {
      onExport({ format });
    }
    setExportMenuAnchor(null);
  };

  return (
    <StyledToolbar data-testid={`${testId}-toolbar`}>
      {/* Title or Selection Info */}
      {selectedCount > 0 ? (
        <TitleSection>
          <Chip
            label={`${selectedCount} selected`}
            color="primary"
            data-testid={`${testId}-selection-chip`}
          />
        </TitleSection>
      ) : (
        title && (
          <TitleSection>
            <Typography variant="h6" component="div">
              {title}
            </Typography>
          </TitleSection>
        )
      )}

      {/* Search */}
      {hasSearch && !hasBulkActions && (
        <SearchSection>
          <TextField
            fullWidth
            size="small"
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            data-testid={`${testId}-search`}
          />
        </SearchSection>
      )}

      {/* Actions */}
      <ActionsSection>
        {/* Bulk Actions */}
        {hasBulkActions &&
          resolvedBulkActions.map((action, index) => (
            <Button
              key={index}
              variant="contained"
              color={action.color ?? "primary"}
              startIcon={action.icon}
              onClick={() => action.onClick(selectedRows, selectedKeys)}
              disabled={action.disabled}
              data-testid={`${testId}-bulk-action-${index}`}
            >
              {action.label}
            </Button>
          ))}

        {/* Regular Actions */}
        {!hasBulkActions &&
          hasActions &&
          resolvedActions.map((action, index) => (
            <Button
              key={index}
              variant="contained"
              color={action.color ?? "primary"}
              startIcon={action.icon}
              onClick={action.onClick}
              disabled={action.disabled}
              data-testid={`${testId}-action-${index}`}
            >
              {action.label}
            </Button>
          ))}

        {/* Column Visibility Toggle */}
        {hasColumnToggle && !hasBulkActions && (
          <>
            <Tooltip title="Show/Hide Columns">
              <IconButton
                onClick={(e) => setColumnMenuAnchor(e.currentTarget)}
                data-testid={`${testId}-column-toggle`}
              >
                <ViewColumnIcon />
              </IconButton>
            </Tooltip>
            <Menu
              anchorEl={columnMenuAnchor}
              open={Boolean(columnMenuAnchor)}
              onClose={() => setColumnMenuAnchor(null)}
            >
              {resolvedColumns.map((column) => (
                <MenuItem
                  key={column.id}
                  onClick={() => handleColumnToggle(column.id)}
                  data-testid={`${testId}-column-${column.id}`}
                >
                  <Checkbox checked={!hiddenColumns.includes(column.id)} />
                  <ListItemText primary={column.label} />
                </MenuItem>
              ))}
            </Menu>
          </>
        )}

        {/* Export */}
        {enableExport && !hasBulkActions && (
          <>
            <Tooltip title="Export Data">
              <IconButton
                onClick={(e) => setExportMenuAnchor(e.currentTarget)}
                data-testid={`${testId}-export`}
              >
                <DownloadIcon />
              </IconButton>
            </Tooltip>
            <Menu
              anchorEl={exportMenuAnchor}
              open={Boolean(exportMenuAnchor)}
              onClose={() => setExportMenuAnchor(null)}
            >
              <MenuItem
                onClick={() => handleExport("csv")}
                data-testid={`${testId}-export-csv`}
              >
                Export as CSV
              </MenuItem>
              <MenuItem
                onClick={() => handleExport("json")}
                data-testid={`${testId}-export-json`}
              >
                Export as JSON
              </MenuItem>
            </Menu>
          </>
        )}
      </ActionsSection>
    </StyledToolbar>
  );
}
