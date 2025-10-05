/**
 * Custom hook for ActionButton component logic.
 */

import type React from "react";
import { useMemo } from "react";

import type { ButtonAction, ButtonVariant } from "./types";

interface UseActionButtonProps {
  variant?: ButtonVariant;
  action?: ButtonAction;
  loading?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
  loadingText?: string;
}

interface UseActionButtonReturn {
  computedVariant: ButtonVariant;
  isDisabled: boolean;
  isInteractive: boolean;
  displayText: React.ReactNode;
  defaultLabel: string | undefined;
  defaultLoadingText: string | undefined;
  iconName: string | undefined;
}

/**
 * Maps semantic actions to appropriate button variants.
 */
const actionVariantMap: Record<ButtonAction, ButtonVariant> = {
  submit: "primary",
  save: "primary",
  confirm: "primary",
  create: "primary",
  update: "primary",
  send: "primary",
  delete: "danger",
  cancel: "outlined",
  draft: "secondary",
  edit: "secondary",
};

/**
 * Maps action types to their default labels.
 */
const actionLabelMap: Record<ButtonAction, string> = {
  submit: "Submit",
  save: "Save",
  delete: "Delete",
  cancel: "Cancel",
  confirm: "Confirm",
  draft: "Save Draft",
  send: "Send",
  edit: "Edit",
  create: "Create",
  update: "Update",
};

/**
 * Maps action types to their loading text.
 */
const actionLoadingTextMap: Record<ButtonAction, string> = {
  submit: "Submitting...",
  save: "Saving...",
  delete: "Deleting...",
  cancel: "Cancelling...",
  confirm: "Confirming...",
  draft: "Saving Draft...",
  send: "Sending...",
  edit: "Updating...",
  create: "Creating...",
  update: "Updating...",
};

/**
 * Maps action types to their icon names.
 */
const actionIconNameMap: Record<ButtonAction, string> = {
  submit: "CheckCircle",
  save: "Save",
  delete: "Delete",
  cancel: "Cancel",
  confirm: "CheckCircle",
  draft: "Drafts",
  send: "Send",
  edit: "Edit",
  create: "Create",
  update: "Edit",
};

/**
 * Hook to manage button state and computed properties.
 *
 * @param props - Button configuration.
 * @returns Computed button properties.
 */
export function useActionButton({
  variant,
  action,
  loading = false,
  disabled = false,
  children,
  loadingText,
}: UseActionButtonProps): UseActionButtonReturn {
  // Compute variant based on action or explicit variant
  const computedVariant = useMemo(() => {
    if (variant) return variant;
    if (action) return actionVariantMap[action];
    return "primary";
  }, [variant, action]);

  // Determine if button is disabled
  const isDisabled = useMemo(() => {
    return disabled || loading;
  }, [disabled, loading]);

  // Determine if button is interactive
  const isInteractive = useMemo(() => {
    return !isDisabled;
  }, [isDisabled]);

  // Get default label from action
  const defaultLabel = useMemo(() => {
    return action ? actionLabelMap[action] : undefined;
  }, [action]);

  // Get default loading text from action
  const defaultLoadingText = useMemo(() => {
    return action ? actionLoadingTextMap[action] : undefined;
  }, [action]);

  // Get icon name from action
  const iconName = useMemo(() => {
    return action ? actionIconNameMap[action] : undefined;
  }, [action]);

  // Compute display text
  const displayText = useMemo(() => {
    if (loading) {
      if (loadingText) return loadingText;
      if (defaultLoadingText) return defaultLoadingText;
      return typeof children === "string" ? `${children}...` : "Loading...";
    }
    if (children) return children;
    if (defaultLabel) return defaultLabel;
    return "Button";
  }, [loading, loadingText, defaultLoadingText, children, defaultLabel]);

  return {
    computedVariant,
    isDisabled,
    isInteractive,
    displayText,
    defaultLabel,
    defaultLoadingText,
    iconName,
  };
}
