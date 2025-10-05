import SuperTokens from "supertokens-auth-react";
import Session from "supertokens-auth-react/recipe/session";

import { addBreadcrumb } from "@/core/logging/breadcrumbs";
import { logger } from "@/core/logging/logger";

import type { RuntimeConfig } from "./initEnv";

let initialized = false;

/**
 * Result payload exposing Supertokens session helpers for downstream consumers.
 */
export interface SupertokensBootstrapResult {
  readonly doesSessionExist: () => Promise<boolean>;
}

function resolveWebsiteDomain(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }

  return "http://localhost:5173";
}

type SessionInitConfig = Parameters<typeof Session.init>[0];
type SessionEvent = SessionInitConfig extends {
  onHandleEvent?: (event: infer T) => unknown;
}
  ? T
  : { action: string };

/**
 * Initialise Supertokens authentication with event instrumentation and session helpers.
 *
 * @param config - Runtime environment configuration.
 * @returns Functions providing access to Supertokens session utilities.
 */
export function initSupertokens(
  config: RuntimeConfig,
): SupertokensBootstrapResult {
  if (initialized) {
    return { doesSessionExist: Session.doesSessionExist };
  }

  SuperTokens.init({
    appInfo: {
      appName: config.appName,
      apiDomain: config.apiBaseUrl,
      apiBasePath: config.supertokensApiBasePath,
      websiteDomain: resolveWebsiteDomain(),
      websiteBasePath: "/",
    },
    recipeList: [
      Session.init({
        sessionExpiredStatusCode: 401,
        autoAddCredentials: true,
        onHandleEvent: (event: SessionEvent) => {
          switch (event.action) {
            case "UNAUTHORISED":
              addBreadcrumb("auth:event:unauthorised");
              logger.warn("Supertokens session unauthorised", {
                expiredOrRevoked:
                  "sessionExpiredOrRevoked" in event
                    ? event.sessionExpiredOrRevoked
                    : undefined,
              });
              break;
            case "SIGN_OUT":
              addBreadcrumb("auth:event:sign-out");
              logger.info("Supertokens session signed out");
              break;
            case "SESSION_CREATED":
              addBreadcrumb("auth:event:session-created");
              logger.info("Supertokens session created");
              break;
            case "REFRESH_SESSION":
              addBreadcrumb("auth:event:refresh");
              logger.debug("Supertokens session refreshed");
              break;
            case "ACCESS_TOKEN_PAYLOAD_UPDATED":
              addBreadcrumb("auth:event:payload-updated");
              logger.debug("Supertokens access token payload updated");
              break;
            case "SESSION_ALREADY_EXISTS":
              addBreadcrumb("auth:event:session-existing");
              logger.debug("Supertokens session already existed");
              break;
            case "API_INVALID_CLAIM":
              addBreadcrumb("auth:event:invalid-claim", {
                errors:
                  "claimValidationErrors" in event
                    ? event.claimValidationErrors
                    : undefined,
              });
              logger.warn("Supertokens invalid claim detected", {
                errors:
                  "claimValidationErrors" in event
                    ? event.claimValidationErrors
                    : undefined,
              });
              break;
            default:
              logger.debug("Supertokens event received", {
                action: event.action,
              });
              break;
          }
        },
      }),
    ],
  });

  initialized = true;
  logger.info("Supertokens initialized", {
    apiDomain: config.apiBaseUrl,
    apiBasePath: config.supertokensApiBasePath,
  });

  return { doesSessionExist: Session.doesSessionExist };
}
