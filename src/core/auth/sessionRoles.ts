import Session from "supertokens-auth-react/recipe/session";

import type { AppSessionClaims } from "@/core/auth/types";
import { logger } from "@/core/logging/logger";
import {
  createRoleSet,
  Role,
  ROLE_VALUES,
  type RoleSet,
  toRoleSet,
} from "@/core/roles";

export type SessionAccessTokenPayload = AppSessionClaims;

export type RoleClaim = readonly string[];

export type RoleClaimKey = keyof AppSessionClaims | readonly string[];

export type RoleClaimExtractor = (
  payload: SessionAccessTokenPayload,
) => unknown;

export type RoleInput = Role | readonly Role[] | RoleSet;

export interface SessionRoleResolverOptions {
  readonly claim?: RoleClaimKey;
  readonly extractor?: RoleClaimExtractor;
  readonly fallbackRoles?: RoleInput;
}

export interface SessionRoleResolver {
  resolveRoles(): Promise<RoleSet>;
}

interface InternalResolverConfig {
  readonly extractor: RoleClaimExtractor;
  readonly fallbackRoles: RoleSet;
}

const DEFAULT_ROLE_CLAIM: RoleClaimKey = "roles";
const DEFAULT_FALLBACK_ROLES = createRoleSet(Role.STUDENT);

function resolveFallbackRoles(input?: RoleInput): RoleSet {
  if (input === undefined) {
    return DEFAULT_FALLBACK_ROLES;
  }

  return toRoleSet(input);
}

function getClaimValue(
  payload: SessionAccessTokenPayload,
  claim: RoleClaimKey,
): unknown {
  if (Array.isArray(claim)) {
    let current: unknown = payload;
    for (const segment of claim) {
      if (typeof current !== "object" || current === null) {
        return undefined;
      }
      const record = current as Record<string, unknown>;
      const key = segment as keyof typeof record;
      if (!Object.prototype.hasOwnProperty.call(record, key)) {
        return undefined;
      }
      current = record[key];
    }
    return current;
  }

  if (typeof claim === "string") {
    return payload[claim];
  }

  return undefined;
}

function buildConfig(
  options?: SessionRoleResolverOptions,
): InternalResolverConfig {
  const fallbackRoles = resolveFallbackRoles(options?.fallbackRoles);
  const claim = options?.claim ?? DEFAULT_ROLE_CLAIM;
  const extractor =
    options?.extractor ??
    ((payload: SessionAccessTokenPayload) => getClaimValue(payload, claim));

  return {
    extractor,
    fallbackRoles,
  };
}

function normalizeRoles(rawRoles: unknown, fallback: RoleSet): RoleSet {
  if (!Array.isArray(rawRoles)) {
    return fallback;
  }

  const filtered = rawRoles.reduce<Role[]>((acc, candidate) => {
    if (typeof candidate !== "string") {
      return acc;
    }

    const normalized = candidate.toLowerCase();
    if (ROLE_VALUES.includes(normalized as Role)) {
      acc.push(normalized as Role);
    }

    return acc;
  }, []);

  if (filtered.length === 0) {
    return fallback;
  }

  return toRoleSet(filtered);
}

class DefaultSessionRoleResolver implements SessionRoleResolver {
  constructor(private readonly config: InternalResolverConfig) {}

  async resolveRoles(): Promise<RoleSet> {
    try {
      const hasSession = await Session.doesSessionExist();
      if (!hasSession) {
        return this.config.fallbackRoles;
      }

      const payload =
        (await Session.getAccessTokenPayloadSecurely()) as SessionAccessTokenPayload;
      const rawRoles = this.config.extractor(payload);
      return normalizeRoles(rawRoles, this.config.fallbackRoles);
    } catch (error) {
      logger.warn("Failed to resolve session roles", { error });
      return this.config.fallbackRoles;
    }
  }
}

export const defaultSessionRoleResolver: SessionRoleResolver =
  new DefaultSessionRoleResolver(buildConfig());

export function createSessionRoleResolver(
  optionsOrResolver?:
    | SessionRoleResolverOptions
    | SessionRoleResolver["resolveRoles"],
): SessionRoleResolver {
  if (typeof optionsOrResolver === "function") {
    return {
      resolveRoles: optionsOrResolver,
    };
  }

  return new DefaultSessionRoleResolver(buildConfig(optionsOrResolver));
}
