/**
 * Capitalizes the first letter of a string
 */
export function capitalize(str: string | null | undefined): string {
  if (str == null || str === "") return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Truncates a string to a specified length and adds an ellipsis if needed
 */
export function truncate(
  str: string,
  maxLength: number,
  ellipsis = "...",
): string {
  if (str.length <= maxLength) return str;
  return str.substring(0, maxLength) + ellipsis;
}

/**
 * Converts a string to kebab-case
 */
export function toKebabCase(str: string): string {
  return str
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .toLowerCase();
}

/**
 * Converts a camelCase string to snake_case
 */
export function camelToSnakeCase(str: string): string {
  return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
}

/**
 * Converts a snake_case string to camelCase
 */
export function snakeToCamelCase(str: string): string {
  if (!str) return "";

  // Handle case where string starts with underscore
  const startsWithUnderscore = str.startsWith("_");
  const cleanStr = startsWithUnderscore ? str.substring(1) : str;

  const result = cleanStr
    .split("_")
    .filter(Boolean) // Remove empty strings from multiple underscores
    .map((word, index) =>
      index === 0 && !startsWithUnderscore
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() +
          (word.length > 1 ? word.slice(1).toLowerCase() : ""),
    )
    .join("");

  return startsWithUnderscore && result
    ? `_${result.charAt(0).toLowerCase() + result.slice(1)}`
    : result;
}
