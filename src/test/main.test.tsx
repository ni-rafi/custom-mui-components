import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const renderMock = vi.fn();
const createRootMock = vi.fn(() => ({ render: renderMock }));
const mockRouter = { subscribe: vi.fn(), state: {} };
const initCoreMock = vi.fn(() => ({
  config: {},
  router: mockRouter,
  doesSessionExist: vi.fn(),
  configureApiClient: vi.fn(),
}));
const initDeferredMock = vi.fn();

vi.mock("@/core/bootstrap", () => ({
  initCore: initCoreMock,
  initDeferred: initDeferredMock,
}));

vi.mock("react-dom/client", () => ({
  default: { createRoot: createRootMock },
  createRoot: createRootMock,
}));

vi.mock("@/core/AppProviders", () => ({
  AppProviders: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
}));

describe("main entry point", () => {
  beforeEach(() => {
    vi.resetModules();
    initCoreMock.mockClear();
    initDeferredMock.mockClear();
    renderMock.mockClear();
    createRootMock.mockClear();
    document.body.innerHTML = '<div id="root"></div>';
  });

  it("initializes core, renders the app, and runs deferred tasks", async () => {
    await import("@/main");

    expect(initCoreMock).toHaveBeenCalledTimes(1);
    expect(createRootMock).toHaveBeenCalledWith(
      document.getElementById("root"),
    );
    expect(renderMock).toHaveBeenCalledTimes(1);
    expect(initDeferredMock).toHaveBeenCalledTimes(1);
  });
});
