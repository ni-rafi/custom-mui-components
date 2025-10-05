/**
 * Tests for useChip hook.
 */

import { renderHook } from "@testing-library/react";
import type React from "react";
import { describe, expect, it, vi } from "vitest";

import { useChip } from "@/components/feedback/Chip/useChip";

const createHandler = () =>
  vi.fn<() => void>(() => {
    // noop
  });

describe("useChip", () => {
  describe("Clickability", () => {
    it("returns clickable when onClick is provided", () => {
      const { result } = renderHook(() =>
        useChip({ onClick: createHandler() }),
      );
      expect(result.current.isClickable).toBe(true);
    });

    it("returns not clickable when onClick is not provided", () => {
      const { result } = renderHook(() => useChip({}));
      expect(result.current.isClickable).toBe(false);
    });

    it("returns not clickable when disabled", () => {
      const { result } = renderHook(() =>
        useChip({ onClick: createHandler(), disabled: true }),
      );
      expect(result.current.isClickable).toBe(false);
    });
  });

  describe("Deletability", () => {
    it("returns deletable when onDelete is provided", () => {
      const { result } = renderHook(() =>
        useChip({ onDelete: createHandler() }),
      );
      expect(result.current.isDeletable).toBe(true);
    });

    it("returns not deletable when onDelete is not provided", () => {
      const { result } = renderHook(() => useChip({}));
      expect(result.current.isDeletable).toBe(false);
    });

    it("returns not deletable when disabled", () => {
      const { result } = renderHook(() =>
        useChip({ onDelete: createHandler(), disabled: true }),
      );
      expect(result.current.isDeletable).toBe(false);
    });
  });

  describe("Interactivity", () => {
    it("returns interactive when clickable", () => {
      const { result } = renderHook(() =>
        useChip({ onClick: createHandler() }),
      );
      expect(result.current.isInteractive).toBe(true);
    });

    it("returns interactive when deletable", () => {
      const { result } = renderHook(() =>
        useChip({ onDelete: createHandler() }),
      );
      expect(result.current.isInteractive).toBe(true);
    });

    it("returns interactive when both clickable and deletable", () => {
      const { result } = renderHook(() =>
        useChip({ onClick: createHandler(), onDelete: createHandler() }),
      );
      expect(result.current.isInteractive).toBe(true);
    });

    it("returns not interactive when neither clickable nor deletable", () => {
      const { result } = renderHook(() => useChip({}));
      expect(result.current.isInteractive).toBe(false);
    });

    it("returns not interactive when disabled", () => {
      const { result } = renderHook(() =>
        useChip({
          onClick: createHandler(),
          onDelete: createHandler(),
          disabled: true,
        }),
      );
      expect(result.current.isInteractive).toBe(false);
    });
  });

  describe("Click handling", () => {
    it("calls onClick when clickable", () => {
      const handleClick = createHandler();
      const { result } = renderHook(() => useChip({ onClick: handleClick }));

      result.current.handleClick();
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not call onClick when not clickable", () => {
      const handleClick = createHandler();
      const { result } = renderHook(() =>
        useChip({ onClick: handleClick, disabled: true }),
      );

      result.current.handleClick();
      expect(handleClick).not.toHaveBeenCalled();
    });

    it("does not throw when onClick is undefined", () => {
      const { result } = renderHook(() => useChip({}));

      expect(() => result.current.handleClick()).not.toThrow();
    });
  });

  describe("Delete handling", () => {
    it("calls onDelete when deletable", () => {
      const handleDelete = createHandler();
      const { result } = renderHook(() => useChip({ onDelete: handleDelete }));

      const stopPropagation = createHandler();
      const mockEvent = { stopPropagation } as unknown as React.MouseEvent;
      result.current.handleDelete(mockEvent);

      expect(stopPropagation).toHaveBeenCalled();
      expect(handleDelete).toHaveBeenCalledTimes(1);
    });

    it("does not call onDelete when not deletable", () => {
      const handleDelete = createHandler();
      const { result } = renderHook(() =>
        useChip({ onDelete: handleDelete, disabled: true }),
      );

      const stopPropagation = createHandler();
      const mockEvent = { stopPropagation } as unknown as React.MouseEvent;
      result.current.handleDelete(mockEvent);

      expect(stopPropagation).toHaveBeenCalled();
      expect(handleDelete).not.toHaveBeenCalled();
    });

    it("stops event propagation", () => {
      const { result } = renderHook(() =>
        useChip({ onDelete: createHandler() }),
      );

      const stopPropagation = createHandler();
      const mockEvent = { stopPropagation } as unknown as React.MouseEvent;
      result.current.handleDelete(mockEvent);

      expect(stopPropagation).toHaveBeenCalled();
    });

    it("does not throw when onDelete is undefined", () => {
      const { result } = renderHook(() => useChip({}));

      const stopPropagation = createHandler();
      const mockEvent = { stopPropagation } as unknown as React.MouseEvent;
      expect(() => result.current.handleDelete(mockEvent)).not.toThrow();
    });
  });

  describe("Memoization", () => {
    it("returns consistent results with same inputs", () => {
      const handleClick = createHandler();
      const { result, rerender } = renderHook(
        ({ onClick }) => useChip({ onClick }),
        {
          initialProps: { onClick: handleClick },
        },
      );

      const firstClickable = result.current.isClickable;

      rerender({ onClick: handleClick });

      expect(result.current.isClickable).toBe(firstClickable);
    });

    it("updates when onClick changes", () => {
      const { result, rerender } = renderHook<
        ReturnType<typeof useChip>,
        { onClick?: () => void }
      >(({ onClick }) => useChip({ onClick }), {
        initialProps: { onClick: undefined },
      });

      expect(result.current.isClickable).toBe(false);

      const nextHandler = vi.fn<() => void>(() => {
        // noop
      });
      rerender({ onClick: nextHandler });

      expect(result.current.isClickable).toBe(true);
    });

    it("updates when disabled changes", () => {
      const { result, rerender } = renderHook(
        ({ disabled }: { disabled: boolean }) =>
          useChip({ onClick: createHandler(), disabled }),
        {
          initialProps: { disabled: false },
        },
      );

      expect(result.current.isClickable).toBe(true);

      rerender({ disabled: true });

      expect(result.current.isClickable).toBe(false);
    });
  });
});
