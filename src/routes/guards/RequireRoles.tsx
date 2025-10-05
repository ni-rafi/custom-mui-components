import type { JSX } from "react";
import { Navigate, Outlet } from "react-router-dom";

import {
  hasRequiredRoles,
  type RolePolicy,
  useGrantedRoles,
} from "@/core/roles";
import { PATHS } from "@/routes/paths";

export interface RequireRolesProps {
  readonly policy: RolePolicy;
  readonly fallback?: string;
}

/**
 * Guard component that renders child routes only when the active roles satisfy the provided policy.
 *
 * @param props - Component props.
 * @returns Child routes when authorized, otherwise a redirect to the fallback path.
 */
export function RequireRoles({
  policy,
  fallback = PATHS.root,
}: RequireRolesProps): JSX.Element {
  const granted = useGrantedRoles();
  const allowed = hasRequiredRoles(granted, policy);

  if (!allowed) {
    return <Navigate to={fallback} replace />;
  }

  return <Outlet />;
}
