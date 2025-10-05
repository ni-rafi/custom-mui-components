/**
 * FilterBar component for advanced filtering.
 */

import ClearIcon from "@mui/icons-material/Clear";
import FilterListIcon from "@mui/icons-material/FilterList";
import { Box, Button, Chip, Stack, Typography } from "@mui/material";

import { FilterChip } from "./FilterChip";
import { FilterDialog } from "./FilterDialog";
import { useFilterBar } from "./hooks";
import type { FilterBarProps } from "./types";

/**
 * FilterBar component with advanced filtering capabilities.
 *
 * Provides a UI for adding, removing, and managing filters with support
 * for multiple field types, operators, and saved presets.
 *
 * @param props - Component props
 * @returns FilterBar element
 */
export function FilterBar({
  fields,
  filters = [],
  presets: _presets = [],
  showFilterButton = true,
  showActiveFilters = true,
  showPresets: _showPresets = false,
  showClearAll = true,
  maxVisibleFilters = 3,
  onFiltersChange,
  onFilterAdd,
  onFilterRemove,
  onClearAll,
  onPresetSelect,
  onPresetSave,
  onPresetDelete,
  className,
}: FilterBarProps) {
  const {
    activeFilters,
    filterDialogOpen,
    selectedField,
    selectedOperator,
    filterValue,
    visibleFilters,
    hiddenFiltersCount,
    openFilterDialog,
    closeFilterDialog,
    setSelectedField,
    setSelectedOperator,
    setFilterValue,
    handleAddFilter,
    handleRemoveFilter,
    handleClearAll,
  } = useFilterBar({
    fields,
    filters,
    maxVisibleFilters,
    onFiltersChange,
    onFilterAdd,
    onFilterRemove,
    onClearAll,
    onPresetSelect,
    onPresetSave,
    onPresetDelete,
  });

  return (
    <Box className={className}>
      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        flexWrap="wrap"
        sx={{ gap: 1 }}
      >
        {/* Filter Button */}
        {showFilterButton && (
          <Button
            variant="outlined"
            size="small"
            startIcon={<FilterListIcon />}
            onClick={openFilterDialog}
            sx={{
              borderRadius: 1,
              textTransform: "none",
            }}
          >
            Add Filter
          </Button>
        )}

        {/* Active Filters */}
        {showActiveFilters && visibleFilters.length > 0 && (
          <>
            {visibleFilters.map((filter) => (
              <FilterChip
                key={filter.id}
                filter={filter}
                onDelete={handleRemoveFilter}
              />
            ))}

            {/* Hidden Filters Indicator */}
            {hiddenFiltersCount > 0 && (
              <Chip
                label={`+${hiddenFiltersCount} more`}
                size="small"
                variant="outlined"
                sx={{ borderRadius: 1 }}
              />
            )}
          </>
        )}

        {/* Clear All Button */}
        {showClearAll && activeFilters.length > 0 && (
          <Button
            variant="text"
            size="small"
            startIcon={<ClearIcon />}
            onClick={handleClearAll}
            sx={{
              textTransform: "none",
              color: "text.secondary",
              "&:hover": {
                color: "error.main",
              },
            }}
          >
            Clear All
          </Button>
        )}

        {/* Active Filters Count */}
        {activeFilters.length > 0 && (
          <Typography variant="caption" color="text.secondary">
            {activeFilters.length} filter{activeFilters.length !== 1 ? "s" : ""}{" "}
            active
          </Typography>
        )}
      </Stack>

      {/* Filter Dialog */}
      <FilterDialog
        open={filterDialogOpen}
        fields={fields}
        selectedField={selectedField}
        selectedOperator={selectedOperator}
        filterValue={filterValue}
        onFieldChange={setSelectedField}
        onOperatorChange={setSelectedOperator}
        onValueChange={setFilterValue}
        onAdd={handleAddFilter}
        onClose={closeFilterDialog}
      />
    </Box>
  );
}
