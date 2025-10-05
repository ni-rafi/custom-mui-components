/**
 * Interactive gallery examples with prop controls.
 * These examples demonstrate components with real-time prop manipulation.
 */

import StarIcon from "@mui/icons-material/Star";

import { ActionButton, LoadingSpinner, ProgressBar } from "@/components";

import type { ComponentExample } from "../types";

export const interactiveExamples: ComponentExample[] = [
  // LoadingSpinner with interactive controls
  {
    id: "loading-spinner-interactive",
    name: "LoadingSpinner - Interactive",
    description: "Try different variants, sizes, and labels",
    render: (props) => (
      <LoadingSpinner
        variant={props.variant as "circular" | "dots" | "pulse" | "bars"}
        size={props.size as "small" | "medium" | "large"}
        label={props.label as string}
      />
    ),
    controls: [
      {
        name: "variant",
        label: "Variant",
        type: "select",
        defaultValue: "circular",
        options: [
          { value: "circular", label: "Circular" },
          { value: "dots", label: "Dots" },
          { value: "pulse", label: "Pulse" },
          { value: "bars", label: "Bars" },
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
        name: "label",
        label: "Label Text",
        type: "text",
        defaultValue: "Loading...",
      },
    ],
    code: '<LoadingSpinner variant="circular" size="medium" label="Loading..." />',
  },

  // ActionButton with interactive controls
  {
    id: "action-button-interactive",
    name: "ActionButton - Interactive",
    description:
      "Flexible button with action types (auto text/icon/color) or fully custom. Try all options!",
    render: (props) => (
      <ActionButton
        action={
          props.useAction
            ? (props.action as
                | "save"
                | "delete"
                | "cancel"
                | "submit"
                | "draft"
                | "send")
            : undefined
        }
        size={props.size as "small" | "medium" | "large"}
        loading={props.loading as boolean}
        disabled={props.disabled as boolean}
        hideIcon={props.hideIcon as boolean}
        startIcon={props.customIcon ? <StarIcon /> : undefined}
      >
        {props.customText ? (props.customText as string) : undefined}
      </ActionButton>
    ),
    controls: [
      {
        name: "useAction",
        label: "Use Action Type (auto text/icon/color)",
        type: "boolean",
        defaultValue: true,
      },
      {
        name: "action",
        label: "Action Type",
        type: "select",
        defaultValue: "save",
        options: [
          { value: "save", label: "Save (Primary + Save icon)" },
          { value: "delete", label: "Delete (Red + Delete icon)" },
          { value: "cancel", label: "Cancel (Outlined + Cancel icon)" },
          { value: "submit", label: "Submit (Primary + Check icon)" },
          { value: "draft", label: "Draft (Secondary + Drafts icon)" },
          { value: "send", label: "Send (Primary + Send icon)" },
        ],
      },
      {
        name: "customText",
        label: "Custom Text (overrides action text)",
        type: "text",
        defaultValue: "",
      },
      {
        name: "hideIcon",
        label: "Hide Icon",
        type: "boolean",
        defaultValue: false,
      },
      {
        name: "customIcon",
        label: "Use Custom Icon (Star)",
        type: "boolean",
        defaultValue: false,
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
        name: "loading",
        label: "Loading State",
        type: "boolean",
        defaultValue: false,
      },
      {
        name: "disabled",
        label: "Disabled",
        type: "boolean",
        defaultValue: false,
      },
    ],
    code: `// With action type (auto everything)
<ActionButton action="save" />

// Action with custom text
<ActionButton action="delete">Remove Item</ActionButton>

// Action without icon
<ActionButton action="save" hideIcon />

// Fully custom
<ActionButton startIcon={<StarIcon />}>
  Custom Button
</ActionButton>

// Just text, no action
<ActionButton>Click Me</ActionButton>`,
  },

  // ProgressBar with interactive controls
  {
    id: "progress-bar-interactive",
    name: "ProgressBar - Interactive",
    description: "Adjust progress value and customize appearance",
    render: (props) => (
      <ProgressBar
        value={props.value as number}
        showLabel={props.showLabel as boolean}
        label={props.customLabel as string}
        color={props.color as "primary" | "secondary" | "success" | "error"}
        size={props.size as "small" | "medium" | "large"}
      />
    ),
    controls: [
      {
        name: "value",
        label: "Progress Value",
        type: "slider",
        defaultValue: 50,
        min: 0,
        max: 100,
        step: 1,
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
          { value: "large", label: "Large" },
        ],
      },
      {
        name: "showLabel",
        label: "Show Label",
        type: "boolean",
        defaultValue: true,
      },
      {
        name: "customLabel",
        label: "Custom Label",
        type: "text",
        defaultValue: "",
      },
    ],
    code: '<ProgressBar value={75} showLabel color="primary" />',
  },
];
