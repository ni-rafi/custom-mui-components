import { describe, expect, it } from "vitest";

import {
  convertKeysToCamelCase,
  convertKeysToSnakeCase,
  isConvertibleValue,
} from "@/utils/caseConversion";

describe("caseConversion utilities", () => {
  it("converts snake_case keys to camelCase deeply", () => {
    const payload = {
      user_id: "123",
      user_name: "jane_doe",
      postal_address: {
        street_line_one: "123 Main St",
        postal_code: "94105",
      },
      tags: [
        { tag_id: "alpha_tag", created_at: "2024-01-01" },
        { tag_id: "beta_tag", created_at: "2024-01-02" },
      ],
      "__custom-key__": "preserve-format",
    } as const;

    const converted = convertKeysToCamelCase(payload);

    expect(converted).toEqual({
      userId: "123",
      userName: "jane_doe",
      postalAddress: {
        streetLineOne: "123 Main St",
        postalCode: "94105",
      },
      tags: [
        { tagId: "alpha_tag", createdAt: "2024-01-01" },
        { tagId: "beta_tag", createdAt: "2024-01-02" },
      ],
      "__custom-key__": "preserve-format",
    });
  });

  it("converts camelCase keys to snake_case deeply", () => {
    const payload = {
      userId: "123",
      userName: "jane_doe",
      postalAddress: {
        streetLineOne: "123 Main St",
        postalCode: "94105",
      },
      contactPreferences: {
        prefersSms: true,
        prefersEmail: false,
      },
      tags: [
        { tagId: "alphaTag", createdAt: "2024-01-01" },
        { tagId: "betaTag", createdAt: "2024-01-02" },
      ],
    } as const;

    const converted = convertKeysToSnakeCase(payload);

    expect(converted).toEqual({
      user_id: "123",
      user_name: "jane_doe",
      postal_address: {
        street_line_one: "123 Main St",
        postal_code: "94105",
      },
      contact_preferences: {
        prefers_sms: true,
        prefers_email: false,
      },
      tags: [
        { tag_id: "alphaTag", created_at: "2024-01-01" },
        { tag_id: "betaTag", created_at: "2024-01-02" },
      ],
    });
  });

  it("preserves prototype-related keys without modification", () => {
    const payload = Object.create(null) as Record<string, unknown>;
    Object.defineProperty(payload, "__proto__", {
      value: { injected: true },
      enumerable: true,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(payload, "prototype", {
      value: "value",
      enumerable: true,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(payload, "constructor", {
      value: "value",
      enumerable: true,
      configurable: true,
      writable: true,
    });
    payload.safe_key = "ok";

    const camelConverted = convertKeysToCamelCase(payload);
    const snakeConverted = convertKeysToSnakeCase(payload);

    expect(camelConverted).toMatchObject({
      prototype: "value",
      constructor: "value",
      safeKey: "ok",
    });
    expect(snakeConverted).toMatchObject({
      prototype: "value",
      constructor: "value",
      safe_key: "ok",
    });
  });

  it("handles circular references without infinite recursion", () => {
    const root: Record<string, unknown> = {
      level_one: {
        name_value: "root",
      },
    };
    const levelOne = root.level_one as Record<string, unknown>;
    levelOne.self_reference = root;

    const converted = convertKeysToCamelCase(root);

    expect(converted).toHaveProperty("levelOne");
    const convertedLevelOne = converted.levelOne as Record<string, unknown>;
    expect(convertedLevelOne).toHaveProperty("selfReference");
    expect(convertedLevelOne.selfReference).toBe(converted);
  });

  it("detects convertible values with isConvertibleValue", () => {
    expect(isConvertibleValue({})).toBe(true);
    expect(isConvertibleValue([])).toBe(true);
    expect(isConvertibleValue(null)).toBe(false);
    expect(isConvertibleValue("string")).toBe(false);
    expect(isConvertibleValue(42)).toBe(false);
  });
});
