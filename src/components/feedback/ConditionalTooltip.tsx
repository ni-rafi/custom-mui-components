/**
 * Conditional tooltip component that only renders a tooltip when a condition is met.
 *
 * This component wraps children with a Material-UI Tooltip only when the `show` prop is true.
 * When `show` is false, it renders the children directly without the tooltip wrapper.
 *
 * @example
 * ```tsx
 * <ConditionalTooltip show={collapsed} title="Dashboard">
 *   <Button>Home</Button>
 * </ConditionalTooltip>
 * ```
 */

import type { TooltipProps } from "@mui/material";
import { Tooltip } from "@mui/material";
import type { ReactElement } from "react";

export interface ConditionalTooltipProps {
  /** Whether to show the tooltip */
  show: boolean;
  /** Tooltip content */
  title: string;
  /** Element to wrap with tooltip */
  children: ReactElement;
  /** Tooltip placement */
  placement?: TooltipProps["placement"];
  /** Whether to show arrow */
  arrow?: boolean;
  /** Additional tooltip props */
  tooltipProps?: Partial<Omit<TooltipProps, "title" | "children">>;
}

/**
 * Conditionally wraps children with a tooltip based on the `show` prop.
 *
 * @param props - Component props.
 * @returns Tooltip-wrapped or unwrapped children.
 */
export function ConditionalTooltip({
  show,
  title,
  children,
  placement = "right",
  arrow = true,
  tooltipProps,
}: ConditionalTooltipProps): ReactElement {
  if (!show) {
    return children;
  }

  return (
    <Tooltip
      title={title}
      placement={placement}
      arrow={arrow}
      {...tooltipProps}
    >
      {children}
    </Tooltip>
  );
}
