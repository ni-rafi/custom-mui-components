type TailPath<Segments extends readonly string[]> = Segments extends []
  ? ""
  : Segments extends [
        infer Head extends string,
        ...infer Rest extends readonly string[],
      ]
    ? `/${Head}${TailPath<Rest>}`
    : "";

type BuildPath<Segments extends readonly string[]> = Segments extends []
  ? "/"
  : Segments extends [
        infer Head extends string,
        ...infer Rest extends readonly string[],
      ]
    ? `/${Head}${TailPath<Rest>}`
    : never;

function buildPath<const Segments extends readonly string[]>(
  ...segments: Segments
): BuildPath<Segments> {
  if (segments.length === 0) {
    return "/" as BuildPath<Segments>;
  }

  return `/${segments.join("/")}` as BuildPath<Segments>;
}

export const ROUTE_SEGMENTS = {
  auth: {
    root: "auth",
    login: "login",
    register: "register",
    forgotPassword: "forgot-password",
    resetPassword: "reset-password",
  },
  dashboard: "dashboard",
  settings: "settings",
  gallery: "gallery",
} as const;

export const AUTH_SEGMENTS = ROUTE_SEGMENTS.auth;

export const AUTH_PATHS = {
  root: buildPath(ROUTE_SEGMENTS.auth.root),
  login: buildPath(ROUTE_SEGMENTS.auth.root, ROUTE_SEGMENTS.auth.login),
  register: buildPath(ROUTE_SEGMENTS.auth.root, ROUTE_SEGMENTS.auth.register),
  forgotPassword: buildPath(
    ROUTE_SEGMENTS.auth.root,
    ROUTE_SEGMENTS.auth.forgotPassword,
  ),
  resetPassword: buildPath(
    ROUTE_SEGMENTS.auth.root,
    ROUTE_SEGMENTS.auth.resetPassword,
  ),
} as const;

export const PATHS = {
  root: buildPath(),
  authRoot: AUTH_PATHS.root,
  dashboard: buildPath(ROUTE_SEGMENTS.dashboard),
  settings: buildPath(ROUTE_SEGMENTS.settings),
  gallery: buildPath(ROUTE_SEGMENTS.gallery),
} as const;

export type AppPathKey = keyof typeof PATHS;

export type AppPath = (typeof PATHS)[AppPathKey];

export type AuthPathKey = keyof typeof AUTH_PATHS;

export type AuthPath = (typeof AUTH_PATHS)[AuthPathKey];

/**
 * Resolve a top-level application path by key.
 */
export function resolvePath<Key extends AppPathKey>(
  key: Key,
): (typeof PATHS)[Key] {
  return PATHS[key];
}

/**
 * Resolve an authentication-specific path by key.
 */
export function resolveAuthPath<Key extends AuthPathKey>(
  key: Key,
): (typeof AUTH_PATHS)[Key] {
  return AUTH_PATHS[key];
}
