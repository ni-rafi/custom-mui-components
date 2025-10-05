import { useQueryClient } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import { createMemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

import { AppProviders } from "@/core/AppProviders";
import { createRoleSet, Role, useGrantedRoles } from "@/core/roles";

function RoleAndQueryConsumer() {
  const roles = Array.from(useGrantedRoles()).join(",");
  const queryClient = useQueryClient();

  return (
    <div>
      <span data-testid="roles">{roles}</span>
      <span data-testid="has-query-client">{String(Boolean(queryClient))}</span>
    </div>
  );
}

describe("AppProviders", () => {
  it("resolves roles from the provided resolver when none are supplied", async () => {
    const router = createMemoryRouter([
      {
        path: "/",
        element: <RoleAndQueryConsumer />,
      },
    ]);

    const resolveRoles = vi.fn().mockResolvedValue(createRoleSet(Role.TEACHER));

    render(<AppProviders router={router} roleResolver={{ resolveRoles }} />);

    expect(screen.getByRole("status")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByTestId("roles")).toHaveTextContent("teacher");
    });

    expect(screen.getByTestId("has-query-client")).toHaveTextContent("true");
    expect(resolveRoles).toHaveBeenCalledTimes(1);
  });

  it("accepts explicit roles and bypasses the resolver", async () => {
    const router = createMemoryRouter([
      {
        path: "/",
        element: <RoleAndQueryConsumer />,
      },
    ]);

    const resolveRoles = vi.fn();

    render(
      <AppProviders
        router={router}
        roles={[Role.ADMIN, Role.STAFF]}
        roleResolver={{ resolveRoles }}
      />,
    );

    expect(await screen.findByTestId("roles")).toHaveTextContent("admin,staff");
    expect(resolveRoles).not.toHaveBeenCalled();
  });
});
