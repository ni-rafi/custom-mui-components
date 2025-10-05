import { logger } from "@/core/logging/logger";
import {
  getMonitoringAdapter,
  hasMonitoringAdapter,
  type MonitoringAdapter,
  registerMonitoringAdapter,
  unregisterMonitoringAdapter,
} from "@/core/logging/monitoring";

let initialized = false;

/**
 * Optional parameters used when registering monitoring adapters.
 */
export interface MonitoringBootstrapOptions {
  readonly adapter?: MonitoringAdapter;
}

/**
 * Result payload describing the active monitoring adapter state.
 */
export interface MonitoringBootstrapResult {
  readonly adapter: MonitoringAdapter | null;
  readonly unregister: () => void;
}

/**
 * Initialise the monitoring layer by optionally registering a provided adapter.
 *
 * @param options - Optional monitoring configuration.
 * @returns Adapter information and a function to unregister the adapter.
 */
export function initMonitoring(
  options: MonitoringBootstrapOptions = {},
): MonitoringBootstrapResult {
  if (initialized) {
    return {
      adapter: getMonitoringAdapter(),
      unregister: unregisterMonitoringAdapter,
    };
  }

  let registeredAdapter: MonitoringAdapter | null = null;
  if (options.adapter) {
    registerMonitoringAdapter(options.adapter);
    registeredAdapter = options.adapter;
  }

  initialized = true;

  logger.info("Monitoring initialized", {
    active: hasMonitoringAdapter(),
  });

  return {
    adapter: registeredAdapter,
    unregister: unregisterMonitoringAdapter,
  };
}
