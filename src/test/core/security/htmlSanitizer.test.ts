import { describe, expect, it, vi } from "vitest";

import {
  createHtmlSanitizer,
  sanitizeHtml,
} from "@/core/security/htmlSanitizer";

describe("htmlSanitizer", () => {
  it("sanitizes malicious markup using the default instance", () => {
    const dirty = '<div>Safe</div><img src=x onerror="alert(1)" />';

    const sanitized = sanitizeHtml(dirty);

    expect(sanitized).toContain("<div>Safe</div>");
    expect(sanitized).not.toContain("onerror");
  });

  it("delegates to a provided DOMPurify instance", () => {
    const sanitizeMock = vi.fn().mockReturnValue("cleaned");
    const fakeInstance = { sanitize: sanitizeMock } as Parameters<
      typeof createHtmlSanitizer
    >[0];
    const sanitizer = createHtmlSanitizer(fakeInstance);

    const result = sanitizer.sanitize("<p>dirty</p>");

    expect(sanitizeMock).toHaveBeenCalledWith("<p>dirty</p>", undefined);
    expect(result).toBe("cleaned");
  });
});
