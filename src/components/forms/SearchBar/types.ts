/**
 * Type definitions for SearchBar component.
 */

import type { SvgIconComponent } from "@mui/icons-material";
import type React from "react";

/**
 * Search suggestion item.
 */
export interface SearchSuggestion {
  /** Unique identifier */
  id: string;
  /** Display label */
  label: string;
  /** Optional category */
  category?: string;
  /** Optional icon */
  icon?: SvgIconComponent;
  /** Optional metadata */
  metadata?: Record<string, unknown>;
}

/**
 * Search history item.
 */
export interface SearchHistoryItem {
  /** Unique identifier */
  id: string;
  /** Search query */
  query: string;
  /** Timestamp of search */
  timestamp: Date;
}

/**
 * Props for the SearchBar component.
 */
export interface SearchBarProps {
  /** Current search value */
  value?: string;
  /** Placeholder text */
  placeholder?: string;
  /** Whether the search is loading */
  loading?: boolean;
  /** Whether to show suggestions */
  showSuggestions?: boolean;
  /** Suggestions to display */
  suggestions?: SearchSuggestion[];
  /** Whether to show search history */
  showHistory?: boolean;
  /** Search history items */
  history?: SearchHistoryItem[];
  /** Maximum number of history items to show */
  maxHistory?: number;
  /** Whether to auto-focus on mount */
  autoFocus?: boolean;
  /** Whether to clear on escape */
  clearOnEscape?: boolean;
  /** Debounce delay in milliseconds */
  debounceMs?: number;
  /** Size variant */
  size?: "small" | "medium";
  /** Full width */
  fullWidth?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Callback when value changes */
  onChange?: (value: string) => void;
  /** Callback when search is submitted */
  onSearch?: (value: string) => void;
  /** Callback when cleared */
  onClear?: () => void;
  /** Callback when suggestion is selected */
  onSuggestionSelect?: (suggestion: SearchSuggestion) => void;
  /** Callback when history item is selected */
  onHistorySelect?: (item: SearchHistoryItem) => void;
  /** Callback when history item is deleted */
  onHistoryDelete?: (itemId: string) => void;
  /** Additional CSS class name */
  className?: string;
}

/**
 * Return type for useSearchBar hook.
 */
export interface UseSearchBarReturn {
  /** Current search value */
  searchValue: string;
  /** Whether suggestions popover is open */
  suggestionsOpen: boolean;
  /** Filtered suggestions */
  filteredSuggestions: SearchSuggestion[];
  /** Filtered history */
  filteredHistory: SearchHistoryItem[];
  /** Whether to show suggestions */
  showSuggestionsPopover: boolean;
  /** Input ref */
  inputRef: React.RefObject<HTMLInputElement | null>;
  /** Handle input change */
  handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Handle search submit */
  handleSearch: () => void;
  /** Handle clear */
  handleClear: () => void;
  /** Handle suggestion select */
  handleSuggestionSelect: (suggestion: SearchSuggestion) => void;
  /** Handle history select */
  handleHistorySelect: (item: SearchHistoryItem) => void;
  /** Handle history delete */
  handleHistoryDelete: (itemId: string) => void;
  /** Handle key down */
  handleKeyDown: (event: React.KeyboardEvent) => void;
  /** Handle input focus */
  handleFocus: () => void;
  /** Handle input blur */
  handleBlur: () => void;
}
