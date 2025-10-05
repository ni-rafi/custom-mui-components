/**
 * Tests for SearchBar component.
 */

import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { SearchBar } from "@/components/forms/SearchBar";
import type {
  SearchHistoryItem,
  SearchSuggestion,
} from "@/components/forms/SearchBar/types";
import { renderWithProviders } from "@/test/test-utils/renderWithProviders";

describe("SearchBar", () => {
  const mockSuggestions: SearchSuggestion[] = [
    { id: "1", label: "Apple", category: "Fruit" },
    { id: "2", label: "Banana", category: "Fruit" },
    { id: "3", label: "Carrot", category: "Vegetable" },
  ];

  const mockHistory: SearchHistoryItem[] = [
    { id: "h1", query: "Previous search", timestamp: new Date() },
    { id: "h2", query: "Another search", timestamp: new Date() },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("rendering", () => {
    it("should render with default props", () => {
      renderWithProviders(<SearchBar />);

      expect(screen.getByPlaceholderText("Search...")).toBeInTheDocument();
    });

    it("should render with custom placeholder", () => {
      renderWithProviders(<SearchBar placeholder="Find items..." />);

      expect(screen.getByPlaceholderText("Find items...")).toBeInTheDocument();
    });

    it("should render with initial value", () => {
      renderWithProviders(<SearchBar value="test" />);

      expect(screen.getByDisplayValue("test")).toBeInTheDocument();
    });

    it("should render with search icon", () => {
      renderWithProviders(<SearchBar />);

      const input = screen.getByPlaceholderText("Search...");
      const container = input.closest(".MuiInputBase-root");
      expect(container).toBeInTheDocument();
    });

    it("should render loading spinner when loading", () => {
      renderWithProviders(<SearchBar loading />);

      expect(screen.getByRole("progressbar")).toBeInTheDocument();
    });

    it("should render clear button when value exists", () => {
      renderWithProviders(<SearchBar value="test" />);

      expect(screen.getByLabelText("clear search")).toBeInTheDocument();
    });

    it("should not render clear button when value is empty", () => {
      renderWithProviders(<SearchBar />);

      expect(screen.queryByLabelText("clear search")).not.toBeInTheDocument();
    });
  });

  describe("user interactions", () => {
    it("should update value on input", async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();

      renderWithProviders(<SearchBar onChange={onChange} />);

      const input = screen.getByPlaceholderText("Search...");
      await user.type(input, "test");

      expect(onChange).toHaveBeenCalledWith("t");
      expect(onChange).toHaveBeenCalledWith("te");
      expect(onChange).toHaveBeenCalledWith("tes");
      expect(onChange).toHaveBeenCalledWith("test");
    });

    it("should call onSearch on Enter key", async () => {
      const user = userEvent.setup();
      const onSearch = vi.fn();

      renderWithProviders(<SearchBar onSearch={onSearch} />);

      const input = screen.getByPlaceholderText("Search...");
      await user.type(input, "test{Enter}");

      expect(onSearch).toHaveBeenCalledWith("test");
    });

    it("should clear value on clear button click", async () => {
      const user = userEvent.setup();
      const onClear = vi.fn();

      renderWithProviders(<SearchBar value="test" onClear={onClear} />);

      const clearButton = screen.getByLabelText("clear search");
      await user.click(clearButton);

      expect(onClear).toHaveBeenCalled();
    });

    it("should clear on Escape key when clearOnEscape is true", async () => {
      const user = userEvent.setup();
      const onClear = vi.fn();

      renderWithProviders(
        <SearchBar value="test" clearOnEscape onClear={onClear} />,
      );

      const input = screen.getByPlaceholderText("Search...");
      await user.click(input);
      await user.keyboard("{Escape}");

      expect(onClear).toHaveBeenCalled();
    });

    // Note: autoFocus removed for accessibility reasons
  });

  describe("suggestions", () => {
    it("should show suggestions on focus", async () => {
      const user = userEvent.setup();

      renderWithProviders(
        <SearchBar suggestions={mockSuggestions} showSuggestions />,
      );

      const input = screen.getByPlaceholderText("Search...");
      await user.click(input);
      await user.type(input, "app");

      await waitFor(() => {
        expect(screen.getByText("Apple")).toBeInTheDocument();
      });
    });

    it("should filter suggestions based on input", async () => {
      const user = userEvent.setup();

      renderWithProviders(
        <SearchBar suggestions={mockSuggestions} showSuggestions />,
      );

      const input = screen.getByPlaceholderText("Search...");
      await user.type(input, "ban");

      await waitFor(() => {
        expect(screen.getByText("Banana")).toBeInTheDocument();
        expect(screen.queryByText("Apple")).not.toBeInTheDocument();
      });
    });

    it("should call onSuggestionSelect when suggestion is clicked", async () => {
      const user = userEvent.setup();
      const onSuggestionSelect = vi.fn();

      renderWithProviders(
        <SearchBar
          suggestions={mockSuggestions}
          showSuggestions
          onSuggestionSelect={onSuggestionSelect}
        />,
      );

      const input = screen.getByPlaceholderText("Search...");
      await user.type(input, "app");

      await waitFor(() => {
        expect(screen.getByText("Apple")).toBeInTheDocument();
      });

      await user.click(screen.getByText("Apple"));

      expect(onSuggestionSelect).toHaveBeenCalledWith(mockSuggestions[0]);
    });

    it("should not show suggestions when showSuggestions is false", async () => {
      const user = userEvent.setup();

      renderWithProviders(
        <SearchBar suggestions={mockSuggestions} showSuggestions={false} />,
      );

      const input = screen.getByPlaceholderText("Search...");
      await user.type(input, "app");

      await waitFor(() => {
        expect(screen.queryByText("Apple")).not.toBeInTheDocument();
      });
    });
  });

  describe("search history", () => {
    it("should show history on focus when input is empty", async () => {
      const user = userEvent.setup();

      renderWithProviders(<SearchBar history={mockHistory} showHistory />);

      const input = screen.getByPlaceholderText("Search...");
      await user.click(input);

      await waitFor(() => {
        expect(screen.getByText("Recent Searches")).toBeInTheDocument();
        expect(screen.getByText("Previous search")).toBeInTheDocument();
      });
    });

    it("should hide history when typing", async () => {
      const user = userEvent.setup();

      renderWithProviders(<SearchBar history={mockHistory} showHistory />);

      const input = screen.getByPlaceholderText("Search...");
      await user.click(input);

      await waitFor(() => {
        expect(screen.getByText("Previous search")).toBeInTheDocument();
      });

      await user.type(input, "test");

      await waitFor(() => {
        expect(screen.queryByText("Previous search")).not.toBeInTheDocument();
      });
    });

    it("should call onHistorySelect when history item is clicked", async () => {
      const user = userEvent.setup();
      const onHistorySelect = vi.fn();

      renderWithProviders(
        <SearchBar
          history={mockHistory}
          showHistory
          onHistorySelect={onHistorySelect}
        />,
      );

      const input = screen.getByPlaceholderText("Search...");
      await user.click(input);

      await waitFor(() => {
        expect(screen.getByText("Previous search")).toBeInTheDocument();
      });

      await user.click(screen.getByText("Previous search"));

      expect(onHistorySelect).toHaveBeenCalledWith(mockHistory[0]);
    });

    it("should call onHistoryDelete when delete button is clicked", async () => {
      const user = userEvent.setup();
      const onHistoryDelete = vi.fn();

      renderWithProviders(
        <SearchBar
          history={mockHistory}
          showHistory
          onHistoryDelete={onHistoryDelete}
        />,
      );

      const input = screen.getByPlaceholderText("Search...");
      await user.click(input);

      await waitFor(() => {
        expect(screen.getByText("Previous search")).toBeInTheDocument();
      });

      const deleteButtons = screen.getAllByLabelText("delete history item");
      await user.click(deleteButtons[0]);

      expect(onHistoryDelete).toHaveBeenCalledWith("h1");
    });

    it("should limit history items based on maxHistory", async () => {
      const user = userEvent.setup();
      const longHistory = Array.from({ length: 10 }, (_, i) => ({
        id: `h${i}`,
        query: `Search ${i}`,
        timestamp: new Date(),
      }));

      renderWithProviders(
        <SearchBar history={longHistory} showHistory maxHistory={3} />,
      );

      const input = screen.getByPlaceholderText("Search...");
      await user.click(input);

      await waitFor(() => {
        expect(screen.getByText("Search 0")).toBeInTheDocument();
        expect(screen.getByText("Search 1")).toBeInTheDocument();
        expect(screen.getByText("Search 2")).toBeInTheDocument();
        expect(screen.queryByText("Search 3")).not.toBeInTheDocument();
      });
    });
  });

  describe("size variants", () => {
    it("should render small size", () => {
      renderWithProviders(<SearchBar size="small" />);

      const input = screen.getByPlaceholderText("Search...");
      expect(input).toBeInTheDocument();
    });

    it("should render medium size", () => {
      renderWithProviders(<SearchBar size="medium" />);

      const input = screen.getByPlaceholderText("Search...");
      expect(input).toBeInTheDocument();
    });
  });

  describe("width variants", () => {
    it("should render full width", () => {
      renderWithProviders(<SearchBar fullWidth />);

      const input = screen.getByPlaceholderText("Search...");
      expect(input).toBeInTheDocument();
    });

    it("should render default width", () => {
      renderWithProviders(<SearchBar />);

      const input = screen.getByPlaceholderText("Search...");
      expect(input).toBeInTheDocument();
    });
  });

  describe("disabled state", () => {
    it("should be disabled when disabled prop is true", () => {
      renderWithProviders(<SearchBar disabled />);

      const input = screen.getByPlaceholderText("Search...");
      expect(input).toBeDisabled();
    });

    it("should not accept input when disabled", async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();

      renderWithProviders(<SearchBar disabled onChange={onChange} />);

      const input = screen.getByPlaceholderText("Search...");
      await user.type(input, "test");

      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("accessibility", () => {
    it("should have proper ARIA labels", () => {
      renderWithProviders(<SearchBar value="test" />);

      expect(screen.getByLabelText("clear search")).toBeInTheDocument();
    });

    it("should support keyboard navigation", async () => {
      const user = userEvent.setup();
      const onSearch = vi.fn();

      renderWithProviders(<SearchBar onSearch={onSearch} />);

      const input = screen.getByPlaceholderText("Search...");
      await user.type(input, "test");
      await user.keyboard("{Enter}");

      expect(onSearch).toHaveBeenCalledWith("test");
    });
  });

  describe("edge cases", () => {
    it("should handle empty suggestions array", async () => {
      const user = userEvent.setup();

      renderWithProviders(<SearchBar suggestions={[]} showSuggestions />);

      const input = screen.getByPlaceholderText("Search...");
      await user.type(input, "test");

      await waitFor(() => {
        expect(
          screen.queryByText("No suggestions available"),
        ).not.toBeInTheDocument();
      });
    });

    it("should handle empty history array", async () => {
      const user = userEvent.setup();

      renderWithProviders(<SearchBar history={[]} showHistory />);

      const input = screen.getByPlaceholderText("Search...");
      await user.click(input);

      await waitFor(() => {
        expect(screen.queryByText("Recent Searches")).not.toBeInTheDocument();
      });
    });

    it("should handle whitespace-only input", async () => {
      const user = userEvent.setup();
      const onSearch = vi.fn();

      renderWithProviders(<SearchBar onSearch={onSearch} />);

      const input = screen.getByPlaceholderText("Search...");
      await user.type(input, "   {Enter}");

      expect(onSearch).not.toHaveBeenCalled();
    });

    it("should trim search value before submitting", async () => {
      const user = userEvent.setup();
      const onSearch = vi.fn();

      renderWithProviders(<SearchBar onSearch={onSearch} />);

      const input = screen.getByPlaceholderText("Search...");
      await user.type(input, "  test  {Enter}");

      expect(onSearch).toHaveBeenCalledWith("test");
    });

    it("should apply custom className", () => {
      const { container } = renderWithProviders(
        <SearchBar className="custom-search" />,
      );

      expect(container.querySelector(".custom-search")).toBeInTheDocument();
    });
  });

  describe("controlled vs uncontrolled", () => {
    it("should work as controlled component", () => {
      const onChange = vi.fn();

      const { rerender } = renderWithProviders(
        <SearchBar value="initial" onChange={onChange} />,
      );

      expect(screen.getByDisplayValue("initial")).toBeInTheDocument();

      rerender(<SearchBar value="updated" onChange={onChange} />);

      expect(screen.getByDisplayValue("updated")).toBeInTheDocument();
    });

    it("should work as uncontrolled component", async () => {
      const user = userEvent.setup();

      renderWithProviders(<SearchBar />);

      const input = screen.getByPlaceholderText("Search...");
      await user.type(input, "test");

      expect(screen.getByDisplayValue("test")).toBeInTheDocument();
    });
  });
});
