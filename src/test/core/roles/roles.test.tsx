import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  createRolePolicy,
  createRoleSet,
  getDefaultRoles,
  hasRequiredRoles,
  Role,
  ROLE_VALUES,
  RolesProvider,
  toRoleSet,
  useGrantedRoles,
} from "@/core/roles";

function RolesConsumer() {
  const roles = useGrantedRoles();
  return <span data-testid="roles">{Array.from(roles).join(",")}</span>;
}

describe("roles utilities", () => {
  it("exposes role values aligned with server definitions", () => {
    expect(ROLE_VALUES).toEqual([
      Role.ADMIN,
      Role.VC,
      Role.PRO_VC,
      Role.REGISTRAR,
      Role.CONTROLLER,
      Role.TEACHER,
      Role.STUDENT,
      Role.OFFICER,
      Role.STAFF,
    ]);
  });

  it("creates a role set with unique entries", () => {
    const set = createRoleSet(Role.ADMIN, Role.ADMIN, Role.TEACHER);
    expect(set.size).toBe(2);
    expect(set.has(Role.ADMIN)).toBe(true);
    expect(set.has(Role.TEACHER)).toBe(true);
  });

  it("normalizes existing sets without cloning", () => {
    const original = createRoleSet(Role.STAFF);
    const normalized = toRoleSet(original);
    expect(normalized).toBe(original);
  });

  it("normalizes arrays and single roles into sets", () => {
    const fromArray = toRoleSet([Role.OFFICER, Role.CONTROLLER]);
    expect(fromArray.has(Role.OFFICER)).toBe(true);
    expect(fromArray.has(Role.CONTROLLER)).toBe(true);

    const fromSingle = toRoleSet(Role.REGISTRAR);
    expect(fromSingle.has(Role.REGISTRAR)).toBe(true);
  });

  it("builds role policies from heterogeneous inputs", () => {
    const policy = createRolePolicy(Role.ADMIN, [Role.VC, Role.PRO_VC]);
    expect(policy).toHaveLength(2);
    expect(Array.from(policy[0])).toEqual([Role.ADMIN]);
    expect(Array.from(policy[1])).toEqual([Role.VC, Role.PRO_VC]);
  });

  it("returns true for empty policies", () => {
    const granted = createRoleSet(Role.STUDENT);
    expect(hasRequiredRoles(granted, [])).toBe(true);
  });

  it("evaluates multi-role requirements accurately", () => {
    const granted = createRoleSet(Role.ADMIN, Role.STAFF);
    const policy = createRolePolicy([Role.ADMIN, Role.STAFF]);
    expect(hasRequiredRoles(granted, policy)).toBe(true);

    const unsatisfiedPolicy = createRolePolicy([Role.ADMIN, Role.TEACHER]);
    expect(hasRequiredRoles(granted, unsatisfiedPolicy)).toBe(false);
  });

  it("exposes student as the default role", () => {
    expect(Array.from(getDefaultRoles())).toEqual([Role.STUDENT]);
  });
});

describe("RolesProvider", () => {
  it("defaults to the student role when none are supplied", () => {
    render(
      <RolesProvider>
        <RolesConsumer />
      </RolesProvider>,
    );

    expect(screen.getByTestId("roles").textContent).toBe(Role.STUDENT);
  });

  it("accepts explicit roles and exposes them to descendants", () => {
    render(
      <RolesProvider roles={[Role.ADMIN, Role.CONTROLLER]}>
        <RolesConsumer />
      </RolesProvider>,
    );

    const roles = screen.getByTestId("roles").textContent?.split(",");
    expect(roles).toEqual([Role.ADMIN, Role.CONTROLLER]);
  });
});
