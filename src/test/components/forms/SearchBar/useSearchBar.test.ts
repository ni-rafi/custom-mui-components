/**
 * Tests for useSearchBar hook.
 */

import { act, renderHook } from "@testing-library/react";
import type React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useSearchBar } from "@/components/forms/SearchBar/hooks/useSearchBar";
import type {
  SearchHistoryItem,
  SearchSuggestion,
} from "@/components/forms/SearchBar/types";

describe("useSearchBar", () => {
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
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("initialization", () => {
    it("should initialize with default values", () => {
      const { result } = renderHook(() => useSearchBar({}));

      expect(result.current.searchValue).toBe("");
      expect(result.current.suggestionsOpen).toBe(false);
      expect(result.current.filteredSuggestions).toEqual([]);
      expect(result.current.filteredHistory).toEqual([]);
      expect(result.current.showSuggestionsPopover).toBe(false);
    });

    it("should initialize with provided value", () => {
      const { result } = renderHook(() => useSearchBar({ value: "test" }));

      expect(result.current.searchValue).toBe("test");
    });

    it("should sync with external value changes", () => {
      const { result, rerender } = renderHook(
        ({ value }) => useSearchBar({ value }),
        {
          initialProps: { value: "initial" },
        },
      );

      expect(result.current.searchValue).toBe("initial");

      rerender({ value: "updated" });

      expect(result.current.searchValue).toBe("updated");
    });
  });

  describe("input handling", () => {
    it("should update search value on input change", () => {
      const onChange = vi.fn();
      const { result } = renderHook(() => useSearchBar({ onChange }));

      act(() => {
        result.current.handleInputChange({
          target: { value: "test" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      expect(result.current.searchValue).toBe("test");
      expect(onChange).toHaveBeenCalledWith("test");
    });

    it("should open suggestions when typing", () => {
      const { result } = renderHook(() => useSearchBar({}));

      act(() => {
        result.current.handleInputChange({
          target: { value: "a" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      expect(result.current.suggestionsOpen).toBe(true);
    });

    it("should not open suggestions for empty input", () => {
      const { result } = renderHook(() => useSearchBar({}));

      act(() => {
        result.current.handleInputChange({
          target: { value: "" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      expect(result.current.suggestionsOpen).toBe(false);
    });
  });

  describe("search functionality", () => {
    it("should call onSearch with trimmed value", () => {
      const onSearch = vi.fn();
      const { result } = renderHook(() => useSearchBar({ onSearch }));

      act(() => {
        result.current.handleInputChange({
          target: { value: "  test  " },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      act(() => {
        result.current.handleSearch();
      });

      expect(onSearch).toHaveBeenCalledWith("test");
      expect(result.current.suggestionsOpen).toBe(false);
    });

    it("should not call onSearch for empty value", () => {
      const onSearch = vi.fn();
      const { result } = renderHook(() => useSearchBar({ onSearch }));

      act(() => {
        result.current.handleSearch();
      });

      expect(onSearch).not.toHaveBeenCalled();
    });

    it("should not call onSearch for whitespace-only value", () => {
      const onSearch = vi.fn();
      const { result } = renderHook(() => useSearchBar({ onSearch }));

      act(() => {
        result.current.handleInputChange({
          target: { value: "   " },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      act(() => {
        result.current.handleSearch();
      });

      expect(onSearch).not.toHaveBeenCalled();
    });
  });

  describe("clear functionality", () => {
    it("should clear search value", () => {
      const onChange = vi.fn();
      const onClear = vi.fn();
      const { result } = renderHook(() => useSearchBar({ onChange, onClear }));

      act(() => {
        result.current.handleInputChange({
          target: { value: "test" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      act(() => {
        result.current.handleClear();
      });

      expect(result.current.searchValue).toBe("");
      expect(onChange).toHaveBeenCalledWith("");
      expect(onClear).toHaveBeenCalled();
      expect(result.current.suggestionsOpen).toBe(false);
    });
  });

  describe("suggestions filtering", () => {
    it("should filter suggestions based on search value", () => {
      const { result } = renderHook(() =>
        useSearchBar({ suggestions: mockSuggestions }),
      );

      act(() => {
        result.current.handleInputChange({
          target: { value: "app" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      // Wait for debounce
      act(() => {
        vi.advanceTimersByTime(300);
      });

      expect(result.current.filteredSuggestions).toHaveLength(1);
      expect(result.current.filteredSuggestions[0].label).toBe("Apple");
    });

    it("should return empty array when no match", () => {
      const { result } = renderHook(() =>
        useSearchBar({ suggestions: mockSuggestions }),
      );

      act(() => {
        result.current.handleInputChange({
          target: { value: "xyz" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      act(() => {
        vi.advanceTimersByTime(300);
      });

      expect(result.current.filteredSuggestions).toHaveLength(0);
    });

    it("should be case-insensitive", () => {
      const { result } = renderHook(() =>
        useSearchBar({ suggestions: mockSuggestions }),
      );

      act(() => {
        result.current.handleInputChange({
          target: { value: "APPLE" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      act(() => {
        vi.advanceTimersByTime(300);
      });

      expect(result.current.filteredSuggestions).toHaveLength(1);
      expect(result.current.filteredSuggestions[0].label).toBe("Apple");
    });

    it("should not show suggestions when disabled", () => {
      const { result } = renderHook(() =>
        useSearchBar({ suggestions: mockSuggestions, showSuggestions: false }),
      );

      act(() => {
        result.current.handleInputChange({
          target: { value: "app" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      act(() => {
        vi.advanceTimersByTime(300);
      });

      expect(result.current.filteredSuggestions).toHaveLength(0);
    });
  });

  describe("history filtering", () => {
    it("should show history when search is empty", () => {
      const { result } = renderHook(() =>
        useSearchBar({ history: mockHistory }),
      );

      act(() => {
        result.current.handleFocus();
      });

      expect(result.current.filteredHistory).toEqual(mockHistory);
    });

    it("should hide history when typing", () => {
      const { result } = renderHook(() =>
        useSearchBar({ history: mockHistory }),
      );

      act(() => {
        result.current.handleInputChange({
          target: { value: "test" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      act(() => {
        vi.advanceTimersByTime(300);
      });

      expect(result.current.filteredHistory).toHaveLength(0);
    });

    it("should limit history items", () => {
      const longHistory = Array.from({ length: 10 }, (_, i) => ({
        id: `h${i}`,
        query: `Search ${i}`,
        timestamp: new Date(),
      }));

      const { result } = renderHook(() =>
        useSearchBar({ history: longHistory, maxHistory: 3 }),
      );

      expect(result.current.filteredHistory).toHaveLength(3);
    });

    it("should not show history when disabled", () => {
      const { result } = renderHook(() =>
        useSearchBar({ history: mockHistory, showHistory: false }),
      );

      expect(result.current.filteredHistory).toHaveLength(0);
    });
  });

  describe("suggestion selection", () => {
    it("should handle suggestion select", () => {
      const onSuggestionSelect = vi.fn();
      const onSearch = vi.fn();
      const { result } = renderHook(() =>
        useSearchBar({ onSuggestionSelect, onSearch }),
      );

      const suggestion = mockSuggestions[0];

      act(() => {
        result.current.handleSuggestionSelect(suggestion);
      });

      expect(result.current.searchValue).toBe(suggestion.label);
      expect(onSuggestionSelect).toHaveBeenCalledWith(suggestion);
      expect(onSearch).toHaveBeenCalledWith(suggestion.label);
      expect(result.current.suggestionsOpen).toBe(false);
    });
  });

  describe("history selection", () => {
    it("should handle history select", () => {
      const onHistorySelect = vi.fn();
      const onSearch = vi.fn();
      const { result } = renderHook(() =>
        useSearchBar({ onHistorySelect, onSearch }),
      );

      const historyItem = mockHistory[0];

      act(() => {
        result.current.handleHistorySelect(historyItem);
      });

      expect(result.current.searchValue).toBe(historyItem.query);
      expect(onHistorySelect).toHaveBeenCalledWith(historyItem);
      expect(onSearch).toHaveBeenCalledWith(historyItem.query);
      expect(result.current.suggestionsOpen).toBe(false);
    });

    it("should handle history delete", () => {
      const onHistoryDelete = vi.fn();
      const { result } = renderHook(() => useSearchBar({ onHistoryDelete }));

      act(() => {
        result.current.handleHistoryDelete("h1");
      });

      expect(onHistoryDelete).toHaveBeenCalledWith("h1");
    });
  });

  describe("keyboard navigation", () => {
    it("should submit search on Enter key", () => {
      const onSearch = vi.fn();
      const { result } = renderHook(() => useSearchBar({ onSearch }));

      act(() => {
        result.current.handleInputChange({
          target: { value: "test" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      act(() => {
        result.current.handleKeyDown({
          key: "Enter",
          preventDefault: vi.fn(),
        } as unknown as React.KeyboardEvent);
      });

      expect(onSearch).toHaveBeenCalledWith("test");
    });

    it("should clear on Escape when clearOnEscape is true", () => {
      const onClear = vi.fn();
      const { result } = renderHook(() =>
        useSearchBar({ onClear, clearOnEscape: true }),
      );

      act(() => {
        result.current.handleInputChange({
          target: { value: "test" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      act(() => {
        result.current.handleKeyDown({
          key: "Escape",
          preventDefault: vi.fn(),
        } as unknown as React.KeyboardEvent);
      });

      expect(result.current.searchValue).toBe("");
      expect(onClear).toHaveBeenCalled();
    });

    it("should close suggestions on Escape when search is empty", () => {
      const { result } = renderHook(() =>
        useSearchBar({ clearOnEscape: true }),
      );

      act(() => {
        result.current.handleFocus();
      });

      expect(result.current.suggestionsOpen).toBe(true);

      act(() => {
        result.current.handleKeyDown({
          key: "Escape",
          preventDefault: vi.fn(),
        } as unknown as React.KeyboardEvent);
      });

      expect(result.current.suggestionsOpen).toBe(false);
    });
  });

  describe("focus and blur", () => {
    it("should open suggestions on focus", () => {
      const { result } = renderHook(() => useSearchBar({}));

      act(() => {
        result.current.handleFocus();
      });

      expect(result.current.suggestionsOpen).toBe(true);
    });

    it("should close suggestions on blur with delay", () => {
      const { result } = renderHook(() => useSearchBar({}));

      act(() => {
        result.current.handleFocus();
      });

      expect(result.current.suggestionsOpen).toBe(true);

      act(() => {
        result.current.handleBlur();
      });

      // Should still be open immediately
      expect(result.current.suggestionsOpen).toBe(true);

      // Wait for delay
      act(() => {
        vi.advanceTimersByTime(200);
      });

      expect(result.current.suggestionsOpen).toBe(false);
    });
  });

  describe("debouncing", () => {
    it("should debounce search value", () => {
      const { result } = renderHook(() =>
        useSearchBar({ suggestions: mockSuggestions, debounceMs: 500 }),
      );

      act(() => {
        result.current.handleInputChange({
          target: { value: "a" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      // Immediately after, filtered suggestions should be empty
      expect(result.current.filteredSuggestions).toHaveLength(0);

      // Advance timers
      act(() => {
        vi.advanceTimersByTime(500);
      });

      expect(result.current.filteredSuggestions.length).toBeGreaterThan(0);
    });

    it("should reset debounce timer on new input", () => {
      const { result } = renderHook(() =>
        useSearchBar({ suggestions: mockSuggestions, debounceMs: 500 }),
      );

      act(() => {
        result.current.handleInputChange({
          target: { value: "a" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      act(() => {
        vi.advanceTimersByTime(300);
      });

      act(() => {
        result.current.handleInputChange({
          target: { value: "ap" },
        } as React.ChangeEvent<HTMLInputElement>);
      });

      // Should still be empty after original 500ms
      act(() => {
        vi.advanceTimersByTime(200);
      });

      expect(result.current.filteredSuggestions).toHaveLength(0);

      // Wait for full debounce
      act(() => {
        vi.advanceTimersByTime(300);
      });

      expect(result.current.filteredSuggestions.length).toBeGreaterThan(0);
    });
  });
});
