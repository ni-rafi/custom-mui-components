/** Lightweight breadcrumb trail for recent user actions and system events. */
interface Breadcrumb {
  action: string;
  details?: Record<string, unknown>;
  timestamp: string;
}

const MAX_BREADCRUMBS = 20;
const breadcrumbs: Breadcrumb[] = [];

const subscribers = new Set<(trail: readonly Breadcrumb[]) => void>();

function notify(): void {
  const snapshot = [...breadcrumbs] as const;
  subscribers.forEach((listener) => {
    try {
      listener(snapshot);
    } catch (error) {
      console.error("Breadcrumb listener failed", error);
    }
  });
}

/**
 * Record a user or system action for later inspection alongside errors.
 *
 * @param action - Short identifier describing the event.
 * @param details - Optional structured metadata associated with the action.
 */
export function addBreadcrumb(
  action: string,
  details: Record<string, unknown> = {},
): void {
  const entry: Breadcrumb = {
    action,
    details,
    timestamp: new Date().toISOString(),
  };

  breadcrumbs.push(entry);

  if (breadcrumbs.length > MAX_BREADCRUMBS) {
    breadcrumbs.shift();
  }

  notify();
}

/**
 * Retrieve a snapshot copy of the current breadcrumb trail.
 *
 * @returns Immutable array containing up to the last 20 breadcrumbs.
 */
export function getBreadcrumbs(): readonly Breadcrumb[] {
  return [...breadcrumbs];
}

/**
 * Remove all stored breadcrumbs. Useful when a session resets.
 */
export function clearBreadcrumbs(): void {
  breadcrumbs.length = 0;
  notify();
}

/**
 * Subscribe to breadcrumb updates.
 *
 * @param listener - Callback invoked with an immutable breadcrumb snapshot.
 * @returns Function to unsubscribe the listener.
 */
export function subscribeBreadcrumbs(
  listener: (trail: readonly Breadcrumb[]) => void,
): () => void {
  subscribers.add(listener);
  return () => subscribers.delete(listener);
}
