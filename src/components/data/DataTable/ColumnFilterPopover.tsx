/**
 * ColumnFilterPopover component for per-column filtering.
 */

import CloseIcon from "@mui/icons-material/Close";
import FilterListIcon from "@mui/icons-material/FilterList";
import {
  Badge,
  Box,
  Button,
  IconButton,
  MenuItem,
  Popover,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import type React from "react";
import { useState } from "react";

import type { Column } from "./types";

const FilterContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  minWidth: 250,
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
}));

const FilterActions = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
  justifyContent: "flex-end",
}));

export interface ColumnFilterPopoverProps<T = unknown> {
  /**
   * Column configuration.
   */
  column: Column<T>;

  /**
   * Current filter value.
   */
  filterValue?: unknown;

  /**
   * Filter change handler.
   */
  onFilterChange: (columnId: string, value: unknown) => void;

  /**
   * Clear filter handler.
   */
  onClearFilter: (columnId: string) => void;

  /**
   * Test ID.
   */
  testId?: string;
}

/**
 * Popover component for column filtering.
 *
 * @param props - Filter popover configuration.
 * @returns Rendered popover component.
 */
export function ColumnFilterPopover<T = unknown>({
  column,
  filterValue,
  onFilterChange,
  onClearFilter,
  testId = "column-filter",
}: ColumnFilterPopoverProps<T>) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [tempValue, setTempValue] = useState<unknown>(filterValue ?? "");

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setTempValue(filterValue ?? "");
  };

  const handleClose = () => {
    setAnchorEl(null);
    setTempValue(filterValue ?? "");
  };

  const handleApply = () => {
    if (tempValue && tempValue !== "") {
      onFilterChange(column.id, tempValue);
    } else {
      onClearFilter(column.id);
    }
    handleClose();
  };

  const handleClear = () => {
    setTempValue("");
    onClearFilter(column.id);
    handleClose();
  };

  const isOpen = Boolean(anchorEl);
  const hasFilter =
    filterValue !== undefined && filterValue !== "" && filterValue !== null;
  const filterType = column.filterType ?? "text";

  return (
    <>
      <IconButton
        size="small"
        onClick={handleOpen}
        data-testid={`${testId}-${column.id}`}
        sx={{ ml: 0.5 }}
      >
        <Badge color="primary" variant="dot" invisible={!hasFilter}>
          <FilterListIcon fontSize="small" />
        </Badge>
      </IconButton>

      <Popover
        open={isOpen}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        data-testid={`${testId}-popover-${column.id}`}
      >
        <FilterContent>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="subtitle2">Filter {column.label}</Typography>
            <IconButton size="small" onClick={handleClose} aria-label="close">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>

          {filterType === "text" && (
            <TextField
              fullWidth
              size="small"
              label="Filter value"
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleApply();
                }
              }}
              data-testid={`${testId}-input-${column.id}`}
            />
          )}

          {filterType === "number" && (
            <TextField
              fullWidth
              size="small"
              type="number"
              label="Filter value"
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleApply();
                }
              }}
              data-testid={`${testId}-input-${column.id}`}
            />
          )}

          {filterType === "select" && column.filterOptions && (
            <Select
              fullWidth
              size="small"
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
              displayEmpty
              data-testid={`${testId}-select-${column.id}`}
            >
              <MenuItem value="">
                <em>All</em>
              </MenuItem>
              {column.filterOptions.map((option) => (
                <MenuItem
                  key={String(option.value)}
                  value={String(option.value)}
                >
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          )}

          {filterType === "date" && (
            <TextField
              fullWidth
              size="small"
              type="date"
              label="Filter date"
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
              InputLabelProps={{ shrink: true }}
              data-testid={`${testId}-input-${column.id}`}
            />
          )}

          <FilterActions>
            <Button
              size="small"
              onClick={handleClear}
              data-testid={`${testId}-clear-${column.id}`}
            >
              Clear
            </Button>
            <Button
              size="small"
              variant="contained"
              onClick={handleApply}
              data-testid={`${testId}-apply-${column.id}`}
            >
              Apply
            </Button>
          </FilterActions>
        </FilterContent>
      </Popover>
    </>
  );
}
