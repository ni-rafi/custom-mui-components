/**
 * PageHeader actions sub-component.
 */

import { Box, Button, CircularProgress } from "@mui/material";

import type { PageHeaderAction } from "./types";

/**
 * Props for PageHeaderActions component.
 */
export interface PageHeaderActionsProps {
  /** Action buttons */
  actions: PageHeaderAction[];
  /** Callback when action is clicked */
  onActionClick: (action: PageHeaderAction) => void;
}

/**
 * Actions section for PageHeader.
 *
 * @param props - Component props
 * @returns Actions element
 */
export function PageHeaderActions({
  actions,
  onActionClick,
}: PageHeaderActionsProps) {
  return (
    <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <Button
            key={action.id}
            variant={action.variant ?? "contained"}
            color={action.color ?? "primary"}
            disabled={action.disabled ?? action.loading}
            onClick={() => onActionClick(action)}
            startIcon={
              action.loading ? (
                <CircularProgress size={16} />
              ) : Icon ? (
                <Icon fontSize="small" />
              ) : undefined
            }
            sx={{ textTransform: "none" }}
          >
            {action.label}
          </Button>
        );
      })}
    </Box>
  );
}
