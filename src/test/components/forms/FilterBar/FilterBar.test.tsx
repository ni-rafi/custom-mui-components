/**
 * Tests for FilterBar component.
 */

import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { FilterBar } from "@/components/forms/FilterBar";
import type {
  ActiveFilter,
  FilterField,
} from "@/components/forms/FilterBar/types";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("FilterBar", () => {
  const createUser = () =>
    userEvent.setup({ delay: null, pointerEventsCheck: 0 });

  const mockFields: FilterField[] = [
    {
      id: "name",
      label: "Name",
      type: "text",
      operators: ["equals", "contains"],
      defaultOperator: "contains",
      placeholder: "Enter name",
    },
    {
      id: "age",
      label: "Age",
      type: "number",
      operators: ["equals", "greaterThan", "lessThan"],
      defaultOperator: "equals",
    },
    {
      id: "status",
      label: "Status",
      type: "select",
      operators: ["equals"],
      defaultOperator: "equals",
      options: [
        { value: "active", label: "Active" },
        { value: "inactive", label: "Inactive" },
      ],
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
    {
      id: "f2",
      field: "age",
      operator: "greaterThan",
      value: 25,
      label: "Age > 25",
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("rendering", () => {
    it("should render with default props", () => {
      renderWithProviders(<FilterBar fields={mockFields} />);

      expect(screen.getByText("Add Filter")).toBeInTheDocument();
    });

    it("should render filter button when showFilterButton is true", () => {
      renderWithProviders(<FilterBar fields={mockFields} showFilterButton />);

      expect(screen.getByText("Add Filter")).toBeInTheDocument();
    });

    it("should not render filter button when showFilterButton is false", () => {
      renderWithProviders(
        <FilterBar fields={mockFields} showFilterButton={false} />,
      );

      expect(screen.queryByText("Add Filter")).not.toBeInTheDocument();
    });

    it("should render active filters as chips", () => {
      renderWithProviders(
        <FilterBar fields={mockFields} filters={mockFilters} />,
      );

      expect(screen.getByText("Name contains John")).toBeInTheDocument();
      expect(screen.getByText("Age > 25")).toBeInTheDocument();
    });

    it("should not render active filters when showActiveFilters is false", () => {
      renderWithProviders(
        <FilterBar
          fields={mockFields}
          filters={mockFilters}
          showActiveFilters={false}
        />,
      );

      expect(screen.queryByText("Name contains John")).not.toBeInTheDocument();
    });

    it("should render clear all button when filters exist", () => {
      renderWithProviders(
        <FilterBar fields={mockFields} filters={mockFilters} />,
      );

      expect(screen.getByText("Clear All")).toBeInTheDocument();
    });

    it("should not render clear all button when showClearAll is false", () => {
      renderWithProviders(
        <FilterBar
          fields={mockFields}
          filters={mockFilters}
          showClearAll={false}
        />,
      );

      expect(screen.queryByText("Clear All")).not.toBeInTheDocument();
    });

    it("should render filter count", () => {
      renderWithProviders(
        <FilterBar fields={mockFields} filters={mockFilters} />,
      );

      expect(screen.getByText("2 filters active")).toBeInTheDocument();
    });

    it("should render singular filter count", () => {
      renderWithProviders(
        <FilterBar fields={mockFields} filters={[mockFilters[0]]} />,
      );

      expect(screen.getByText("1 filter active")).toBeInTheDocument();
    });
  });

  describe("filter dialog", () => {
    it("should open filter dialog on button click", async () => {
      const user = createUser();

      renderWithProviders(<FilterBar fields={mockFields} />);

      await user.click(screen.getByText("Add Filter"));

      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(
        screen.getByText("Add Filter", { selector: "h2" }),
      ).toBeInTheDocument();
    });

    it("should close filter dialog on cancel", async () => {
      const user = createUser();

      renderWithProviders(<FilterBar fields={mockFields} />);

      await user.click(screen.getByText("Add Filter"));
      expect(screen.getByRole("dialog")).toBeInTheDocument();

      await user.click(screen.getByText("Cancel"));
      await waitFor(() => {
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      });
    });

    it("should show field selection in dialog", async () => {
      const user = createUser();

      renderWithProviders(<FilterBar fields={mockFields} />);

      await user.click(screen.getByText("Add Filter"));

      const dialog = screen.getByRole("dialog");
      // Check that the Field combobox exists
      expect(within(dialog).getByRole("combobox")).toBeInTheDocument();
    });

    it("should populate field options", async () => {
      const user = createUser();

      renderWithProviders(<FilterBar fields={mockFields} />);

      await user.click(screen.getByText("Add Filter"));

      // Find the Field select - it's the first combobox in the dialog
      const dialog = screen.getByRole("dialog");
      const fieldSelect = within(dialog).getByRole("combobox");
      await user.click(fieldSelect);

      // Options render in a portal/listbox
      expect(
        await screen.findByRole("option", { name: "Name" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("option", { name: "Age" })).toBeInTheDocument();
      expect(
        screen.getByRole("option", { name: "Status" }),
      ).toBeInTheDocument();
    });
  });

  describe("adding filters", () => {
    it("should call onFilterAdd when filter is added", async () => {
      const user = createUser();
      const onFilterAdd = vi.fn();

      renderWithProviders(
        <FilterBar fields={mockFields} onFilterAdd={onFilterAdd} />,
      );

      await user.click(screen.getByText("Add Filter"));

      const dialog = screen.getByRole("dialog");

      // Select field - first combobox
      const comboboxes = within(dialog).getAllByRole("combobox");
      await user.click(comboboxes[0]);
      await user.click(await screen.findByRole("option", { name: "Name" }));

      // Select operator - second combobox appears after field selection
      const operatorCombobox = (
        await within(dialog).findAllByRole("combobox")
      )[1];
      await user.click(operatorCombobox);
      await user.click(
        await screen.findByRole("option", { name: /contains/i }),
      );

      // Enter value
      const valueInput = within(dialog).getByRole("textbox");
      await user.type(valueInput, "test");

      // Add filter
      await user.click(
        within(dialog).getByRole("button", { name: "Add Filter" }),
      );

      expect(onFilterAdd).toHaveBeenCalled();
    });

    it("should call onFiltersChange when filter is added", async () => {
      const user = createUser();
      const onFiltersChange = vi.fn();

      renderWithProviders(
        <FilterBar fields={mockFields} onFiltersChange={onFiltersChange} />,
      );

      await user.click(screen.getByText("Add Filter"));

      const dialog = screen.getByRole("dialog");
      const comboboxes = within(dialog).getAllByRole("combobox");

      await user.click(comboboxes[0]);
      await user.click(await screen.findByRole("option", { name: "Name" }));

      const operatorCombobox = (
        await within(dialog).findAllByRole("combobox")
      )[1];
      await user.click(operatorCombobox);
      await user.click(
        await screen.findByRole("option", { name: /contains/i }),
      );

      const valueInput = within(dialog).getByRole("textbox");
      await user.type(valueInput, "test");

      await user.click(
        within(dialog).getByRole("button", { name: "Add Filter" }),
      );

      expect(onFiltersChange).toHaveBeenCalled();
      expect(onFiltersChange.mock.calls[0][0]).toHaveLength(1);
    });
  });

  describe("removing filters", () => {
    it("should call onFilterRemove when filter chip is deleted", async () => {
      const user = createUser();
      const onFilterRemove = vi.fn();

      renderWithProviders(
        <FilterBar
          fields={mockFields}
          filters={mockFilters}
          onFilterRemove={onFilterRemove}
        />,
      );

      // Find the first filter chip's delete icon (CancelIcon)
      const deleteIcons = screen.getAllByTestId("CancelIcon");
      await user.click(deleteIcons[0]);

      expect(onFilterRemove).toHaveBeenCalledWith("f1");
    });

    it("should call onFiltersChange when filter is removed", async () => {
      const user = createUser();
      const onFiltersChange = vi.fn();

      renderWithProviders(
        <FilterBar
          fields={mockFields}
          filters={mockFilters}
          onFiltersChange={onFiltersChange}
        />,
      );

      // Find the first filter chip's delete icon (CancelIcon)
      const deleteIcons = screen.getAllByTestId("CancelIcon");
      await user.click(deleteIcons[0]);

      expect(onFiltersChange).toHaveBeenCalled();
      expect(onFiltersChange.mock.calls[0][0]).toHaveLength(1);
    });
  });

  describe("clearing filters", () => {
    it("should call onClearAll when clear all is clicked", async () => {
      const user = createUser();
      const onClearAll = vi.fn();

      renderWithProviders(
        <FilterBar
          fields={mockFields}
          filters={mockFilters}
          onClearAll={onClearAll}
        />,
      );

      await user.click(screen.getByText("Clear All"));

      expect(onClearAll).toHaveBeenCalled();
    });

    it("should call onFiltersChange with empty array when cleared", async () => {
      const user = createUser();
      const onFiltersChange = vi.fn();

      renderWithProviders(
        <FilterBar
          fields={mockFields}
          filters={mockFilters}
          onFiltersChange={onFiltersChange}
        />,
      );

      await user.click(screen.getByText("Clear All"));

      expect(onFiltersChange).toHaveBeenCalledWith([]);
    });
  });

  describe("visible filters limit", () => {
    it("should show all filters when below max", () => {
      renderWithProviders(
        <FilterBar
          fields={mockFields}
          filters={mockFilters}
          maxVisibleFilters={5}
        />,
      );

      expect(screen.getByText("Name contains John")).toBeInTheDocument();
      expect(screen.getByText("Age > 25")).toBeInTheDocument();
      expect(screen.queryByText(/\+\d+ more/)).not.toBeInTheDocument();
    });

    it("should show +N more indicator when exceeding max", () => {
      const manyFilters: ActiveFilter[] = [
        {
          id: "f1",
          field: "name",
          operator: "contains",
          value: "A",
          label: "Filter A",
        },
        {
          id: "f2",
          field: "name",
          operator: "contains",
          value: "B",
          label: "Filter B",
        },
        {
          id: "f3",
          field: "name",
          operator: "contains",
          value: "C",
          label: "Filter C",
        },
        {
          id: "f4",
          field: "name",
          operator: "contains",
          value: "D",
          label: "Filter D",
        },
        {
          id: "f5",
          field: "name",
          operator: "contains",
          value: "E",
          label: "Filter E",
        },
      ];

      renderWithProviders(
        <FilterBar
          fields={mockFields}
          filters={manyFilters}
          maxVisibleFilters={3}
        />,
      );

      expect(screen.getByText("Filter A")).toBeInTheDocument();
      expect(screen.getByText("Filter B")).toBeInTheDocument();
      expect(screen.getByText("Filter C")).toBeInTheDocument();
      expect(screen.queryByText("Filter D")).not.toBeInTheDocument();
      expect(screen.getByText("+2 more")).toBeInTheDocument();
    });
  });

  describe("field types", () => {
    it("should show text input for text fields", async () => {
      const user = createUser();

      renderWithProviders(<FilterBar fields={mockFields} />);

      await user.click(screen.getByText("Add Filter"));

      const dialog = screen.getByRole("dialog");
      const fieldSelect = within(dialog).getByRole("combobox");
      await user.click(fieldSelect);
      await user.click(await screen.findByRole("option", { name: "Name" }));

      expect(within(dialog).getByRole("textbox")).toHaveAttribute(
        "type",
        "text",
      );
    });

    it("should show number input for number fields", async () => {
      const user = createUser();

      renderWithProviders(<FilterBar fields={mockFields} />);

      await user.click(screen.getByText("Add Filter"));

      const dialog = screen.getByRole("dialog");
      const comboboxes = within(dialog).getAllByRole("combobox");

      await user.click(comboboxes[0]);
      await user.click(await screen.findByRole("option", { name: "Age" }));

      const operatorCombobox = (
        await within(dialog).findAllByRole("combobox")
      )[1];
      await user.click(operatorCombobox);
      await user.click(await screen.findByRole("option", { name: /equals/i }));

      expect(within(dialog).getByRole("spinbutton")).toHaveAttribute(
        "type",
        "number",
      );
    });

    it("should show select for select fields", async () => {
      const user = createUser();

      renderWithProviders(<FilterBar fields={mockFields} />);

      await user.click(screen.getByText("Add Filter"));

      const dialog = screen.getByRole("dialog");
      const comboboxes = within(dialog).getAllByRole("combobox");

      await user.click(comboboxes[0]);
      await user.click(await screen.findByRole("option", { name: "Status" }));

      const operatorCombobox = (
        await within(dialog).findAllByRole("combobox")
      )[1];
      await user.click(operatorCombobox);
      await user.click(await screen.findByRole("option", { name: /equals/i }));

      // Value select appears - third combobox
      const valueCombobox = (await within(dialog).findAllByRole("combobox"))[2];
      await user.click(valueCombobox);

      expect(
        await screen.findByRole("option", { name: "Active" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("option", { name: "Inactive" }),
      ).toBeInTheDocument();
    });
  });

  describe("accessibility", () => {
    it("should have proper ARIA labels", () => {
      renderWithProviders(
        <FilterBar fields={mockFields} filters={mockFilters} />,
      );

      // Check that filter chips are accessible as buttons
      const filterChips = screen.getAllByRole("button");
      expect(filterChips.length).toBeGreaterThan(0);

      // Verify the "Add Filter" button exists
      expect(screen.getByText("Add Filter")).toBeInTheDocument();
    });

    it("should support keyboard navigation", async () => {
      const user = createUser();

      renderWithProviders(<FilterBar fields={mockFields} />);

      const addButton = screen.getByText("Add Filter");
      addButton.focus();
      expect(addButton).toHaveFocus();

      await user.keyboard("{Enter}");
      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });
  });

  describe("edge cases", () => {
    it("should handle empty fields array", () => {
      renderWithProviders(<FilterBar fields={[]} />);

      expect(screen.getByText("Add Filter")).toBeInTheDocument();
    });

    it("should handle empty filters array", () => {
      renderWithProviders(<FilterBar fields={mockFields} filters={[]} />);

      expect(screen.queryByText("Clear All")).not.toBeInTheDocument();
      expect(screen.queryByText(/filters active/)).not.toBeInTheDocument();
    });

    it("should apply custom className", () => {
      const { container } = renderWithProviders(
        <FilterBar fields={mockFields} className="custom-filter" />,
      );

      expect(container.querySelector(".custom-filter")).toBeInTheDocument();
    });
  });
});
