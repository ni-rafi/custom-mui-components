import { beforeEach, describe, expect, it, vi } from "vitest";

describe("initDeferred", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it("executes registered tasks exactly once", async () => {
    const taskOne = vi.fn();
    const taskTwo = vi.fn();

    const { registerDeferredTask, initDeferred } = await import(
      "@/core/bootstrap/initDeferred"
    );

    registerDeferredTask(taskOne);
    registerDeferredTask(taskTwo);

    initDeferred();
    await Promise.resolve();
    initDeferred();
    await Promise.resolve();

    expect(taskOne).toHaveBeenCalledTimes(1);
    expect(taskTwo).toHaveBeenCalledTimes(1);
  });

  it("continues executing tasks even when one throws", async () => {
    const failingTask = vi.fn(() => {
      throw new Error("boom");
    });
    const succeedingTask = vi.fn();

    const fakeLogger = { error: vi.fn() };
    vi.doMock("@/core/logging/logger", () => ({
      logger: fakeLogger,
    }));

    const { registerDeferredTask, initDeferred } = await import(
      "@/core/bootstrap/initDeferred"
    );

    registerDeferredTask(failingTask);
    registerDeferredTask(succeedingTask);

    initDeferred();
    await Promise.resolve();

    expect(failingTask).toHaveBeenCalledTimes(1);
    expect(succeedingTask).toHaveBeenCalledTimes(1);
    expect(fakeLogger.error).toHaveBeenCalled();
  });

  it("prefers microtask scheduling when available", async () => {
    const queueMock = vi.fn((cb: VoidFunction) => {
      cb();
    });
    const originalQueue = globalThis.queueMicrotask;
    globalThis.queueMicrotask =
      queueMock as unknown as typeof globalThis.queueMicrotask;

    const { registerDeferredTask, initDeferred } = await import(
      "@/core/bootstrap/initDeferred"
    );

    const task = vi.fn();
    registerDeferredTask(task);

    initDeferred();
    await Promise.resolve();

    expect(queueMock).toHaveBeenCalled();
    expect(task).toHaveBeenCalledTimes(1);

    globalThis.queueMicrotask = originalQueue;
  });
});
