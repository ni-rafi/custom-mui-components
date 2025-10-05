/**
 * Tests for useActionButton hook.
 */

import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { ButtonVariant } from "@/components/common/ActionButton/types";
import { useActionButton } from "@/components/common/ActionButton/useActionButton";

describe("useActionButton", () => {
  describe("Computed variant", () => {
    it("returns primary variant by default", () => {
      const { result } = renderHook(() => useActionButton({}));
      expect(result.current.computedVariant).toBe("primary");
    });

    it("uses explicit variant when provided", () => {
      const { result } = renderHook(() =>
        useActionButton({ variant: "danger" }),
      );
      expect(result.current.computedVariant).toBe("danger");
    });

    it("maps submit action to primary variant", () => {
      const { result } = renderHook(() =>
        useActionButton({ action: "submit" }),
      );
      expect(result.current.computedVariant).toBe("primary");
    });

    it("maps delete action to danger variant", () => {
      const { result } = renderHook(() =>
        useActionButton({ action: "delete" }),
      );
      expect(result.current.computedVariant).toBe("danger");
    });

    it("maps cancel action to outlined variant", () => {
      const { result } = renderHook(() =>
        useActionButton({ action: "cancel" }),
      );
      expect(result.current.computedVariant).toBe("outlined");
    });

    it("maps draft action to secondary variant", () => {
      const { result } = renderHook(() => useActionButton({ action: "draft" }));
      expect(result.current.computedVariant).toBe("secondary");
    });

    it("explicit variant overrides action mapping", () => {
      const { result } = renderHook(() =>
        useActionButton({ action: "delete", variant: "primary" }),
      );
      expect(result.current.computedVariant).toBe("primary");
    });
  });

  describe("Disabled state", () => {
    it("returns not disabled by default", () => {
      const { result } = renderHook(() => useActionButton({}));
      expect(result.current.isDisabled).toBe(false);
    });

    it("returns disabled when disabled prop is true", () => {
      const { result } = renderHook(() => useActionButton({ disabled: true }));
      expect(result.current.isDisabled).toBe(true);
    });

    it("returns disabled when loading is true", () => {
      const { result } = renderHook(() => useActionButton({ loading: true }));
      expect(result.current.isDisabled).toBe(true);
    });

    it("returns disabled when both loading and disabled are true", () => {
      const { result } = renderHook(() =>
        useActionButton({ loading: true, disabled: true }),
      );
      expect(result.current.isDisabled).toBe(true);
    });
  });

  describe("Interactive state", () => {
    it("returns interactive by default", () => {
      const { result } = renderHook(() => useActionButton({}));
      expect(result.current.isInteractive).toBe(true);
    });

    it("returns not interactive when disabled", () => {
      const { result } = renderHook(() => useActionButton({ disabled: true }));
      expect(result.current.isInteractive).toBe(false);
    });

    it("returns not interactive when loading", () => {
      const { result } = renderHook(() => useActionButton({ loading: true }));
      expect(result.current.isInteractive).toBe(false);
    });
  });

  describe("Action mappings", () => {
    it("maps all semantic actions correctly", () => {
      const actionMappings = [
        { action: "submit" as const, expected: "primary" as const },
        { action: "save" as const, expected: "primary" as const },
        { action: "confirm" as const, expected: "primary" as const },
        { action: "create" as const, expected: "primary" as const },
        { action: "update" as const, expected: "primary" as const },
        { action: "send" as const, expected: "primary" as const },
        { action: "delete" as const, expected: "danger" as const },
        { action: "cancel" as const, expected: "outlined" as const },
        { action: "draft" as const, expected: "secondary" as const },
        { action: "edit" as const, expected: "secondary" as const },
      ];

      actionMappings.forEach(({ action, expected }) => {
        const { result } = renderHook(() => useActionButton({ action }));
        expect(result.current.computedVariant).toBe(expected);
      });
    });
  });

  describe("Memoization", () => {
    it("returns consistent results with same inputs", () => {
      const { result, rerender } = renderHook(
        ({ variant }: { variant: ButtonVariant }) =>
          useActionButton({ variant }),
        {
          initialProps: { variant: "primary" as ButtonVariant },
        },
      );

      const firstVariant = result.current.computedVariant;

      rerender({ variant: "primary" });

      expect(result.current.computedVariant).toBe(firstVariant);
    });

    it("updates when variant changes", () => {
      const { result, rerender } = renderHook(
        ({ variant }: { variant: ButtonVariant }) =>
          useActionButton({ variant }),
        {
          initialProps: { variant: "primary" as ButtonVariant },
        },
      );

      expect(result.current.computedVariant).toBe("primary");

      rerender({ variant: "danger" });

      expect(result.current.computedVariant).toBe("danger");
    });

    it("updates when disabled changes", () => {
      const { result, rerender } = renderHook(
        ({ disabled }: { disabled: boolean }) => useActionButton({ disabled }),
        {
          initialProps: { disabled: false },
        },
      );

      expect(result.current.isDisabled).toBe(false);

      rerender({ disabled: true });

      expect(result.current.isDisabled).toBe(true);
    });

    it("updates when loading changes", () => {
      const { result, rerender } = renderHook(
        ({ loading }: { loading: boolean }) => useActionButton({ loading }),
        {
          initialProps: { loading: false },
        },
      );

      expect(result.current.isDisabled).toBe(false);

      rerender({ loading: true });

      expect(result.current.isDisabled).toBe(true);
    });
  });
});
