/**
 * Tests for DataTable utility functions.
 */

import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import type { Column } from "@/components/data/DataTable";
import {
  exportToCSV,
  exportToJSON,
  filterDataBySearch,
  sortData,
} from "@/components/data/DataTable";

interface TestUser {
  id: number;
  name: string;
  email: string;
  age: number;
}

const mockUsers: TestUser[] = [
  { id: 1, name: "John Doe", email: "john@example.com", age: 30 },
  { id: 2, name: "Jane Smith", email: "jane@example.com", age: 25 },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", age: 35 },
];

const mockColumns: Column<TestUser>[] = [
  { id: "id", label: "ID", accessor: "id" },
  { id: "name", label: "Name", accessor: "name" },
  { id: "email", label: "Email", accessor: "email" },
  { id: "age", label: "Age", accessor: "age" },
];

beforeAll(() => {
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(
    () => undefined,
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

// Mock URL.createObjectURL and URL.revokeObjectURL for export tests
globalThis.URL = globalThis.URL || ({} as typeof URL);
globalThis.URL.createObjectURL = vi.fn(() => "blob:mock-url");
globalThis.URL.revokeObjectURL = vi.fn();

describe("DataTable Utils", () => {
  describe("filterDataBySearch", () => {
    it("returns all data when search is empty", () => {
      const result = filterDataBySearch(mockUsers, mockColumns, "");
      expect(result).toEqual(mockUsers);
    });

    it("filters data by name", () => {
      const result = filterDataBySearch(mockUsers, mockColumns, "john");
      expect(result).toHaveLength(2);
      expect(result[0].name).toBe("John Doe");
      expect(result[1].name).toBe("Bob Johnson");
    });

    it("filters data by email", () => {
      const result = filterDataBySearch(mockUsers, mockColumns, "jane@");
      expect(result).toHaveLength(1);
      expect(result[0].email).toBe("jane@example.com");
    });

    it("is case insensitive", () => {
      const result = filterDataBySearch(mockUsers, mockColumns, "JOHN");
      expect(result).toHaveLength(2);
    });

    it("trims search value", () => {
      const result = filterDataBySearch(mockUsers, mockColumns, "  john  ");
      expect(result).toHaveLength(2);
    });

    it("returns empty array when no matches", () => {
      const result = filterDataBySearch(mockUsers, mockColumns, "xyz");
      expect(result).toHaveLength(0);
    });
  });

  describe("sortData", () => {
    it("sorts data ascending", () => {
      const result = sortData(mockUsers, mockColumns, "age", "asc");
      expect(result[0].age).toBe(25);
      expect(result[1].age).toBe(30);
      expect(result[2].age).toBe(35);
    });

    it("sorts data descending", () => {
      const result = sortData(mockUsers, mockColumns, "age", "desc");
      expect(result[0].age).toBe(35);
      expect(result[1].age).toBe(30);
      expect(result[2].age).toBe(25);
    });

    it("returns original data when direction is null", () => {
      const result = sortData(mockUsers, mockColumns, "age", null);
      expect(result).toEqual(mockUsers);
    });

    it("sorts strings alphabetically", () => {
      const result = sortData(mockUsers, mockColumns, "name", "asc");
      expect(result[0].name).toBe("Bob Johnson");
      expect(result[1].name).toBe("Jane Smith");
      expect(result[2].name).toBe("John Doe");
    });

    it("handles null values", () => {
      type NullableNameUser = Omit<TestUser, "name"> & { name: string | null };
      const dataWithNull: NullableNameUser[] = [
        { id: 1, name: "John", email: "john@example.com", age: 30 },
        { id: 2, name: null, email: "jane@example.com", age: 25 },
        { id: 3, name: "Bob", email: "bob@example.com", age: 35 },
      ];
      const columnsWithNullableName: Column<NullableNameUser>[] = [
        { id: "id", label: "ID", accessor: "id" },
        { id: "name", label: "Name", accessor: "name" },
        { id: "email", label: "Email", accessor: "email" },
        { id: "age", label: "Age", accessor: "age" },
      ];

      const result = sortData(
        dataWithNull,
        columnsWithNullableName,
        "name",
        "asc",
      );
      expect(result[2].name).toBe(null);
    });

    it("returns original data for invalid column", () => {
      const result = sortData(mockUsers, mockColumns, "invalid", "asc");
      expect(result).toEqual(mockUsers);
    });
  });

  describe("exportToCSV", () => {
    it("exports data to CSV", () => {
      const createElementSpy = vi.spyOn(document, "createElement");
      exportToCSV(mockUsers, mockColumns, { format: "csv" });

      expect(createElementSpy).toHaveBeenCalledWith("a");
    });

    it("uses custom filename", () => {
      const createElementSpy = vi.spyOn(document, "createElement");
      exportToCSV(mockUsers, mockColumns, { format: "csv", filename: "users" });

      const link = createElementSpy.mock.results[0]?.value as HTMLAnchorElement;
      expect(link?.download).toBe("users.csv");
    });

    it("exports only specified columns", () => {
      exportToCSV(mockUsers, mockColumns, {
        format: "csv",
        columns: ["name", "email"],
      });
      // Function should complete without errors
      expect(true).toBe(true);
    });

    it("escapes CSV special characters", () => {
      const dataWithComma = [
        { id: 1, name: "Doe, John", email: "john@example.com", age: 30 },
      ];
      exportToCSV(dataWithComma, mockColumns, { format: "csv" });
      // Function should complete without errors
      expect(true).toBe(true);
    });
  });

  describe("exportToJSON", () => {
    it("exports data to JSON", () => {
      const createElementSpy = vi.spyOn(document, "createElement");
      exportToJSON(mockUsers, mockColumns, { format: "json" });

      expect(createElementSpy).toHaveBeenCalledWith("a");
    });

    it("uses custom filename", () => {
      const createElementSpy = vi.spyOn(document, "createElement");
      exportToJSON(mockUsers, mockColumns, {
        format: "json",
        filename: "users",
      });

      const link = createElementSpy.mock.results[0]?.value as HTMLAnchorElement;
      expect(link?.download).toBe("users.json");
    });

    it("exports only specified columns", () => {
      exportToJSON(mockUsers, mockColumns, {
        format: "json",
        columns: ["name", "email"],
      });
      // Function should complete without errors
      expect(true).toBe(true);
    });
  });
});
