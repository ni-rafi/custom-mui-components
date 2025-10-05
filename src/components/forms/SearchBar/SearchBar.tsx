/**
 * SearchBar component for data discovery and filtering.
 */

import ClearIcon from "@mui/icons-material/Clear";
import SearchIcon from "@mui/icons-material/Search";
import {
  Box,
  CircularProgress,
  ClickAwayListener,
  IconButton,
  InputAdornment,
  Popper,
  TextField,
} from "@mui/material";

import { useSearchBar } from "./hooks";
import { SearchBarSuggestions } from "./SearchBarSuggestions";
import type { SearchBarProps } from "./types";

/**
 * SearchBar component with suggestions and history.
 *
 * Provides a search input with autocomplete suggestions, search history,
 * and keyboard navigation support.
 *
 * @param props - Component props
 * @returns SearchBar element
 */
export function SearchBar({
  value,
  placeholder = "Search...",
  loading = false,
  showSuggestions = true,
  suggestions = [],
  showHistory = true,
  history = [],
  maxHistory = 5,
  autoFocus: _autoFocus = false,
  clearOnEscape = true,
  debounceMs = 300,
  size = "medium",
  fullWidth = false,
  disabled = false,
  onChange,
  onSearch,
  onClear,
  onSuggestionSelect,
  onHistorySelect,
  onHistoryDelete,
  className,
}: SearchBarProps) {
  const {
    searchValue,
    filteredSuggestions,
    filteredHistory,
    showSuggestionsPopover,
    inputRef,
    handleInputChange,
    handleClear,
    handleSuggestionSelect,
    handleHistorySelect,
    handleHistoryDelete,
    handleKeyDown,
    handleFocus,
    handleBlur,
  } = useSearchBar({
    value,
    suggestions,
    history,
    maxHistory,
    showSuggestions,
    showHistory,
    clearOnEscape,
    debounceMs,
    onChange,
    onSearch,
    onClear,
    onSuggestionSelect,
    onHistorySelect,
    onHistoryDelete,
  });

  return (
    <ClickAwayListener onClickAway={() => handleBlur()}>
      <Box className={className} sx={{ position: "relative" }}>
        <TextField
          inputRef={inputRef}
          value={searchValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          placeholder={placeholder}
          size={size}
          fullWidth={fullWidth}
          disabled={disabled}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                {loading ? (
                  <CircularProgress size={20} />
                ) : searchValue ? (
                  <IconButton
                    size="small"
                    onClick={handleClear}
                    aria-label="clear search"
                    edge="end"
                  >
                    <ClearIcon fontSize="small" />
                  </IconButton>
                ) : null}
              </InputAdornment>
            ),
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "background.paper",
              transition: "all 0.2s",
              "&:hover": {
                backgroundColor: "action.hover",
              },
              "&.Mui-focused": {
                backgroundColor: "background.paper",
              },
            },
          }}
        />

        {/* Suggestions Popover */}
        <Popper
          open={showSuggestionsPopover}
          anchorEl={inputRef.current}
          placement="bottom-start"
          style={{ zIndex: 1300, width: inputRef.current?.offsetWidth }}
        >
          <SearchBarSuggestions
            suggestions={filteredSuggestions}
            history={filteredHistory}
            onSuggestionSelect={handleSuggestionSelect}
            onHistorySelect={handleHistorySelect}
            onHistoryDelete={handleHistoryDelete}
          />
        </Popper>
      </Box>
    </ClickAwayListener>
  );
}
