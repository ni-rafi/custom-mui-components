/**
 * Type definitions for FilterBar component.
 */

import type { ReactNode } from "react";

/**
 * Filter value types.
 */
export type FilterValue =
  | string
  | number
  | boolean
  | Date
  | string[]
  | number[]
  | null;

/**
 * Filter operator types.
 */
export type FilterOperator =
  | "equals"
  | "notEquals"
  | "contains"
  | "notContains"
  | "startsWith"
  | "endsWith"
  | "greaterThan"
  | "greaterThanOrEqual"
  | "lessThan"
  | "lessThanOrEqual"
  | "between"
  | "in"
  | "notIn"
  | "isNull"
  | "isNotNull";

/**
 * Filter field type.
 */
export type FilterFieldType =
  | "text"
  | "number"
  | "date"
  | "select"
  | "multiselect"
  | "boolean"
  | "daterange";

/**
 * Filter option for select/multiselect fields.
 */
export interface FilterOption {
  /** Option value */
  value: string | number;
  /** Option label */
  label: string;
  /** Optional icon */
  icon?: ReactNode;
}

/**
 * Filter field definition.
 */
export interface FilterField {
  /** Unique field identifier */
  id: string;
  /** Display label */
  label: string;
  /** Field type */
  type: FilterFieldType;
  /** Available operators for this field */
  operators?: FilterOperator[];
  /** Options for select/multiselect fields */
  options?: FilterOption[];
  /** Default operator */
  defaultOperator?: FilterOperator;
  /** Placeholder text */
  placeholder?: string;
  /** Whether field is disabled */
  disabled?: boolean;
}

/**
 * Active filter.
 */
export interface ActiveFilter {
  /** Filter identifier */
  id: string;
  /** Field being filtered */
  field: string;
  /** Filter operator */
  operator: FilterOperator;
  /** Filter value */
  value: FilterValue;
  /** Display label (computed) */
  label?: string;
}

/**
 * Saved filter preset.
 */
export interface FilterPreset {
  /** Preset identifier */
  id: string;
  /** Preset name */
  name: string;
  /** Preset description */
  description?: string;
  /** Active filters in this preset */
  filters: ActiveFilter[];
  /** Whether this is a default preset */
  isDefault?: boolean;
}

/**
 * Props for the FilterBar component.
 */
export interface FilterBarProps {
  /** Available filter fields */
  fields: FilterField[];
  /** Active filters */
  filters?: ActiveFilter[];
  /** Saved filter presets */
  presets?: FilterPreset[];
  /** Whether to show the filter button */
  showFilterButton?: boolean;
  /** Whether to show active filter chips */
  showActiveFilters?: boolean;
  /** Whether to show preset selector */
  showPresets?: boolean;
  /** Whether to show clear all button */
  showClearAll?: boolean;
  /** Maximum number of visible filter chips */
  maxVisibleFilters?: number;
  /** Callback when filters change */
  onFiltersChange?: (filters: ActiveFilter[]) => void;
  /** Callback when a filter is added */
  onFilterAdd?: (filter: ActiveFilter) => void;
  /** Callback when a filter is removed */
  onFilterRemove?: (filterId: string) => void;
  /** Callback when all filters are cleared */
  onClearAll?: () => void;
  /** Callback when a preset is selected */
  onPresetSelect?: (preset: FilterPreset) => void;
  /** Callback when a preset is saved */
  onPresetSave?: (preset: Omit<FilterPreset, "id">) => void;
  /** Callback when a preset is deleted */
  onPresetDelete?: (presetId: string) => void;
  /** Additional CSS class name */
  className?: string;
}

/**
 * Return type for useFilterBar hook.
 */
export interface UseFilterBarReturn {
  /** Active filters */
  activeFilters: ActiveFilter[];
  /** Whether filter dialog is open */
  filterDialogOpen: boolean;
  /** Whether preset dialog is open */
  presetDialogOpen: boolean;
  /** Selected field for new filter */
  selectedField: FilterField | null;
  /** Selected operator for new filter */
  selectedOperator: FilterOperator | null;
  /** Filter value being edited */
  filterValue: FilterValue;
  /** Visible filters (respecting maxVisible) */
  visibleFilters: ActiveFilter[];
  /** Hidden filters count */
  hiddenFiltersCount: number;
  /** Open filter dialog */
  openFilterDialog: () => void;
  /** Close filter dialog */
  closeFilterDialog: () => void;
  /** Open preset dialog */
  openPresetDialog: () => void;
  /** Close preset dialog */
  closePresetDialog: () => void;
  /** Set selected field */
  setSelectedField: (field: FilterField | null) => void;
  /** Set selected operator */
  setSelectedOperator: (operator: FilterOperator | null) => void;
  /** Set filter value */
  setFilterValue: (value: FilterValue) => void;
  /** Add new filter */
  handleAddFilter: () => void;
  /** Remove filter */
  handleRemoveFilter: (filterId: string) => void;
  /** Clear all filters */
  handleClearAll: () => void;
  /** Select preset */
  handlePresetSelect: (preset: FilterPreset) => void;
  /** Save preset */
  handlePresetSave: (name: string, description?: string) => void;
  /** Delete preset */
  handlePresetDelete: (presetId: string) => void;
  /** Reset filter form */
  resetFilterForm: () => void;
}
