/**
 * Breadcrumbs navigation component.
 *
 * Features:
 * - Dynamic breadcrumb trail
 * - Automatic collapsing for long paths
 * - Icon support
 * - Click handling with navigation
 * - Accessible navigation
 */

import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import {
  Breadcrumbs as MuiBreadcrumbs,
  Link,
  Typography,
  useTheme,
} from "@mui/material";

import { useBreadcrumbs } from "./hooks";
import type { BreadcrumbItem, BreadcrumbsProps } from "./types";

/**
 * Breadcrumbs component - navigation trail showing current location.
 */
export function Breadcrumbs({
  items,
  separator = <NavigateNextIcon fontSize="small" />,
  maxItems = 8,
  itemsBeforeCollapse = 1,
  itemsAfterCollapse = 1,
  onItemClick,
  className,
  testId = "breadcrumbs",
}: BreadcrumbsProps) {
  const theme = useTheme();
  const { handleItemClick, isItemActive } = useBreadcrumbs({
    items,
    onItemClick,
  });

  const renderBreadcrumb = (item: BreadcrumbItem, index: number) => {
    const isLast = index === items.length - 1;
    const isActive = isItemActive(item);
    const Icon = item.icon;

    // Last item (current page) - render as text
    if (isLast || isActive) {
      return (
        <Typography
          key={item.id}
          color="text.primary"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            fontWeight: 600,
            fontSize: "0.875rem",
          }}
        >
          {Icon && <Icon fontSize="small" />}
          {item.label}
        </Typography>
      );
    }

    // Intermediate items - render as links
    return (
      <Link
        key={item.id}
        component="button"
        variant="body2"
        onClick={() => handleItemClick(item)}
        underline="hover"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.5,
          color: "text.secondary",
          cursor: "pointer",
          border: "none",
          background: "none",
          padding: 0,
          font: "inherit",
          fontSize: "0.875rem",
          "&:hover": {
            color: "primary.main",
          },
          "&:focus-visible": {
            outline: `2px solid ${theme.palette.primary.main}`,
            outlineOffset: 2,
            borderRadius: 1,
          },
        }}
      >
        {Icon && <Icon fontSize="small" />}
        {item.label}
      </Link>
    );
  };

  return (
    <MuiBreadcrumbs
      separator={separator}
      maxItems={maxItems}
      itemsBeforeCollapse={itemsBeforeCollapse}
      itemsAfterCollapse={itemsAfterCollapse}
      aria-label="breadcrumb"
      className={className}
      data-testid={testId}
      sx={{
        "& .MuiBreadcrumbs-separator": {
          color: "text.disabled",
        },
      }}
    >
      {items.map((item, index) => renderBreadcrumb(item, index))}
    </MuiBreadcrumbs>
  );
}
