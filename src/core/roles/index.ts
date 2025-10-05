import type { ReactElement, ReactNode } from "react";
import { createContext, createElement, useContext, useMemo } from "react";

/**
 * Supported application roles. Aligns with server definitions under `server/src/core/security/roles.py`.
 */
export enum Role {
  ADMIN = "admin",
  VC = "vc",
  PRO_VC = "pro-vc",
  REGISTRAR = "registrar",
  CONTROLLER = "controller",
  TEACHER = "teacher",
  STUDENT = "student",
  OFFICER = "officer",
  STAFF = "staff",
}

export const ROLE_VALUES = Object.freeze([
  Role.ADMIN,
  Role.VC,
  Role.PRO_VC,
  Role.REGISTRAR,
  Role.CONTROLLER,
  Role.TEACHER,
  Role.STUDENT,
  Role.OFFICER,
  Role.STAFF,
]) as readonly Role[];

export type RoleSet = ReadonlySet<Role>;

/**
 * A role policy consists of one or more role combinations that grant access. Satisfying any of the
 * defined combinations is sufficient to proceed.
 */
export type RolePolicy = readonly RoleSet[];

/**
 * Create an immutable role set from the provided roles.
 *
 * @param roles - Roles that define the resulting set.
 * @returns Immutable {@link RoleSet} containing the supplied roles.
 */
export function createRoleSet(...roles: Role[]): RoleSet {
  return new Set<Role>(roles);
}

/**
 * Normalize an input into a {@link RoleSet} instance.
 *
 * @param input - Raw role specification.
 * @returns Immutable {@link RoleSet} representation.
 */
function isRoleSet(value: Role | readonly Role[] | RoleSet): value is RoleSet {
  return value instanceof Set;
}

function isRoleArray(
  value: Role | readonly Role[] | RoleSet,
): value is readonly Role[] {
  return Array.isArray(value);
}

export function toRoleSet(input: Role | readonly Role[] | RoleSet): RoleSet {
  if (isRoleSet(input)) {
    return input;
  }

  if (isRoleArray(input)) {
    return createRoleSet(...Array.from(input));
  }

  return createRoleSet(input);
}

/**
 * Normalize role policy inputs into a {@link RolePolicy}.
 *
 * @param rules - Role combinations that satisfy the policy.
 * @returns Normalized list of role combinations.
 */
export function createRolePolicy(
  ...rules: (Role | readonly Role[] | RoleSet)[]
): RolePolicy {
  return rules.map((rule) => toRoleSet(rule));
}

/**
 * Determine whether the granted roles satisfy the provided role policy.
 *
 * @param granted - Roles assigned to the current principal.
 * @param policy - Policy describing acceptable role combinations.
 * @returns `true` when the granted roles satisfy any combination.
 */
export function hasRequiredRoles(
  granted: RoleSet,
  policy: RolePolicy,
): boolean {
  if (policy.length === 0) {
    return true;
  }

  for (const requirement of policy) {
    let satisfied = true;
    for (const role of requirement) {
      if (!granted.has(role)) {
        satisfied = false;
        break;
      }
    }

    if (satisfied) {
      return true;
    }
  }

  return false;
}

const defaultRoles: RoleSet = createRoleSet(Role.STUDENT);

const RolesContext = createContext<RoleSet>(defaultRoles);

export interface RolesProviderProps {
  readonly roles?: Role | readonly Role[] | RoleSet;
  readonly children: ReactNode;
}

/**
 * Provide the granted roles to descendant components. Defaults to the `student` role.
 *
 * @param props - Component props.
 * @param props.roles - Roles granted to child components.
 * @param props.children - React children.
 * @returns Provider wrapping the supplied children.
 */
export function RolesProvider({
  roles,
  children,
}: RolesProviderProps): ReactElement {
  const resolvedRoles = useMemo<RoleSet>(() => {
    if (roles === undefined) {
      return defaultRoles;
    }
    return toRoleSet(roles);
  }, [roles]);

  return createElement(
    RolesContext.Provider,
    { value: resolvedRoles },
    children,
  );
}

/**
 * Retrieve the roles granted to the current user/session.
 *
 * @returns Immutable {@link RoleSet} describing the granted roles.
 */
export function useGrantedRoles(): RoleSet {
  return useContext(RolesContext);
}

/**
 * Retrieve the default roles used when no override is provided.
 *
 * @returns Immutable default {@link RoleSet} instance.
 */
export function getDefaultRoles(): RoleSet {
  return defaultRoles;
}
