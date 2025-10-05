/**
 * Card component for displaying individual component examples in the gallery.
 */

import {
  Box,
  Card,
  CardContent,
  Checkbox,
  Divider,
  FormControlLabel,
  MenuItem,
  Paper,
  Select,
  Slider,
  TextField,
  Typography,
} from "@mui/material";
import type { JSX } from "react";
import { useMemo, useState } from "react";

import type { ComponentExample, PropControl } from "../types";

interface ComponentCardProps {
  example: ComponentExample;
}

/**
 * Displays a single component example with its name, description, rendered output, and interactive controls.
 *
 * @param props - Component properties.
 * @returns Component card element.
 */
export function ComponentCard({ example }: ComponentCardProps): JSX.Element {
  // Initialize prop values from controls
  const initialProps: Record<string, unknown> = {};
  example.controls?.forEach((control) => {
    initialProps[control.name] = control.defaultValue;
  });

  const [propValues, setPropValues] =
    useState<Record<string, unknown>>(initialProps);

  const handlePropChange = (name: string, value: unknown) => {
    setPropValues((prev) => ({ ...prev, [name]: value }));
  };

  const renderControl = (control: PropControl) => {
    const value = propValues[control.name];

    switch (control.type) {
      case "text":
        return (
          <TextField
            fullWidth
            size="small"
            label={control.label}
            value={(value as string) || ""}
            onChange={(e) => handlePropChange(control.name, e.target.value)}
          />
        );

      case "number":
        return (
          <TextField
            fullWidth
            size="small"
            type="number"
            label={control.label}
            value={(value as number) || 0}
            onChange={(e) =>
              handlePropChange(control.name, Number(e.target.value))
            }
            inputProps={{
              min: control.min,
              max: control.max,
              step: control.step,
            }}
          />
        );

      case "boolean":
        return (
          <FormControlLabel
            control={
              <Checkbox
                checked={(value as boolean) || false}
                onChange={(e) =>
                  handlePropChange(control.name, e.target.checked)
                }
              />
            }
            label={control.label}
          />
        );

      case "select":
        return (
          <Box>
            <Typography variant="caption" color="text.secondary" gutterBottom>
              {control.label}
            </Typography>
            <Select
              fullWidth
              size="small"
              value={value ?? control.defaultValue}
              onChange={(e) => handlePropChange(control.name, e.target.value)}
            >
              {control.options?.map((option) => (
                <MenuItem
                  key={String(option.value)}
                  value={option.value as string | number}
                >
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </Box>
        );

      case "color":
        return (
          <Box>
            <Typography variant="caption" color="text.secondary" gutterBottom>
              {control.label}
            </Typography>
            <TextField
              fullWidth
              size="small"
              type="color"
              value={(value as string) || "#000000"}
              onChange={(e) => handlePropChange(control.name, e.target.value)}
            />
          </Box>
        );

      case "slider":
        return (
          <Box>
            <Typography variant="caption" color="text.secondary" gutterBottom>
              {control.label}: {String(value)}
            </Typography>
            <Slider
              value={(value as number) || 0}
              onChange={(_, newValue) =>
                handlePropChange(control.name, newValue)
              }
              min={control.min}
              max={control.max}
              step={control.step}
              valueLabelDisplay="auto"
            />
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Card
      elevation={2}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.3s ease",
        "&:hover": {
          elevation: 6,
          transform: "translateY(-4px)",
        },
      }}
    >
      <CardContent
        sx={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: 2 }}
      >
        {/* Header */}
        <Box>
          <Typography variant="h6" component="h3" gutterBottom>
            {example.name}
          </Typography>
          {example.description && (
            <Typography variant="body2" color="text.secondary">
              {example.description}
            </Typography>
          )}
        </Box>

        <Divider />

        {/* Component Preview */}
        <Paper
          variant="outlined"
          sx={{
            p: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 120,
            backgroundColor: "background.default",
            borderRadius: 2,
            flexGrow: 1,
          }}
        >
          {useMemo(() => example.render(propValues), [example, propValues])}
        </Paper>

        {/* Interactive Controls */}
        {example.controls && example.controls.length > 0 && (
          <>
            <Divider />
            <Box>
              <Typography variant="subtitle2" gutterBottom fontWeight="bold">
                Interactive Controls
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {example.controls.map((control) => (
                  <Box key={control.name}>{renderControl(control)}</Box>
                ))}
              </Box>
            </Box>
          </>
        )}

        {/* Code Snippet (if provided) */}
        {example.code && (
          <Box
            component="pre"
            sx={{
              p: 2,
              backgroundColor: "grey.900",
              color: "grey.100",
              borderRadius: 1,
              overflow: "auto",
              fontSize: "0.75rem",
              fontFamily: "monospace",
              maxHeight: 200,
            }}
          >
            <code>{example.code}</code>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
