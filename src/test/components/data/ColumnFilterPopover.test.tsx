/**
 * Tests for ColumnFilterPopover component.
 */

import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import type { Column } from "@/components/data/DataTable";
import { ColumnFilterPopover } from "@/components/data/DataTable";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

interface TestData {
  id: number;
  name: string;
  age: number;
  status: string;
}

const textColumn: Column<TestData> = {
  id: "name",
  label: "Name",
  accessor: "name",
  filterType: "text",
};

const numberColumn: Column<TestData> = {
  id: "age",
  label: "Age",
  accessor: "age",
  filterType: "number",
};

const selectColumn: Column<TestData> = {
  id: "status",
  label: "Status",
  accessor: "status",
  filterType: "select",
  filterOptions: [
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" },
  ],
};

describe("ColumnFilterPopover", () => {
  describe("Rendering", () => {
    it("renders filter button", () => {
      const { getByTestId } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          onFilterChange={vi.fn()}
          onClearFilter={vi.fn()}
        />,
      );
      expect(getByTestId("column-filter-name")).toBeInTheDocument();
    });

    it("shows badge when filter is active", () => {
      const { container } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          filterValue="test"
          onFilterChange={vi.fn()}
          onClearFilter={vi.fn()}
        />,
      );
      const badge = container.querySelector(".MuiBadge-badge");
      expect(badge).toBeInTheDocument();
    });

    it("hides badge when no filter", () => {
      const { container } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          onFilterChange={vi.fn()}
          onClearFilter={vi.fn()}
        />,
      );
      const badge = container.querySelector(".MuiBadge-badge");
      expect(badge).toHaveClass("MuiBadge-invisible");
    });
  });

  describe("Text Filter", () => {
    it("opens popover when button clicked", async () => {
      const user = userEvent.setup();
      const { getByTestId, getByText } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          onFilterChange={vi.fn()}
          onClearFilter={vi.fn()}
        />,
      );

      await user.click(getByTestId("column-filter-name"));
      expect(getByText("Filter Name")).toBeInTheDocument();
    });

    it("renders text input", async () => {
      const user = userEvent.setup();
      const { getByTestId, getByLabelText } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          onFilterChange={vi.fn()}
          onClearFilter={vi.fn()}
        />,
      );

      await user.click(getByTestId("column-filter-name"));
      expect(getByLabelText("Filter value")).toBeInTheDocument();
    });

    it("calls onFilterChange when apply clicked", async () => {
      const user = userEvent.setup();
      const onFilterChange = vi.fn();
      const { getByTestId, getByLabelText } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          onFilterChange={onFilterChange}
          onClearFilter={vi.fn()}
        />,
      );

      await user.click(getByTestId("column-filter-name"));
      const input = getByLabelText("Filter value");
      await user.type(input, "John");
      await user.click(getByTestId("column-filter-apply-name"));

      expect(onFilterChange).toHaveBeenCalled();
      expect(onFilterChange).toHaveBeenCalledWith("name", expect.any(String));
      const callArgs = onFilterChange.mock.calls[0];
      expect(callArgs[0]).toBe("name");
      expect(callArgs[1]).toContain("John");
    });

    it("applies filter on Enter key", async () => {
      const user = userEvent.setup();
      const onFilterChange = vi.fn();
      const { getByTestId, getByLabelText } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          onFilterChange={onFilterChange}
          onClearFilter={vi.fn()}
        />,
      );

      await user.click(getByTestId("column-filter-name"));
      const input = getByLabelText("Filter value");
      await user.type(input, "John{Enter}");

      expect(onFilterChange).toHaveBeenCalled();
      const callArgs = onFilterChange.mock.calls[0];
      expect(callArgs[0]).toBe("name");
      expect(callArgs[1]).toContain("John");
    });

    it("calls onClearFilter when clear clicked", async () => {
      const user = userEvent.setup();
      const onClearFilter = vi.fn();
      const { getByTestId } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          filterValue="test"
          onFilterChange={vi.fn()}
          onClearFilter={onClearFilter}
        />,
      );

      await user.click(getByTestId("column-filter-name"));
      await user.click(getByTestId("column-filter-clear-name"));

      expect(onClearFilter).toHaveBeenCalledWith("name");
    });

    it("shows existing filter value", async () => {
      const user = userEvent.setup();
      const { getByTestId, getByLabelText } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          filterValue="existing"
          onFilterChange={vi.fn()}
          onClearFilter={vi.fn()}
        />,
      );

      await user.click(getByTestId("column-filter-name"));
      const input = getByLabelText("Filter value") as HTMLInputElement;
      expect(input.value).toBe("existing");
    });
  });

  describe("Number Filter", () => {
    it("renders number input", async () => {
      const user = userEvent.setup();
      const { getByTestId, getByLabelText } = renderWithProviders(
        <ColumnFilterPopover
          column={numberColumn}
          onFilterChange={vi.fn()}
          onClearFilter={vi.fn()}
        />,
      );

      await user.click(getByTestId("column-filter-age"));
      const input = getByLabelText("Filter value") as HTMLInputElement;
      expect(input.type).toBe("number");
    });

    it("filters by number value", async () => {
      const user = userEvent.setup();
      const onFilterChange = vi.fn();
      const { getByTestId, getByLabelText } = renderWithProviders(
        <ColumnFilterPopover
          column={numberColumn}
          onFilterChange={onFilterChange}
          onClearFilter={vi.fn()}
        />,
      );

      await user.click(getByTestId("column-filter-age"));
      const input = getByLabelText("Filter value");
      await user.type(input, "25");
      await user.click(getByTestId("column-filter-apply-age"));

      expect(onFilterChange).toHaveBeenCalled();
      expect(onFilterChange.mock.calls[0][0]).toBe("age");
    });
  });

  describe("Select Filter", () => {
    it("renders select dropdown", async () => {
      const user = userEvent.setup();
      const { getByTestId } = renderWithProviders(
        <ColumnFilterPopover
          column={selectColumn}
          onFilterChange={vi.fn()}
          onClearFilter={vi.fn()}
        />,
      );

      await user.click(getByTestId("column-filter-status"));
      expect(getByTestId("column-filter-select-status")).toBeInTheDocument();
    });

    it("shows filter options", async () => {
      const user = userEvent.setup();
      const { getByTestId, getByText, getByRole } = renderWithProviders(
        <ColumnFilterPopover
          column={selectColumn}
          onFilterChange={vi.fn()}
          onClearFilter={vi.fn()}
        />,
      );

      await user.click(getByTestId("column-filter-status"));
      const select = getByRole("combobox");
      await user.click(select);

      expect(getByText("Active")).toBeInTheDocument();
      expect(getByText("Inactive")).toBeInTheDocument();
    });

    it("filters by selected option", async () => {
      const user = userEvent.setup();
      const onFilterChange = vi.fn();
      const { getByTestId, getByText, getByRole } = renderWithProviders(
        <ColumnFilterPopover
          column={selectColumn}
          onFilterChange={onFilterChange}
          onClearFilter={vi.fn()}
        />,
      );

      await user.click(getByTestId("column-filter-status"));
      const select = getByRole("combobox");
      await user.click(select);
      await user.click(getByText("Active"));
      await user.click(getByTestId("column-filter-apply-status"));

      expect(onFilterChange).toHaveBeenCalled();
      expect(onFilterChange.mock.calls[0][0]).toBe("status");
      expect(onFilterChange.mock.calls[0][1]).toBe("active");
    });
  });

  describe("Popover Behavior", () => {
    it("closes popover after apply", async () => {
      const user = userEvent.setup();
      const { getByTestId, queryByText, getByLabelText } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          onFilterChange={vi.fn()}
          onClearFilter={vi.fn()}
        />,
      );

      await user.click(getByTestId("column-filter-name"));
      expect(queryByText("Filter Name")).toBeInTheDocument();

      const input = getByLabelText("Filter value");
      await user.type(input, "test");
      await user.click(getByTestId("column-filter-apply-name"));

      expect(queryByText("Filter Name")).not.toBeInTheDocument();
    });

    it("closes popover after clear", async () => {
      const user = userEvent.setup();
      const { getByTestId, queryByText } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          filterValue="test"
          onFilterChange={vi.fn()}
          onClearFilter={vi.fn()}
        />,
      );

      await user.click(getByTestId("column-filter-name"));
      expect(queryByText("Filter Name")).toBeInTheDocument();

      await user.click(getByTestId("column-filter-clear-name"));

      expect(queryByText("Filter Name")).not.toBeInTheDocument();
    });

    it("closes popover when close button clicked", async () => {
      const user = userEvent.setup();
      const { getByTestId, queryByText, getByLabelText } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          onFilterChange={vi.fn()}
          onClearFilter={vi.fn()}
        />,
      );

      await user.click(getByTestId("column-filter-name"));
      expect(queryByText("Filter Name")).toBeInTheDocument();

      const closeButton = getByLabelText("close");
      await user.click(closeButton);

      expect(queryByText("Filter Name")).not.toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("does not call onFilterChange with empty value", async () => {
      const user = userEvent.setup();
      const onFilterChange = vi.fn();
      const onClearFilter = vi.fn();
      const { getByTestId } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          onFilterChange={onFilterChange}
          onClearFilter={onClearFilter}
        />,
      );

      await user.click(getByTestId("column-filter-name"));
      await user.click(getByTestId("column-filter-apply-name"));

      expect(onFilterChange).not.toHaveBeenCalled();
      expect(onClearFilter).toHaveBeenCalledWith("name");
    });

    it("handles undefined filter value", () => {
      const { getByTestId } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          filterValue={undefined}
          onFilterChange={vi.fn()}
          onClearFilter={vi.fn()}
        />,
      );
      expect(getByTestId("column-filter-name")).toBeInTheDocument();
    });

    it("handles null filter value", () => {
      const { getByTestId } = renderWithProviders(
        <ColumnFilterPopover
          column={textColumn}
          filterValue={null}
          onFilterChange={vi.fn()}
          onClearFilter={vi.fn()}
        />,
      );
      expect(getByTestId("column-filter-name")).toBeInTheDocument();
    });
  });
});
