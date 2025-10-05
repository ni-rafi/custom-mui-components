/**
 * Enhanced Tooltip component with rich content and popover mode support.
 */

import { Popover, styled, Tooltip as MuiTooltip } from "@mui/material";
import type React from "react";
import { cloneElement, useState } from "react";

import type { EnhancedTooltipProps } from "./types";
import { useTooltip } from "./useTooltip";

// Styled tooltip with custom max width
const StyledTooltip = styled(MuiTooltip, {
  shouldForwardProp: (prop) => prop !== "maxWidth",
})<{ maxWidth?: number | string }>(({ maxWidth }) => ({
  ...(maxWidth && {
    "& .MuiTooltip-tooltip": {
      maxWidth,
    },
  }),
}));

// Styled popover content
const PopoverContent = styled("div")(({ theme }) => ({
  padding: theme.spacing(2),
  maxWidth: 400,
}));

/**
 * Enhanced Tooltip component with support for rich content and popover mode.
 *
 * @param props - Tooltip configuration.
 * @returns Rendered tooltip component.
 */
export function Tooltip({
  title,
  children,
  variant = "tooltip",
  placement = "top",
  arrow = true,
  open,
  onOpenChange,
  enterDelay = 200,
  leaveDelay = 0,
  disabled = false,
  followCursor = false,
  className,
  testId = "tooltip",
  anchorOrigin,
  transformOrigin,
  maxWidth,
  interactive = false,
}: EnhancedTooltipProps) {
  const { isOpen, handleOpen, handleClose } = useTooltip({
    open,
    onOpenChange,
    disabled,
  });

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  // Tooltip variant
  if (variant === "tooltip") {
    return (
      <StyledTooltip
        title={title}
        placement={placement}
        arrow={arrow}
        open={disabled ? false : isOpen}
        onOpen={handleOpen}
        onClose={handleClose}
        enterDelay={enterDelay}
        leaveDelay={leaveDelay}
        followCursor={followCursor}
        className={className}
        maxWidth={maxWidth}
        disableInteractive={!interactive}
        data-testid={testId}
      >
        {children}
      </StyledTooltip>
    );
  }

  // Popover variant
  const handleClick = (event: React.MouseEvent<HTMLElement>): void => {
    if (disabled) return;
    setAnchorEl(event.currentTarget);
    handleOpen();
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
    handleClose();
  };

  return (
    <>
      {cloneElement(children, {
        onClick: handleClick,
        "data-testid": `${testId}-trigger`,
      } as Partial<React.HTMLAttributes<HTMLElement>>)}
      <Popover
        open={isOpen && !disabled}
        anchorEl={anchorEl}
        onClose={handlePopoverClose}
        anchorOrigin={
          anchorOrigin ?? {
            vertical: "bottom",
            horizontal: "left",
          }
        }
        transformOrigin={
          transformOrigin ?? {
            vertical: "top",
            horizontal: "left",
          }
        }
        className={className}
        data-testid={`${testId}-popover`}
      >
        <PopoverContent style={{ maxWidth }}>{title}</PopoverContent>
      </Popover>
    </>
  );
}
