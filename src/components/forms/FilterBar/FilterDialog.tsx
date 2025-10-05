/**
 * FilterDialog sub-component for adding new filters.
 */

import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";

import type { FilterField, FilterOperator, FilterValue } from "./types";

/**
 * Props for FilterDialog component.
 */
export interface FilterDialogProps {
  /** Whether dialog is open */
  open: boolean;
  /** Available filter fields */
  fields: FilterField[];
  /** Selected field */
  selectedField: FilterField | null;
  /** Selected operator */
  selectedOperator: FilterOperator | null;
  /** Filter value */
  filterValue: FilterValue;
  /** Callback when field changes */
  onFieldChange: (field: FilterField | null) => void;
  /** Callback when operator changes */
  onOperatorChange: (operator: FilterOperator | null) => void;
  /** Callback when value changes */
  onValueChange: (value: FilterValue) => void;
  /** Callback when filter is added */
  onAdd: () => void;
  /** Callback when dialog is closed */
  onClose: () => void;
}

/**
 * Dialog for adding new filters.
 *
 * @param props - Component props
 * @returns FilterDialog element
 */
export function FilterDialog({
  open,
  fields,
  selectedField,
  selectedOperator,
  filterValue,
  onFieldChange,
  onOperatorChange,
  onValueChange,
  onAdd,
  onClose,
}: FilterDialogProps) {
  const availableOperators = selectedField?.operators ?? [
    "equals",
    "notEquals",
    "contains",
  ];

  const canAdd = selectedField && selectedOperator && filterValue !== null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Add Filter</DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
          {/* Field Selection */}
          <FormControl fullWidth>
            <InputLabel>Field</InputLabel>
            <Select
              value={selectedField?.id ?? ""}
              onChange={(e) => {
                const field = fields.find((f) => f.id === e.target.value);
                onFieldChange(field ?? null);
                onOperatorChange(field?.defaultOperator ?? null);
              }}
              label="Field"
            >
              {fields.map((field) => (
                <MenuItem key={field.id} value={field.id}>
                  {field.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Operator Selection */}
          {selectedField && (
            <FormControl fullWidth>
              <InputLabel>Operator</InputLabel>
              <Select
                value={selectedOperator ?? ""}
                onChange={(e) =>
                  onOperatorChange(e.target.value as FilterOperator)
                }
                label="Operator"
              >
                {availableOperators.map((op) => (
                  <MenuItem key={op} value={op}>
                    {op.replace(/([A-Z])/g, " $1").trim()}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}

          {/* Value Input */}
          {selectedField && selectedOperator && (
            <>
              {selectedField.type === "text" && (
                <TextField
                  fullWidth
                  label="Value"
                  value={filterValue ?? ""}
                  onChange={(e) => onValueChange(e.target.value)}
                  placeholder={selectedField.placeholder}
                />
              )}

              {selectedField.type === "number" && (
                <TextField
                  fullWidth
                  type="number"
                  label="Value"
                  value={filterValue ?? ""}
                  onChange={(e) => onValueChange(Number(e.target.value))}
                  placeholder={selectedField.placeholder}
                />
              )}

              {selectedField.type === "select" && (
                <FormControl fullWidth>
                  <InputLabel>Value</InputLabel>
                  <Select
                    value={filterValue ?? ""}
                    onChange={(e) => onValueChange(e.target.value)}
                    label="Value"
                  >
                    {selectedField.options?.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}

              {selectedField.type === "boolean" && (
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={Boolean(filterValue)}
                      onChange={(e) => onValueChange(e.target.checked)}
                    />
                  }
                  label={selectedField.label}
                />
              )}

              {selectedField.type === "date" && (
                <TextField
                  fullWidth
                  type="date"
                  label="Value"
                  value={filterValue ?? ""}
                  onChange={(e) => onValueChange(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              )}
            </>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onAdd} variant="contained" disabled={!canAdd}>
          Add Filter
        </Button>
      </DialogActions>
    </Dialog>
  );
}
