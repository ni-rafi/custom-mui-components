/**
 * Utilities for deeply converting object keys between camelCase and snake_case forms.
 */
import { camelToSnakeCase, snakeToCamelCase } from "./stringUtils";

type KeyTransformer = (key: string) => string;

type IndexableObject = Record<string, unknown>;
type ConvertibleValue = IndexableObject | unknown[];
const PROTOTYPE_KEYS = new Set(["__proto__", "prototype", "constructor"]);

function isPlainObject(value: unknown): value is IndexableObject {
  if (value === null || typeof value !== "object") {
    return false;
  }

  if (Array.isArray(value)) {
    return false;
  }

  const prototype = Reflect.getPrototypeOf(value);
  return prototype === null || prototype === Object.prototype;
}

function shouldTransform(value: unknown): boolean {
  return Array.isArray(value) || isPlainObject(value);
}

function normalizeKeyForCamelCase(key: string): string {
  if (!key) return key;

  // Replace common separators with underscores before camelizing.
  // If key contains characters outside [A-Za-z0-9_], preserve original key (e.g., '__custom-key__').
  if (/[^A-Za-z0-9_]/.test(key)) return key;
  const normalized = key.replace(/[-\s]+/g, "_");
  return snakeToCamelCase(normalized);
}

function normalizeKeyForSnakeCase(key: string): string {
  if (!key) return key;

  if (/[^A-Za-z0-9_]/.test(key)) return key;
  const normalized = key.replace(/[-\s]+/g, "_");
  return camelToSnakeCase(normalized);
}

function setSafeProperty(
  target: IndexableObject,
  key: string,
  value: unknown,
): void {
  if (key === "__proto__") {
    Object.defineProperty(target, key, {
      value,
      writable: true,
      enumerable: true,
      configurable: true,
    });
    return;
  }
  target[key] = value;
}

function convertKeysInternal(
  input: unknown,
  transformKey: KeyTransformer,
  seen: WeakMap<object, unknown>,
): unknown {
  if (Array.isArray(input)) {
    const arrayReference = input as unknown[];

    if (seen.has(arrayReference)) {
      return seen.get(arrayReference);
    }

    const transformedArray = arrayReference.map((item) =>
      shouldTransform(item)
        ? convertKeysInternal(item, transformKey, seen)
        : item,
    );

    seen.set(arrayReference, transformedArray);
    return transformedArray;
  }

  if (isPlainObject(input)) {
    const objectReference = input;

    if (seen.has(objectReference)) {
      return seen.get(objectReference);
    }

    const transformedObject: IndexableObject = {};
    seen.set(objectReference, transformedObject);

    for (const [key, value] of Object.entries(objectReference)) {
      const safeKey = PROTOTYPE_KEYS.has(key) ? key : transformKey(key);

      const nextValue = shouldTransform(value)
        ? convertKeysInternal(value, transformKey, seen)
        : value;
      setSafeProperty(transformedObject, safeKey, nextValue);
    }

    return transformedObject;
  }

  return input;
}

/**
 * Deeply converts all object keys from snake_case (or kebab/space separated) to camelCase.
 */
export function convertKeysToCamelCase<T>(input: T): T {
  return convertKeysInternal(
    input,
    normalizeKeyForCamelCase,
    new WeakMap(),
  ) as T;
}

/**
 * Deeply converts all object keys from camelCase (or kebab/space separated) to snake_case.
 */
export function convertKeysToSnakeCase<T>(input: T): T {
  return convertKeysInternal(
    input,
    normalizeKeyForSnakeCase,
    new WeakMap(),
  ) as T;
}

/**
 * Returns true when the provided value can have its keys converted.
 */
export function isConvertibleValue(value: unknown): value is ConvertibleValue {
  return shouldTransform(value);
}
