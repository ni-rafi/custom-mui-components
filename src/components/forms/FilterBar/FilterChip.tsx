/**
 * FilterChip sub-component for displaying active filters.
 */

import { Chip } from "@mui/material";

import type { ActiveFilter } from "./types";

/**
 * Props for FilterChip component.
 */
export interface FilterChipProps {
  /** Filter to display */
  filter: ActiveFilter;
  /** Callback when filter is removed */
  onDelete: (filterId: string) => void;
}

/**
 * Chip component for displaying an active filter.
 *
 * @param props - Component props
 * @returns FilterChip element
 */
export function FilterChip({ filter, onDelete }: FilterChipProps) {
  return (
    <Chip
      label={filter.label ?? `${filter.field} ${filter.operator}`}
      onDelete={() => onDelete(filter.id)}
      size="small"
      sx={{
        borderRadius: 1,
        "& .MuiChip-deleteIcon": {
          fontSize: "1rem",
        },
      }}
    />
  );
}
