/**
 * SearchBar suggestions popover sub-component.
 */

import CloseIcon from "@mui/icons-material/Close";
import HistoryIcon from "@mui/icons-material/History";
import SearchIcon from "@mui/icons-material/Search";
import {
  Box,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";

import type { SearchHistoryItem, SearchSuggestion } from "./types";

/**
 * Props for SearchBarSuggestions component.
 */
export interface SearchBarSuggestionsProps {
  /** Suggestions to display */
  suggestions: SearchSuggestion[];
  /** History items to display */
  history: SearchHistoryItem[];
  /** Callback when suggestion is selected */
  onSuggestionSelect: (suggestion: SearchSuggestion) => void;
  /** Callback when history item is selected */
  onHistorySelect: (item: SearchHistoryItem) => void;
  /** Callback when history item is deleted */
  onHistoryDelete: (itemId: string) => void;
}

/**
 * Suggestions popover for SearchBar.
 *
 * @param props - Component props
 * @returns Suggestions element
 */
export function SearchBarSuggestions({
  suggestions,
  history,
  onSuggestionSelect,
  onHistorySelect,
  onHistoryDelete,
}: SearchBarSuggestionsProps) {
  return (
    <Paper
      elevation={8}
      sx={{
        maxHeight: 400,
        overflow: "auto",
        mt: 0.5,
      }}
    >
      <List disablePadding>
        {/* Search History */}
        {history.length > 0 && (
          <>
            <ListItem>
              <Typography variant="caption" color="text.secondary">
                Recent Searches
              </Typography>
            </ListItem>
            {history.map((item) => (
              <ListItem
                key={item.id}
                disablePadding
                secondaryAction={
                  <IconButton
                    edge="end"
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      onHistoryDelete(item.id);
                    }}
                    aria-label="delete history item"
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                }
              >
                <ListItemButton onClick={() => onHistorySelect(item)}>
                  <ListItemIcon>
                    <HistoryIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText
                    primary={item.query}
                    secondary={new Date(item.timestamp).toLocaleDateString()}
                  />
                </ListItemButton>
              </ListItem>
            ))}
            {suggestions.length > 0 && <Divider />}
          </>
        )}

        {/* Suggestions */}
        {suggestions.length > 0 && (
          <>
            {history.length > 0 && (
              <ListItem>
                <Typography variant="caption" color="text.secondary">
                  Suggestions
                </Typography>
              </ListItem>
            )}
            {suggestions.map((suggestion) => {
              const Icon = suggestion.icon ?? SearchIcon;
              return (
                <ListItem key={suggestion.id} disablePadding>
                  <ListItemButton
                    onClick={() => onSuggestionSelect(suggestion)}
                  >
                    <ListItemIcon>
                      <Icon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText
                      primary={suggestion.label}
                      secondary={suggestion.category}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </>
        )}

        {/* Empty state */}
        {suggestions.length === 0 && history.length === 0 && (
          <Box sx={{ p: 2, textAlign: "center" }}>
            <Typography variant="body2" color="text.secondary">
              No suggestions available
            </Typography>
          </Box>
        )}
      </List>
    </Paper>
  );
}
