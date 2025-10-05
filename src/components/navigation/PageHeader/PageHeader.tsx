/**
 * PageHeader component for consistent page structure.
 */

import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import {
  Badge,
  Box,
  Breadcrumbs as MuiBreadcrumbs,
  Divider,
  Link,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

import { usePageHeader } from "./hooks";
import { PageHeaderActions } from "./PageHeaderActions";
import type { PageHeaderProps } from "./types";

/**
 * PageHeader component for page-level header with title, actions, and tabs.
 *
 * Provides a consistent structure for page headers with support for breadcrumbs,
 * actions, tabs, and custom content.
 *
 * @param props - Component props
 * @returns PageHeader element
 */
export function PageHeader({
  title,
  subtitle,
  icon: Icon,
  breadcrumbs = [],
  actions = [],
  tabs = [],
  activeTab: initialActiveTab,
  children,
  showDivider = true,
  variant = "default",
  onTabChange,
  onBreadcrumbClick,
  className,
}: PageHeaderProps) {
  const {
    activeTab,
    handleTabChange,
    handleBreadcrumbClick,
    handleActionClick,
  } = usePageHeader({
    activeTab: initialActiveTab,
    onTabChange,
    onBreadcrumbClick,
  });

  const backgroundColor =
    variant === "paper"
      ? "background.paper"
      : variant === "transparent"
        ? "transparent"
        : "background.default";

  return (
    <Box
      className={className}
      sx={{
        backgroundColor,
        pb: tabs.length > 0 ? 0 : 2,
      }}
    >
      {/* Breadcrumbs */}
      {breadcrumbs.length > 0 && (
        <Box sx={{ mb: 2 }}>
          <MuiBreadcrumbs
            separator={<NavigateNextIcon fontSize="small" />}
            aria-label="breadcrumb"
          >
            {breadcrumbs.map((breadcrumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return isLast ? (
                <Typography
                  key={breadcrumb.id}
                  color="text.primary"
                  variant="body2"
                >
                  {breadcrumb.label}
                </Typography>
              ) : (
                <Link
                  key={breadcrumb.id}
                  component="button"
                  variant="body2"
                  onClick={() => handleBreadcrumbClick(breadcrumb)}
                  sx={{
                    cursor: "pointer",
                    textDecoration: "none",
                    "&:hover": {
                      textDecoration: "underline",
                    },
                  }}
                >
                  {breadcrumb.label}
                </Link>
              );
            })}
          </MuiBreadcrumbs>
        </Box>
      )}

      {/* Title and Actions */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          mb: subtitle || children ? 1 : 2,
          gap: 2,
        }}
      >
        {/* Title Section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            minWidth: 0,
            flex: 1,
          }}
        >
          {Icon && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                borderRadius: 1,
                backgroundColor: "primary.main",
                color: "primary.contrastText",
                flexShrink: 0,
              }}
            >
              <Icon />
            </Box>
          )}
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
              {title}
            </Typography>
            {subtitle && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                {subtitle}
              </Typography>
            )}
          </Box>
        </Box>

        {/* Actions */}
        {actions.length > 0 && (
          <PageHeaderActions
            actions={actions}
            onActionClick={handleActionClick}
          />
        )}
      </Box>

      {/* Custom Content */}
      {children && <Box sx={{ mb: 2 }}>{children}</Box>}

      {/* Tabs */}
      {tabs.length > 0 && (
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={activeTab ?? tabs[0]?.id}
            onChange={handleTabChange}
            aria-label="page tabs"
          >
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <Tab
                  key={tab.id}
                  value={tab.id}
                  label={
                    tab.badge ? (
                      <Badge badgeContent={tab.badge} color="primary">
                        {tab.label}
                      </Badge>
                    ) : (
                      tab.label
                    )
                  }
                  icon={TabIcon ? <TabIcon fontSize="small" /> : undefined}
                  iconPosition="start"
                  disabled={tab.disabled}
                  sx={{ textTransform: "none", minHeight: 48 }}
                />
              );
            })}
          </Tabs>
        </Box>
      )}

      {/* Divider */}
      {showDivider && tabs.length === 0 && <Divider sx={{ mt: 2 }} />}
    </Box>
  );
}
