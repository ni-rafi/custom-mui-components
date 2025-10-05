/**
 * Hook for managing FilterBar state and interactions.
 */

import { useCallback, useMemo, useState } from "react";

import type {
  ActiveFilter,
  FilterBarProps,
  FilterField,
  FilterOperator,
  FilterPreset,
  FilterValue,
  UseFilterBarReturn,
} from "../types";

/**
 * Custom hook for FilterBar component logic.
 *
 * @param props - FilterBar props
 * @returns FilterBar state and handlers
 */
export function useFilterBar({
  filters = [],
  maxVisibleFilters = 3,
  onFiltersChange,
  onFilterAdd,
  onFilterRemove,
  onClearAll,
  onPresetSelect,
  onPresetSave,
  onPresetDelete,
}: FilterBarProps): UseFilterBarReturn {
  const [activeFilters, setActiveFilters] = useState<ActiveFilter[]>(filters);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [presetDialogOpen, setPresetDialogOpen] = useState(false);
  const [selectedField, setSelectedField] = useState<FilterField | null>(null);
  const [selectedOperator, setSelectedOperator] =
    useState<FilterOperator | null>(null);
  const [filterValue, setFilterValue] = useState<FilterValue>(null);

  // Compute visible and hidden filters
  const visibleFilters = useMemo(() => {
    return activeFilters.slice(0, maxVisibleFilters);
  }, [activeFilters, maxVisibleFilters]);

  const hiddenFiltersCount = useMemo(() => {
    return Math.max(0, activeFilters.length - maxVisibleFilters);
  }, [activeFilters, maxVisibleFilters]);

  // Open filter dialog
  const openFilterDialog = useCallback(() => {
    setFilterDialogOpen(true);
  }, []);

  // Reset filter form
  const resetFilterForm = useCallback(() => {
    setSelectedField(null);
    setSelectedOperator(null);
    setFilterValue(null);
  }, []);

  // Close filter dialog
  const closeFilterDialog = useCallback(() => {
    setFilterDialogOpen(false);
    resetFilterForm();
  }, [resetFilterForm]);

  // Open preset dialog
  const openPresetDialog = useCallback(() => {
    setPresetDialogOpen(true);
  }, []);

  // Close preset dialog
  const closePresetDialog = useCallback(() => {
    setPresetDialogOpen(false);
  }, []);

  // Add new filter
  const handleAddFilter = useCallback(() => {
    if (!selectedField || !selectedOperator) return;

    const newFilter: ActiveFilter = {
      id: `filter-${Date.now()}`,
      field: selectedField.id,
      operator: selectedOperator,
      value: filterValue,
      label: `${selectedField.label} ${selectedOperator} ${String(filterValue)}`,
    };

    const updatedFilters = [...activeFilters, newFilter];
    setActiveFilters(updatedFilters);
    onFiltersChange?.(updatedFilters);
    onFilterAdd?.(newFilter);
    closeFilterDialog();
  }, [
    selectedField,
    selectedOperator,
    filterValue,
    activeFilters,
    onFiltersChange,
    onFilterAdd,
    closeFilterDialog,
  ]);

  // Remove filter
  const handleRemoveFilter = useCallback(
    (filterId: string) => {
      const updatedFilters = activeFilters.filter((f) => f.id !== filterId);
      setActiveFilters(updatedFilters);
      onFiltersChange?.(updatedFilters);
      onFilterRemove?.(filterId);
    },
    [activeFilters, onFiltersChange, onFilterRemove],
  );

  // Clear all filters
  const handleClearAll = useCallback(() => {
    setActiveFilters([]);
    onFiltersChange?.([]);
    onClearAll?.();
  }, [onFiltersChange, onClearAll]);

  // Select preset
  const handlePresetSelect = useCallback(
    (preset: FilterPreset) => {
      setActiveFilters(preset.filters);
      onFiltersChange?.(preset.filters);
      onPresetSelect?.(preset);
    },
    [onFiltersChange, onPresetSelect],
  );

  // Save preset
  const handlePresetSave = useCallback(
    (name: string, description?: string) => {
      const preset: Omit<FilterPreset, "id"> = {
        name,
        description,
        filters: activeFilters,
      };
      onPresetSave?.(preset);
      closePresetDialog();
    },
    [activeFilters, onPresetSave, closePresetDialog],
  );

  // Delete preset
  const handlePresetDelete = useCallback(
    (presetId: string) => {
      onPresetDelete?.(presetId);
    },
    [onPresetDelete],
  );

  return {
    activeFilters,
    filterDialogOpen,
    presetDialogOpen,
    selectedField,
    selectedOperator,
    filterValue,
    visibleFilters,
    hiddenFiltersCount,
    openFilterDialog,
    closeFilterDialog,
    openPresetDialog,
    closePresetDialog,
    setSelectedField,
    setSelectedOperator,
    setFilterValue,
    handleAddFilter,
    handleRemoveFilter,
    handleClearAll,
    handlePresetSelect,
    handlePresetSave,
    handlePresetDelete,
    resetFilterForm,
  };
}
