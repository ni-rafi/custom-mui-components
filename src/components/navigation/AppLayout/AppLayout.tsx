/**
 * Main application layout component combining Sidebar, TopBar, and Breadcrumbs.
 */

import MenuIcon from "@mui/icons-material/Menu";
import { Box, Drawer, IconButton, useTheme } from "@mui/material";
import { useMemo } from "react";

import { Breadcrumbs } from "../Breadcrumbs";
import { Sidebar } from "../Sidebar";
import { TopBar } from "../TopBar";
import type { TopBarUser } from "../TopBar/types";
import { AppLayoutContent } from "./AppLayoutContent";
import { AppLayoutFooter } from "./AppLayoutFooter";
import { useAppLayout } from "./hooks";
import type { AppLayoutProps } from "./types";

/**
 * Main application layout shell.
 *
 * Combines navigation components (Sidebar, TopBar, Breadcrumbs) with content area
 * and optional footer. Handles responsive behavior and mobile drawer.
 *
 * @param props - Component props
 * @returns Layout element
 */
export function AppLayout({
  children,
  menuSections,
  user,
  breadcrumbs = [],
  notifications = [],
  initialCollapsed = false,
  hideSidebar = false,
  hideTopBar = false,
  hideBreadcrumbs = false,
  footer,
  contentConfig,
  onLogout,
  onNotificationClick,
  onNotificationRead: _onNotificationRead,
  onNotificationReadAll: _onNotificationReadAll,
  className,
}: AppLayoutProps) {
  const theme = useTheme();
  const {
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileDrawerOpen,
    toggleMobileDrawer,
    closeMobileDrawer,
    isMobile,
    contentPadding,
    sidebarWidth,
  } = useAppLayout(initialCollapsed, contentConfig);

  // Convert UserProfile to TopBarUser (add email field)
  const topBarUser = useMemo<TopBarUser | undefined>(() => {
    if (!user) return undefined;
    return {
      ...user,
      email: "", // UserProfile doesn't have email, so we provide empty string
    };
  }, [user]);

  // Render sidebar content
  const sidebarContent = !hideSidebar && (
    <Sidebar
      sections={menuSections}
      user={user}
      collapsed={sidebarCollapsed}
      onCollapseChange={setSidebarCollapsed}
    />
  );

  return (
    <Box
      className={className}
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      {/* Top Bar */}
      {!hideTopBar && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: isMobile ? 0 : sidebarWidth,
            right: 0,
            zIndex: theme.zIndex.appBar,
            transition: theme.transitions.create(["left"], {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
            display: "flex",
            alignItems: "center",
          }}
        >
          {/* Mobile menu button */}
          {isMobile && !hideSidebar && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={toggleMobileDrawer}
              sx={{ ml: 1, mr: 1 }}
            >
              <MenuIcon />
            </IconButton>
          )}
          <Box sx={{ flex: 1 }}>
            <TopBar
              user={topBarUser}
              notifications={notifications}
              onLogout={onLogout}
              onNotificationClick={onNotificationClick}
            />
          </Box>
        </Box>
      )}

      {/* Main content area with sidebar */}
      <Box
        sx={{
          display: "flex",
          flexGrow: 1,
          mt: hideTopBar ? 0 : "64px",
          overflow: "hidden",
        }}
      >
        {/* Desktop Sidebar */}
        {!isMobile && sidebarContent}

        {/* Mobile Drawer */}
        {isMobile && !hideSidebar && (
          <Drawer
            variant="temporary"
            open={mobileDrawerOpen}
            onClose={closeMobileDrawer}
            ModalProps={{
              keepMounted: true, // Better mobile performance
            }}
            sx={{
              "& .MuiDrawer-paper": {
                width: 280,
                boxSizing: "border-box",
              },
            }}
          >
            {sidebarContent}
          </Drawer>
        )}

        {/* Content area */}
        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            ml: isMobile || hideSidebar ? 0 : `${sidebarWidth}px`,
            transition: theme.transitions.create(["margin"], {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
          }}
        >
          {/* Breadcrumbs */}
          {!hideBreadcrumbs && breadcrumbs.length > 0 && (
            <Box
              sx={{
                px: contentPadding,
                pt: 2,
                pb: 1,
                borderBottom: 1,
                borderColor: "divider",
                backgroundColor: "background.paper",
              }}
            >
              <Breadcrumbs items={breadcrumbs} />
            </Box>
          )}

          {/* Main content */}
          <AppLayoutContent config={contentConfig} padding={contentPadding}>
            {children}
          </AppLayoutContent>

          {/* Footer */}
          {footer?.show && (
            <AppLayoutFooter height={footer.height}>
              {footer.content}
            </AppLayoutFooter>
          )}
        </Box>
      </Box>
    </Box>
  );
}
