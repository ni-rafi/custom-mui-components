export type { RouteObject } from "react-router-dom";
import type { ReactElement } from "react";

import type { Role } from "@/core/roles";

export type AccessCombination = readonly Role[];

export interface SharedAnyAccess {
  readonly kind: "shared-any";
  readonly fallback?: string;
}

export interface SharedRolesAccess {
  readonly kind: "shared-roles";
  readonly roles: readonly Role[]; // OR across roles
  readonly fallback?: string;
}

export interface SharedCombosAccess {
  readonly kind: "shared-combos";
  readonly combinations: readonly AccessCombination[]; // AND within a combo, OR across combos
  readonly fallback?: string;
}

export interface RolesAccess {
  readonly kind: "roles";
  readonly combinations: readonly AccessCombination[]; // AND within, OR across combos
  readonly fallback?: string;
}

export type AccessConfig =
  | SharedAnyAccess
  | SharedRolesAccess
  | SharedCombosAccess
  | RolesAccess;

export interface RouteConfig {
  readonly index?: boolean; // support index routes
  readonly path?: string; // child path if used under a guarded branch
  readonly element?: ReactElement; // optional to allow grouping routes without a wrapper element
  readonly errorElement?: ReactElement;
  readonly access?: AccessConfig; // when present, a guard branch is created
  readonly children?: readonly RouteConfig[]; // nested config
}
