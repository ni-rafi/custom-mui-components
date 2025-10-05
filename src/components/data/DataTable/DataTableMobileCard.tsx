/**
 * DataTableMobileCard component for mobile responsive view.
 */

import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
  Box,
  Card,
  CardContent,
  Checkbox,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import type React from "react";

import type { Column } from "./types";

const StyledCard = styled(Card, {
  shouldForwardProp: (prop) =>
    !["selected", "clickable"].includes(prop as string),
})<{ selected: boolean; clickable: boolean }>(
  ({ theme, selected, clickable }) => ({
    marginBottom: theme.spacing(2),
    border: selected ? `2px solid ${theme.palette.primary.main}` : undefined,
    ...(clickable && {
      cursor: "pointer",
      "&:hover": {
        boxShadow: theme.shadows[4],
      },
    }),
  }),
);

const CardHeader = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  marginBottom: theme.spacing(1),
}));

const FieldRow = styled(Box)(({ theme }) => ({
  display: "flex",
  marginBottom: theme.spacing(0.5),
  "&:last-child": {
    marginBottom: 0,
  },
}));

const FieldLabel = styled(Typography)(({ theme }) => ({
  fontWeight: theme.typography.fontWeightMedium,
  color: theme.palette.text.secondary,
  minWidth: 100,
  marginRight: theme.spacing(2),
}));

const FieldValue = styled(Typography)({
  flex: 1,
  wordBreak: "break-word",
});

export interface DataTableMobileCardProps<T = unknown> {
  /**
   * Row data.
   */
  row: T;

  /**
   * Row index.
   */
  index: number;

  /**
   * Columns to display.
   */
  columns: Column<T>[];

  /**
   * Row key.
   */
  rowKey: string | number;

  /**
   * Whether row is selected.
   */
  selected: boolean;

  /**
   * Selection handler.
   */
  onSelect?: () => void;

  /**
   * Click handler.
   */
  onClick?: () => void;

  /**
   * Actions menu handler.
   */
  onActionsClick?: (event: React.MouseEvent<HTMLElement>) => void;

  /**
   * Whether selection is enabled.
   */
  selectionEnabled: boolean;

  /**
   * Whether actions are enabled.
   */
  actionsEnabled: boolean;

  /**
   * Get cell value function.
   */
  getCellValue: (row: T, column: Column<T>) => unknown;

  /**
   * Test ID.
   */
  testId?: string;
}

/**
 * Mobile card view for DataTable rows.
 *
 * @param props - Card configuration.
 * @returns Rendered card component.
 */
export function DataTableMobileCard<T = unknown>({
  row,
  index,
  columns,
  rowKey,
  selected,
  onSelect,
  onClick,
  onActionsClick,
  selectionEnabled,
  actionsEnabled,
  getCellValue,
  testId = "data-table-mobile-card",
}: DataTableMobileCardProps<T>) {
  const isClickable = !!onClick;

  // Get first column as primary field
  const primaryColumn = columns[0];
  const primaryValue: React.ReactNode = primaryColumn
    ? primaryColumn.render
      ? primaryColumn.render(getCellValue(row, primaryColumn), row, index)
      : (getCellValue(row, primaryColumn) as React.ReactNode)
    : null;

  // Get remaining columns as secondary fields
  const secondaryColumns = columns.slice(1);

  return (
    <StyledCard
      selected={selected}
      clickable={isClickable}
      onClick={onClick}
      data-testid={`${testId}-${rowKey}`}
    >
      <CardContent>
        <CardHeader>
          <Box display="flex" alignItems="center" flex={1}>
            {selectionEnabled && (
              <Checkbox
                checked={selected}
                onChange={onSelect}
                onClick={(e) => e.stopPropagation()}
                data-testid={`${testId}-select-${rowKey}`}
              />
            )}
            <Typography variant="h6" component="div">
              {primaryValue}
            </Typography>
          </Box>
          {actionsEnabled && (
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                onActionsClick?.(e);
              }}
              data-testid={`${testId}-actions-${rowKey}`}
            >
              <MoreVertIcon />
            </IconButton>
          )}
        </CardHeader>

        <Stack spacing={0.5}>
          {secondaryColumns.map((column) => {
            const cellValue = getCellValue(row, column);
            const renderedValue: React.ReactNode = column.render
              ? column.render(cellValue, row, index)
              : (cellValue as React.ReactNode);

            return (
              <FieldRow key={column.id}>
                <FieldLabel variant="body2">{column.label}:</FieldLabel>
                <FieldValue variant="body2">{renderedValue}</FieldValue>
              </FieldRow>
            );
          })}
        </Stack>
      </CardContent>
    </StyledCard>
  );
}
