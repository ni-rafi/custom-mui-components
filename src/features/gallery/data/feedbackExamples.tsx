/**
 * Gallery examples for feedback components.
 */

import {
  AlertBanner,
  Badge,
  Chip,
  LoadingSkeleton,
  LoadingSpinner,
  ProgressBar,
} from "@/components";

import type { ComponentExample } from "../types";

export const feedbackExamples: ComponentExample[] = [
  {
    id: "loading-spinner-circular",
    name: "LoadingSpinner - Circular",
    description: "Default circular spinner variant",
    render: () => <LoadingSpinner variant="circular" size="medium" />,
    code: '<LoadingSpinner variant="circular" size="medium" />',
  },
  {
    id: "loading-spinner-dots",
    name: "LoadingSpinner - Dots",
    description: "Animated dots spinner",
    render: () => (
      <LoadingSpinner variant="dots" size="medium" label="Loading data..." />
    ),
    code: '<LoadingSpinner variant="dots" size="medium" label="Loading data..." />',
  },
  {
    id: "loading-spinner-pulse",
    name: "LoadingSpinner - Pulse",
    description: "Pulsing animation spinner",
    render: () => <LoadingSpinner variant="pulse" size="medium" />,
    code: '<LoadingSpinner variant="pulse" size="medium" />',
  },
  {
    id: "loading-spinner-bars",
    name: "LoadingSpinner - Bars",
    description: "Animated bars spinner",
    render: () => <LoadingSpinner variant="bars" size="medium" />,
    code: '<LoadingSpinner variant="bars" size="medium" />',
  },
  {
    id: "alert-banner-success",
    name: "AlertBanner - Success",
    description: "Success alert with dismissible option",
    render: () => (
      <AlertBanner
        severity="success"
        message="Your changes have been saved successfully!"
        dismissible
      />
    ),
    code: '<AlertBanner severity="success" message="Your changes have been saved!" dismissible />',
  },
  {
    id: "alert-banner-error",
    name: "AlertBanner - Error",
    description: "Error alert",
    render: () => (
      <AlertBanner
        severity="error"
        message="An error occurred. Please try again."
      />
    ),
    code: '<AlertBanner severity="error" message="An error occurred." />',
  },
  {
    id: "loading-skeleton-text",
    name: "LoadingSkeleton - Text",
    description: "Text skeleton loader",
    render: () => <LoadingSkeleton variant="text" width={200} />,
    code: '<LoadingSkeleton variant="text" width={200} />',
  },
  {
    id: "progress-bar-determinate",
    name: "ProgressBar - Determinate",
    description: "Progress bar with percentage",
    render: () => <ProgressBar value={75} showLabel />,
    code: "<ProgressBar value={75} showLabel />",
  },
  {
    id: "badge-interactive",
    name: "Badge - Interactive",
    description: "Status badges with different colors and sizes",
    render: (props) => (
      <Badge
        content={props.content as string}
        color={
          props.color as
            | "primary"
            | "secondary"
            | "success"
            | "error"
            | "warning"
            | "info"
        }
        size={props.size as "small" | "medium" | "large"}
        variant={props.variant as "standard" | "dot"}
      />
    ),
    controls: [
      {
        name: "content",
        label: "Content",
        type: "text",
        defaultValue: "5",
      },
      {
        name: "color",
        label: "Color",
        type: "select",
        defaultValue: "primary",
        options: [
          { value: "primary", label: "Primary" },
          { value: "secondary", label: "Secondary" },
          { value: "success", label: "Success" },
          { value: "error", label: "Error" },
          { value: "warning", label: "Warning" },
          { value: "info", label: "Info" },
        ],
      },
      {
        name: "size",
        label: "Size",
        type: "select",
        defaultValue: "medium",
        options: [
          { value: "small", label: "Small" },
          { value: "medium", label: "Medium" },
          { value: "large", label: "Large" },
        ],
      },
      {
        name: "variant",
        label: "Variant",
        type: "select",
        defaultValue: "standard",
        options: [
          { value: "standard", label: "Standard" },
          { value: "dot", label: "Dot" },
        ],
      },
    ],
    code: '<Badge content="5" color="primary" size="medium" />',
  },
  {
    id: "chip-interactive",
    name: "Chip - Interactive",
    description: "Chips for tags and filters",
    render: (props) => (
      <Chip
        label={props.label as string}
        color={props.color as "primary" | "secondary" | "success" | "error"}
        size={props.size as "small" | "medium"}
        variant={props.variant as "filled" | "outlined"}
        onDelete={
          props.deletable
            ? () => {
                // Delete handler
              }
            : undefined
        }
      />
    ),
    controls: [
      {
        name: "label",
        label: "Label",
        type: "text",
        defaultValue: "Chip Label",
      },
      {
        name: "color",
        label: "Color",
        type: "select",
        defaultValue: "primary",
        options: [
          { value: "primary", label: "Primary" },
          { value: "secondary", label: "Secondary" },
          { value: "success", label: "Success" },
          { value: "error", label: "Error" },
        ],
      },
      {
        name: "size",
        label: "Size",
        type: "select",
        defaultValue: "medium",
        options: [
          { value: "small", label: "Small" },
          { value: "medium", label: "Medium" },
        ],
      },
      {
        name: "variant",
        label: "Variant",
        type: "select",
        defaultValue: "filled",
        options: [
          { value: "filled", label: "Filled" },
          { value: "outlined", label: "Outlined" },
        ],
      },
      {
        name: "deletable",
        label: "Deletable",
        type: "boolean",
        defaultValue: false,
      },
    ],
    code: '<Chip label="Chip Label" color="primary" onDelete={() => {}} />',
  },
];
