import type { Config } from "dompurify";
import DOMPurify from "dompurify";

/** Interface describing an HTML sanitizer implementation. */
export interface HtmlSanitizer {
  /**
   * Sanitize a potentially unsafe HTML string.
   *
   * @param dirty - The untrusted HTML string to sanitize.
   * @param config - Optional DOMPurify configuration overrides.
   * @returns A sanitized HTML string safe for rendering.
   */
  sanitize: (dirty: string, config?: Config) => string;
}

/**
 * Create an `HtmlSanitizer` backed by a specific DOMPurify instance. Useful for testing/DI.
 *
 * @param purify - DOMPurify instance to delegate sanitization to.
 * @returns A sanitizer facade with consistent typing.
 */
interface DomPurifyInstance {
  sanitize: (dirty: string, config?: Config) => unknown;
}

export function createHtmlSanitizer(
  purify: DomPurifyInstance = DOMPurify,
): HtmlSanitizer {
  return {
    sanitize: (dirty: string, config?: Config) =>
      String(purify.sanitize(dirty, config)),
  } satisfies HtmlSanitizer;
}

const defaultSanitizer = createHtmlSanitizer();

/**
 * Sanitize untrusted HTML strings using the default DOMPurify-backed implementation.
 *
 * @param dirty - The untrusted HTML string.
 * @param config - Optional DOMPurify configuration overrides.
 * @returns A sanitized HTML string safe for rendering.
 */
export function sanitizeHtml(dirty: string, config?: Config): string {
  return defaultSanitizer.sanitize(dirty, config);
}
