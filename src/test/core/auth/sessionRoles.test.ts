import SessionModule from "supertokens-auth-react/recipe/session";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  createSessionRoleResolver,
  defaultSessionRoleResolver,
} from "@/core/auth/sessionRoles";
import { createRoleSet, Role } from "@/core/roles";

vi.mock("supertokens-auth-react/recipe/session", () => ({
  default: {
    doesSessionExist: vi.fn(),
    getAccessTokenPayloadSecurely: vi.fn(),
  },
}));

const mockedSession = SessionModule as unknown as {
  doesSessionExist: ReturnType<typeof vi.fn>;
  getAccessTokenPayloadSecurely: ReturnType<typeof vi.fn>;
};

beforeEach(() => {
  vi.clearAllMocks();
});

describe("defaultSessionRoleResolver", () => {
  it("returns fallback roles when no session exists", async () => {
    mockedSession.doesSessionExist.mockResolvedValue(false);

    const roles = await defaultSessionRoleResolver.resolveRoles();

    expect(Array.from(roles)).toEqual([Role.STUDENT]);
  });

  it("normalizes roles from the default claim when available", async () => {
    mockedSession.doesSessionExist.mockResolvedValue(true);
    mockedSession.getAccessTokenPayloadSecurely.mockResolvedValue({
      roles: ["Admin", "teacher", "unknown"],
    });

    const roles = await defaultSessionRoleResolver.resolveRoles();

    expect(Array.from(roles)).toEqual([Role.ADMIN, Role.TEACHER]);
  });

  it("normalizes role identifiers across casing variants", async () => {
    mockedSession.doesSessionExist.mockResolvedValue(true);
    mockedSession.getAccessTokenPayloadSecurely.mockResolvedValue({
      roles: ["ADMIN", "Teacher", "Pro-Vc"],
    });

    const roles = await defaultSessionRoleResolver.resolveRoles();

    expect(Array.from(roles)).toEqual([Role.ADMIN, Role.TEACHER, Role.PRO_VC]);
  });
});

describe("createSessionRoleResolver", () => {
  it("supports nested claim extraction via key path", async () => {
    mockedSession.doesSessionExist.mockResolvedValue(true);
    mockedSession.getAccessTokenPayloadSecurely.mockResolvedValue({
      user: {
        permissions: {
          roles: ["controller"],
        },
      },
    });

    const resolver = createSessionRoleResolver({
      claim: ["user", "permissions", "roles"],
    });
    const roles = await resolver.resolveRoles();

    expect(Array.from(roles)).toEqual([Role.CONTROLLER]);
  });

  it("accepts a custom extractor and fallback roles", async () => {
    mockedSession.doesSessionExist.mockResolvedValue(true);
    mockedSession.getAccessTokenPayloadSecurely.mockResolvedValue({
      metadata: {
        groups: ["vc"],
      },
    });

    const resolver = createSessionRoleResolver({
      extractor: (payload) => (payload.metadata as { groups: string[] }).groups,
      fallbackRoles: createRoleSet(Role.ADMIN),
    });

    const roles = await resolver.resolveRoles();

    expect(Array.from(roles)).toEqual([Role.VC]);
  });

  it("returns fallback roles when extractor cannot resolve values", async () => {
    mockedSession.doesSessionExist.mockResolvedValue(true);
    mockedSession.getAccessTokenPayloadSecurely.mockResolvedValue({});

    const resolver = createSessionRoleResolver({
      claim: ["missing", "path"],
      fallbackRoles: createRoleSet(Role.STAFF),
    });

    const roles = await resolver.resolveRoles();

    expect(Array.from(roles)).toEqual([Role.STAFF]);
  });
});
