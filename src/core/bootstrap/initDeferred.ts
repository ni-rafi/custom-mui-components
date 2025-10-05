import { logger } from "@/core/logging/logger";

/**
 * Task callback executed during the deferred bootstrap phase.
 */
export type DeferredTask = () => void;

const deferredTasks = new Set<DeferredTask>();

/**
 * Queue a task to run once critical bootstrap work has completed.
 *
 * @param task - Function executed during the deferred phase.
 */
export function registerDeferredTask(task: DeferredTask): void {
  deferredTasks.add(task);
}

/**
 * Execute all registered deferred tasks using microtask scheduling when available.
 */
export function initDeferred(): void {
  const tasks = Array.from(deferredTasks);
  deferredTasks.clear();

  const runner = () => {
    tasks.forEach((task) => {
      try {
        task();
      } catch (error) {
        logger.error("Deferred task failed", { error });
      }
    });
  };

  if (typeof queueMicrotask === "function") {
    queueMicrotask(runner);
    return;
  }

  setTimeout(runner, 0);
}
