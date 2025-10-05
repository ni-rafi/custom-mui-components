/**
 * Tests for useFilterBar hook.
 */

import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useFilterBar } from "@/components/forms/FilterBar/hooks/useFilterBar";
import type {
  ActiveFilter,
  FilterField,
  FilterPreset,
} from "@/components/forms/FilterBar/types";

describe("useFilterBar", () => {
  const mockFields: FilterField[] = [
    {
      id: "name",
      label: "Name",
      type: "text",
      operators: ["equals", "contains"],
      defaultOperator: "contains",
    },
    {
      id: "age",
      label: "Age",
      type: "number",
      operators: ["equals", "greaterThan", "lessThan"],
      defaultOperator: "equals",
    },
  ];

  const mockFilters: ActiveFilter[] = [
    {
      id: "f1",
      field: "name",
      operator: "contains",
      value: "John",
      label: "Name contains John",
    },
  ];

  const mockPreset: FilterPreset = {
    id: "preset1",
    name: "My Preset",
    description: "Test preset",
    filters: mockFilters,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("initialization", () => {
    it("should initialize with default values", () => {
      const { result } = renderHook(() => useFilterBar({ fields: mockFields }));

      expect(result.current.activeFilters).toEqual([]);
      expect(result.current.filterDialogOpen).toBe(false);
      expect(result.current.presetDialogOpen).toBe(false);
      expect(result.current.selectedField).toBeNull();
      expect(result.current.selectedOperator).toBeNull();
      expect(result.current.filterValue).toBeNull();
      expect(result.current.visibleFilters).toEqual([]);
      expect(result.current.hiddenFiltersCount).toBe(0);
    });

    it("should initialize with provided filters", () => {
      const { result } = renderHook(() =>
        useFilterBar({ fields: mockFields, filters: mockFilters }),
      );

      expect(result.current.activeFilters).toEqual(mockFilters);
    });
  });

  describe("dialog management", () => {
    it("should open and close filter dialog", () => {
      const { result } = renderHook(() => useFilterBar({ fields: mockFields }));

      expect(result.current.filterDialogOpen).toBe(false);

      act(() => {
        result.current.openFilterDialog();
      });

      expect(result.current.filterDialogOpen).toBe(true);

      act(() => {
        result.current.closeFilterDialog();
      });

      expect(result.current.filterDialogOpen).toBe(false);
    });

    it("should open and close preset dialog", () => {
      const { result } = renderHook(() => useFilterBar({ fields: mockFields }));

      expect(result.current.presetDialogOpen).toBe(false);

      act(() => {
        result.current.openPresetDialog();
      });

      expect(result.current.presetDialogOpen).toBe(true);

      act(() => {
        result.current.closePresetDialog();
      });

      expect(result.current.presetDialogOpen).toBe(false);
    });

    it("should reset form when closing filter dialog", () => {
      const { result } = renderHook(() => useFilterBar({ fields: mockFields }));

      act(() => {
        result.current.setSelectedField(mockFields[0]);
        result.current.setSelectedOperator("contains");
        result.current.setFilterValue("test");
      });

      expect(result.current.selectedField).toBe(mockFields[0]);

      act(() => {
        result.current.closeFilterDialog();
      });

      expect(result.current.selectedField).toBeNull();
      expect(result.current.selectedOperator).toBeNull();
      expect(result.current.filterValue).toBeNull();
    });
  });

  describe("filter form state", () => {
    it("should set selected field", () => {
      const { result } = renderHook(() => useFilterBar({ fields: mockFields }));

      act(() => {
        result.current.setSelectedField(mockFields[0]);
      });

      expect(result.current.selectedField).toBe(mockFields[0]);
    });

    it("should set selected operator", () => {
      const { result } = renderHook(() => useFilterBar({ fields: mockFields }));

      act(() => {
        result.current.setSelectedOperator("equals");
      });

      expect(result.current.selectedOperator).toBe("equals");
    });

    it("should set filter value", () => {
      const { result } = renderHook(() => useFilterBar({ fields: mockFields }));

      act(() => {
        result.current.setFilterValue("test");
      });

      expect(result.current.filterValue).toBe("test");
    });

    it("should reset filter form", () => {
      const { result } = renderHook(() => useFilterBar({ fields: mockFields }));

      act(() => {
        result.current.setSelectedField(mockFields[0]);
        result.current.setSelectedOperator("contains");
        result.current.setFilterValue("test");
      });

      act(() => {
        result.current.resetFilterForm();
      });

      expect(result.current.selectedField).toBeNull();
      expect(result.current.selectedOperator).toBeNull();
      expect(result.current.filterValue).toBeNull();
    });
  });

  describe("adding filters", () => {
    it("should add a new filter", () => {
      const onFiltersChange = vi.fn();
      const onFilterAdd = vi.fn();

      const { result } = renderHook(() =>
        useFilterBar({ fields: mockFields, onFiltersChange, onFilterAdd }),
      );

      act(() => {
        result.current.setSelectedField(mockFields[0]);
        result.current.setSelectedOperator("contains");
        result.current.setFilterValue("test");
      });

      act(() => {
        result.current.handleAddFilter();
      });

      expect(result.current.activeFilters).toHaveLength(1);
      expect(result.current.activeFilters[0].field).toBe("name");
      expect(result.current.activeFilters[0].operator).toBe("contains");
      expect(result.current.activeFilters[0].value).toBe("test");
      expect(onFiltersChange).toHaveBeenCalled();
      expect(onFilterAdd).toHaveBeenCalled();
    });

    it("should not add filter without field", () => {
      const { result } = renderHook(() => useFilterBar({ fields: mockFields }));

      act(() => {
        result.current.setSelectedOperator("contains");
        result.current.setFilterValue("test");
      });

      act(() => {
        result.current.handleAddFilter();
      });

      expect(result.current.activeFilters).toHaveLength(0);
    });

    it("should not add filter without operator", () => {
      const { result } = renderHook(() => useFilterBar({ fields: mockFields }));

      act(() => {
        result.current.setSelectedField(mockFields[0]);
        result.current.setFilterValue("test");
      });

      act(() => {
        result.current.handleAddFilter();
      });

      expect(result.current.activeFilters).toHaveLength(0);
    });

    it("should close dialog after adding filter", () => {
      const { result } = renderHook(() => useFilterBar({ fields: mockFields }));

      act(() => {
        result.current.openFilterDialog();
        result.current.setSelectedField(mockFields[0]);
        result.current.setSelectedOperator("contains");
        result.current.setFilterValue("test");
      });

      expect(result.current.filterDialogOpen).toBe(true);

      act(() => {
        result.current.handleAddFilter();
      });

      expect(result.current.filterDialogOpen).toBe(false);
    });
  });

  describe("removing filters", () => {
    it("should remove a filter", () => {
      const onFiltersChange = vi.fn();
      const onFilterRemove = vi.fn();

      const { result } = renderHook(() =>
        useFilterBar({
          fields: mockFields,
          filters: mockFilters,
          onFiltersChange,
          onFilterRemove,
        }),
      );

      expect(result.current.activeFilters).toHaveLength(1);

      act(() => {
        result.current.handleRemoveFilter("f1");
      });

      expect(result.current.activeFilters).toHaveLength(0);
      expect(onFiltersChange).toHaveBeenCalledWith([]);
      expect(onFilterRemove).toHaveBeenCalledWith("f1");
    });

    it("should not affect other filters when removing one", () => {
      const multipleFilters: ActiveFilter[] = [
        ...mockFilters,
        {
          id: "f2",
          field: "age",
          operator: "equals",
          value: 25,
          label: "Age equals 25",
        },
      ];

      const { result } = renderHook(() =>
        useFilterBar({ fields: mockFields, filters: multipleFilters }),
      );

      expect(result.current.activeFilters).toHaveLength(2);

      act(() => {
        result.current.handleRemoveFilter("f1");
      });

      expect(result.current.activeFilters).toHaveLength(1);
      expect(result.current.activeFilters[0].id).toBe("f2");
    });
  });

  describe("clearing filters", () => {
    it("should clear all filters", () => {
      const onFiltersChange = vi.fn();
      const onClearAll = vi.fn();

      const { result } = renderHook(() =>
        useFilterBar({
          fields: mockFields,
          filters: mockFilters,
          onFiltersChange,
          onClearAll,
        }),
      );

      expect(result.current.activeFilters).toHaveLength(1);

      act(() => {
        result.current.handleClearAll();
      });

      expect(result.current.activeFilters).toHaveLength(0);
      expect(onFiltersChange).toHaveBeenCalledWith([]);
      expect(onClearAll).toHaveBeenCalled();
    });
  });

  describe("visible filters", () => {
    it("should show all filters when below max", () => {
      const { result } = renderHook(() =>
        useFilterBar({
          fields: mockFields,
          filters: mockFilters,
          maxVisibleFilters: 3,
        }),
      );

      expect(result.current.visibleFilters).toHaveLength(1);
      expect(result.current.hiddenFiltersCount).toBe(0);
    });

    it("should limit visible filters to maxVisibleFilters", () => {
      const manyFilters: ActiveFilter[] = [
        {
          id: "f1",
          field: "name",
          operator: "contains",
          value: "A",
          label: "A",
        },
        {
          id: "f2",
          field: "name",
          operator: "contains",
          value: "B",
          label: "B",
        },
        {
          id: "f3",
          field: "name",
          operator: "contains",
          value: "C",
          label: "C",
        },
        {
          id: "f4",
          field: "name",
          operator: "contains",
          value: "D",
          label: "D",
        },
        {
          id: "f5",
          field: "name",
          operator: "contains",
          value: "E",
          label: "E",
        },
      ];

      const { result } = renderHook(() =>
        useFilterBar({
          fields: mockFields,
          filters: manyFilters,
          maxVisibleFilters: 3,
        }),
      );

      expect(result.current.visibleFilters).toHaveLength(3);
      expect(result.current.hiddenFiltersCount).toBe(2);
    });

    it("should show first N filters as visible", () => {
      const manyFilters: ActiveFilter[] = [
        {
          id: "f1",
          field: "name",
          operator: "contains",
          value: "A",
          label: "A",
        },
        {
          id: "f2",
          field: "name",
          operator: "contains",
          value: "B",
          label: "B",
        },
        {
          id: "f3",
          field: "name",
          operator: "contains",
          value: "C",
          label: "C",
        },
      ];

      const { result } = renderHook(() =>
        useFilterBar({
          fields: mockFields,
          filters: manyFilters,
          maxVisibleFilters: 2,
        }),
      );

      expect(result.current.visibleFilters[0].id).toBe("f1");
      expect(result.current.visibleFilters[1].id).toBe("f2");
    });
  });

  describe("preset management", () => {
    it("should select a preset", () => {
      const onFiltersChange = vi.fn();
      const onPresetSelect = vi.fn();

      const { result } = renderHook(() =>
        useFilterBar({ fields: mockFields, onFiltersChange, onPresetSelect }),
      );

      act(() => {
        result.current.handlePresetSelect(mockPreset);
      });

      expect(result.current.activeFilters).toEqual(mockPreset.filters);
      expect(onFiltersChange).toHaveBeenCalledWith(mockPreset.filters);
      expect(onPresetSelect).toHaveBeenCalledWith(mockPreset);
    });

    it("should save a preset", () => {
      const onPresetSave = vi.fn();

      const { result } = renderHook(() =>
        useFilterBar({
          fields: mockFields,
          filters: mockFilters,
          onPresetSave,
        }),
      );

      act(() => {
        result.current.openPresetDialog();
      });

      act(() => {
        result.current.handlePresetSave("New Preset", "Description");
      });

      expect(onPresetSave).toHaveBeenCalledWith({
        name: "New Preset",
        description: "Description",
        filters: mockFilters,
      });
      expect(result.current.presetDialogOpen).toBe(false);
    });

    it("should delete a preset", () => {
      const onPresetDelete = vi.fn();

      const { result } = renderHook(() =>
        useFilterBar({ fields: mockFields, onPresetDelete }),
      );

      act(() => {
        result.current.handlePresetDelete("preset1");
      });

      expect(onPresetDelete).toHaveBeenCalledWith("preset1");
    });
  });
});
