import { CssBaseline, ThemeProvider } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactElement } from "react";
import { Suspense, useEffect, useMemo, useState } from "react";
import type { RouterProviderProps } from "react-router-dom";
import { RouterProvider } from "react-router-dom";

import { LoadingScreen } from "@/components/feedback/LoadingScreen";
import {
  defaultSessionRoleResolver,
  type SessionRoleResolver,
} from "@/core/auth/sessionRoles";
import {
  getDefaultRoles,
  type Role,
  type RoleSet,
  RolesProvider,
  toRoleSet,
} from "@/core/roles";
import { useUiPreferencesStore } from "@/store";
import { createAppTheme } from "@/theme";

export interface AppProvidersProps {
  readonly router: RouterProviderProps["router"];
  readonly roles?: Role | Role[] | RoleSet;
  readonly roleResolver?: SessionRoleResolver;
}

/**
 * Compose the application's global providers including theming, query client, role context, and the
 * router provider.
 *
 * @param props - Component props.
 * @returns Provider hierarchy rendering the supplied router.
 */
export function AppProviders({
  router,
  roles,
  roleResolver = defaultSessionRoleResolver,
}: AppProvidersProps): ReactElement {
  const [queryClient] = useState(() => new QueryClient());
  const themeMode = useUiPreferencesStore((state) => state.themeMode);
  const muiTheme = useMemo(() => createAppTheme(themeMode), [themeMode]);

  const explicitRoles = useMemo<RoleSet | null>(
    () => (roles !== undefined ? toRoleSet(roles) : null),
    [roles],
  );

  const [grantedRoles, setGrantedRoles] = useState<RoleSet>(
    () => explicitRoles ?? getDefaultRoles(),
  );
  const [loadingRoles, setLoadingRoles] = useState<boolean>(
    explicitRoles === null,
  );

  useEffect(() => {
    let cancelled = false;

    async function loadRoles(): Promise<void> {
      if (explicitRoles) {
        setGrantedRoles(explicitRoles);
        setLoadingRoles(false);
        return;
      }

      setLoadingRoles(true);
      try {
        const resolved = await roleResolver.resolveRoles();
        if (!cancelled) {
          setGrantedRoles(resolved);
        }
      } catch (error) {
        void error;
        if (!cancelled) {
          setGrantedRoles(getDefaultRoles());
        }
      } finally {
        if (!cancelled) {
          setLoadingRoles(false);
        }
      }
    }

    void loadRoles();

    return () => {
      cancelled = true;
    };
  }, [explicitRoles, roleResolver]);

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <RolesProvider roles={grantedRoles}>
          {loadingRoles ? (
            <LoadingScreen />
          ) : (
            <Suspense fallback={<LoadingScreen />}>
              <RouterProvider router={router} />
            </Suspense>
          )}
        </RolesProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
