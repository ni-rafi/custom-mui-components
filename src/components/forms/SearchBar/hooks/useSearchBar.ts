/**
 * Hook for managing SearchBar state and interactions.
 */

import type React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type {
  SearchBarProps,
  SearchHistoryItem,
  SearchSuggestion,
  UseSearchBarReturn,
} from "../types";

/**
 * Custom hook for SearchBar component logic.
 *
 * @param props - SearchBar props
 * @returns SearchBar state and handlers
 */
export function useSearchBar({
  value,
  suggestions = [],
  history = [],
  maxHistory = 5,
  showSuggestions = true,
  showHistory = true,
  clearOnEscape = true,
  debounceMs = 300,
  onChange,
  onSearch,
  onClear,
  onSuggestionSelect,
  onHistorySelect,
  onHistoryDelete,
}: SearchBarProps): UseSearchBarReturn {
  const [searchValue, setSearchValue] = useState(value ?? "");
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [debouncedValue, setDebouncedValue] = useState(searchValue);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const debounceTimerRef = useRef<
    ReturnType<typeof window.setTimeout> | undefined
  >(undefined);

  // Sync with external value
  useEffect(() => {
    if (value !== undefined && value !== searchValue) {
      setSearchValue(value);
    }
  }, [value, searchValue]);

  // Debounce search value
  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      setDebouncedValue(searchValue);
    }, debounceMs);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [searchValue, debounceMs]);

  // Filter suggestions based on search value
  const filteredSuggestions = useMemo(() => {
    if (!showSuggestions || !debouncedValue.trim()) {
      return [];
    }

    const query = debouncedValue.toLowerCase();
    return suggestions.filter((suggestion) =>
      suggestion.label.toLowerCase().includes(query),
    );
  }, [suggestions, debouncedValue, showSuggestions]);

  // Filter and limit history
  const filteredHistory = useMemo(() => {
    if (!showHistory || debouncedValue.trim()) {
      return [];
    }

    return history.slice(0, maxHistory);
  }, [history, maxHistory, showHistory, debouncedValue]);

  // Determine if suggestions popover should be shown
  const showSuggestionsPopover = useMemo(() => {
    return (
      suggestionsOpen &&
      (filteredSuggestions.length > 0 || filteredHistory.length > 0)
    );
  }, [suggestionsOpen, filteredSuggestions, filteredHistory]);

  // Handle input change
  const handleInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = event.target.value;
      setSearchValue(newValue);
      onChange?.(newValue);

      // Open suggestions when typing
      if (newValue.trim() && !suggestionsOpen) {
        setSuggestionsOpen(true);
      }
    },
    [onChange, suggestionsOpen],
  );

  // Handle search submit
  const handleSearch = useCallback(() => {
    const trimmedValue = searchValue.trim();
    if (trimmedValue) {
      onSearch?.(trimmedValue);
      setSuggestionsOpen(false);
      inputRef.current?.blur();
    }
  }, [searchValue, onSearch]);

  // Handle clear
  const handleClear = useCallback(() => {
    setSearchValue("");
    setDebouncedValue("");
    onChange?.("");
    onClear?.();
    setSuggestionsOpen(false);
    inputRef.current?.focus();
  }, [onChange, onClear]);

  // Handle suggestion select
  const handleSuggestionSelect = useCallback(
    (suggestion: SearchSuggestion) => {
      setSearchValue(suggestion.label);
      onSuggestionSelect?.(suggestion);
      onSearch?.(suggestion.label);
      setSuggestionsOpen(false);
      inputRef.current?.blur();
    },
    [onSuggestionSelect, onSearch],
  );

  // Handle history select
  const handleHistorySelect = useCallback(
    (item: SearchHistoryItem) => {
      setSearchValue(item.query);
      onHistorySelect?.(item);
      onSearch?.(item.query);
      setSuggestionsOpen(false);
      inputRef.current?.blur();
    },
    [onHistorySelect, onSearch],
  );

  // Handle history delete
  const handleHistoryDelete = useCallback(
    (itemId: string) => {
      onHistoryDelete?.(itemId);
    },
    [onHistoryDelete],
  );

  // Handle key down
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "Enter") {
        event.preventDefault();
        handleSearch();
      } else if (event.key === "Escape") {
        if (clearOnEscape && searchValue) {
          handleClear();
        } else {
          setSuggestionsOpen(false);
          inputRef.current?.blur();
        }
      }
    },
    [handleSearch, handleClear, clearOnEscape, searchValue],
  );

  // Handle input focus
  const handleFocus = useCallback(() => {
    setSuggestionsOpen(true);
  }, []);

  // Handle input blur
  const handleBlur = useCallback(() => {
    // Delay to allow click on suggestions
    setTimeout(() => {
      setSuggestionsOpen(false);
    }, 200);
  }, []);

  return {
    searchValue,
    suggestionsOpen,
    filteredSuggestions,
    filteredHistory,
    showSuggestionsPopover,
    inputRef,
    handleInputChange,
    handleSearch,
    handleClear,
    handleSuggestionSelect,
    handleHistorySelect,
    handleHistoryDelete,
    handleKeyDown,
    handleFocus,
    handleBlur,
  };
}
