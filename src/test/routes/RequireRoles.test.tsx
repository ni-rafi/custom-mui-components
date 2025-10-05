import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";

import {
  createRolePolicy,
  createRoleSet,
  Role,
  RolesProvider,
} from "@/core/roles";
import { RequireRoles } from "@/routes/guards/RequireRoles";
import { PATHS } from "@/routes/paths";

const policy = createRolePolicy([Role.ADMIN, Role.STUDENT]);

function renderGuard(
  initialEntry: string,
  grantedRoles: Iterable<Role>,
  options: {
    fallback?: string;
    policy?: ReturnType<typeof createRolePolicy>;
  } = {},
) {
  const { fallback, policy: activePolicy = policy } = options;
  const guardElement =
    fallback === undefined ? (
      <RequireRoles policy={activePolicy} />
    ) : (
      <RequireRoles policy={activePolicy} fallback={fallback} />
    );
  return render(
    <RolesProvider roles={createRoleSet(...grantedRoles)}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route element={guardElement}>
            <Route path="/protected" element={<div>Protected area</div>} />
          </Route>
          <Route path="/login" element={<div>Login screen</div>} />
          <Route path={PATHS.root} element={<div>Home screen</div>} />
        </Routes>
      </MemoryRouter>
    </RolesProvider>,
  );
}

describe("RequireRoles", () => {
  it("renders child route when policy is satisfied", async () => {
    renderGuard("/protected", [Role.ADMIN, Role.STUDENT]);

    expect(await screen.findByText("Protected area")).toBeInTheDocument();
  });

  it("redirects to fallback when policy is not satisfied", async () => {
    renderGuard("/protected", [Role.OFFICER], { fallback: "/login" });

    expect(await screen.findByText("Login screen")).toBeInTheDocument();
  });

  it("redirects to the default root path when fallback is omitted", async () => {
    renderGuard("/protected", [Role.OFFICER]);

    expect(await screen.findByText("Home screen")).toBeInTheDocument();
  });

  it("allows access when any policy combination is satisfied", async () => {
    const multiPolicy = createRolePolicy(
      [Role.TEACHER, Role.STAFF],
      Role.ADMIN,
    );
    renderGuard("/protected", [Role.ADMIN], { policy: multiPolicy });

    expect(await screen.findByText("Protected area")).toBeInTheDocument();
  });

  it("allows access when policy is empty", async () => {
    renderGuard("/protected", [Role.OFFICER], { policy: createRolePolicy() });

    expect(await screen.findByText("Protected area")).toBeInTheDocument();
  });
});
