import { describe, expect, it } from "vitest";

import {
  camelToSnakeCase,
  capitalize,
  snakeToCamelCase,
  toKebabCase,
  truncate,
} from "../utils/stringUtils";

describe("stringUtils", () => {
  describe("capitalize", () => {
    it("should capitalize the first letter of a string", () => {
      expect(capitalize("hello")).toBe("Hello");
      expect(capitalize("world")).toBe("World");
    });

    it("should handle empty string", () => {
      expect(capitalize("")).toBe("");
      expect(capitalize(null as unknown as string)).toBe("");
      expect(capitalize(undefined as unknown as string)).toBe("");
    });

    it("should handle single character strings", () => {
      expect(capitalize("a")).toBe("A");
    });

    it("should handle already capitalized strings", () => {
      expect(capitalize("Hello")).toBe("Hello");
    });
  });

  describe("truncate", () => {
    it("should truncate strings longer than maxLength", () => {
      expect(truncate("Hello World", 5)).toBe("Hello...");
      expect(truncate("This is a long string", 10)).toBe("This is a ...");
    });

    it("should not truncate strings shorter than maxLength", () => {
      expect(truncate("Hi", 5)).toBe("Hi");
      expect(truncate("Hello", 5)).toBe("Hello");
    });

    it("should handle empty string", () => {
      expect(truncate("", 5)).toBe("");
    });

    it("should handle maxLength of 0", () => {
      expect(truncate("Hello", 0)).toBe("...");
      expect(truncate("Hello", 0, "")).toBe("");
    });

    it("should use custom ellipsis", () => {
      expect(truncate("Hello World", 5, "***")).toBe("Hello***");
      expect(truncate("Hello", 5, "***")).toBe("Hello");
    });

    it("should handle empty ellipsis", () => {
      expect(truncate("Hello World", 5, "")).toBe("Hello");
    });
  });

  describe("toKebabCase", () => {
    it("should convert camelCase to kebab-case", () => {
      expect(toKebabCase("camelCaseString")).toBe("camel-case-string");
      expect(toKebabCase("anotherCamelCase")).toBe("another-camel-case");
    });

    it("should convert spaces to hyphens", () => {
      expect(toKebabCase("hello world")).toBe("hello-world");
      expect(toKebabCase("hello   world")).toBe("hello-world");
    });

    it("should convert underscores to hyphens", () => {
      expect(toKebabCase("hello_world")).toBe("hello-world");
      expect(toKebabCase("hello___world")).toBe("hello-world");
    });

    it("should handle mixed cases and separators", () => {
      expect(toKebabCase("HelloWorld_Test String")).toBe(
        "hello-world-test-string",
      );
      expect(toKebabCase("ReactComponent_WithMultipleWords")).toBe(
        "react-component-with-multiple-words",
      );
    });

    it("should handle empty string", () => {
      expect(toKebabCase("")).toBe("");
    });

    it("should handle already kebab-cased strings", () => {
      expect(toKebabCase("already-kebab-case")).toBe("already-kebab-case");
    });
  });

  describe("camelToSnakeCase", () => {
    it("should convert camelCase to snake_case", () => {
      expect(camelToSnakeCase("camelCaseString")).toBe("camel_case_string");
      expect(camelToSnakeCase("anotherCamelCase")).toBe("another_camel_case");
    });

    it("should handle single word strings", () => {
      expect(camelToSnakeCase("word")).toBe("word");
      expect(camelToSnakeCase("Word")).toBe("_word");
    });

    it("should handle empty string", () => {
      expect(camelToSnakeCase("")).toBe("");
    });

    it("should handle already snake_case strings", () => {
      expect(camelToSnakeCase("already_snake_case")).toBe("already_snake_case");
    });

    it("should handle mixed case strings", () => {
      expect(camelToSnakeCase("mixedCase_WithUnderscore")).toBe(
        "mixed_case__with_underscore",
      );
    });
  });

  describe("snakeToCamelCase", () => {
    it("should convert snake_case to camelCase", () => {
      expect(snakeToCamelCase("snake_case_string")).toBe("snakeCaseString");
      expect(snakeToCamelCase("another_snake_case")).toBe("anotherSnakeCase");
    });

    it("should handle single word strings", () => {
      expect(snakeToCamelCase("word")).toBe("word");
      expect(snakeToCamelCase("_word")).toBe("_word");
    });

    it("should handle empty string", () => {
      expect(snakeToCamelCase("")).toBe("");
    });

    it("should handle already camelCase strings", () => {
      expect(snakeToCamelCase("alreadyCamelCase")).toBe("alreadycamelcase");
    });

    it("should handle multiple underscores", () => {
      expect(snakeToCamelCase("multiple___underscores")).toBe(
        "multipleUnderscores",
      );
    });

    it("should handle strings starting with underscore", () => {
      expect(snakeToCamelCase("_starts_with_underscore")).toBe(
        "_startsWithUnderscore",
      );
    });
  });
});
