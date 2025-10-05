import { describe, expect, it } from "vitest";

import {
  AUTH_PATHS,
  AUTH_SEGMENTS,
  PATHS,
  resolveAuthPath,
  resolvePath,
  ROUTE_SEGMENTS,
} from "@/routes/paths";

describe("paths helpers", () => {
  it("provides canonical auth segments and paths", () => {
    expect(AUTH_SEGMENTS).toEqual({
      root: "auth",
      login: "login",
      register: "register",
      forgotPassword: "forgot-password",
      resetPassword: "reset-password",
    });

    expect(AUTH_PATHS).toEqual({
      root: "/auth",
      login: "/auth/login",
      register: "/auth/register",
      forgotPassword: "/auth/forgot-password",
      resetPassword: "/auth/reset-password",
    });
  });

  it("exposes top-level route segments and paths", () => {
    expect(ROUTE_SEGMENTS.dashboard).toBe("dashboard");
    expect(PATHS).toEqual({
      root: "/",
      authRoot: "/auth",
      dashboard: "/dashboard",
      settings: "/settings",
      gallery: "/gallery",
    });
  });

  it("resolves paths by key with compile-time safety", () => {
    const dashboardPath = resolvePath("dashboard");
    expect(dashboardPath).toBe("/dashboard");

    const loginPath = resolveAuthPath("login");
    expect(loginPath).toBe("/auth/login");
  });
});
