/**
 * Gallery examples for form components.
 */

import EmailIcon from "@mui/icons-material/Email";

import {
  Checkbox,
  InputField,
  RadioGroup,
  Select,
  TextArea,
} from "@/components";

import type { ComponentExample } from "../types";

export const formsExamples: ComponentExample[] = [
  // InputField Interactive
  {
    id: "input-field-interactive",
    name: "InputField - Interactive",
    description: "Try different input types, sizes, and states",
    render: (props) => (
      <InputField
        label={props.label as string}
        type={props.type as "text" | "email" | "password" | "number"}
        placeholder={props.placeholder as string}
        size={props.size as "small" | "medium"}
        required={props.required as boolean}
        disabled={props.disabled as boolean}
        error={props.showError ? "This field has an error" : undefined}
        helperText={props.helperText as string}
        startAdornment={props.showIcon ? <EmailIcon /> : undefined}
      />
    ),
    controls: [
      {
        name: "label",
        label: "Label",
        type: "text",
        defaultValue: "Email Address",
      },
      {
        name: "type",
        label: "Input Type",
        type: "select",
        defaultValue: "email",
        options: [
          { value: "text", label: "Text" },
          { value: "email", label: "Email" },
          { value: "password", label: "Password" },
          { value: "number", label: "Number" },
        ],
      },
      {
        name: "placeholder",
        label: "Placeholder",
        type: "text",
        defaultValue: "you@example.com",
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
        name: "helperText",
        label: "Helper Text",
        type: "text",
        defaultValue: "We will never share your email",
      },
      {
        name: "required",
        label: "Required",
        type: "boolean",
        defaultValue: false,
      },
      {
        name: "disabled",
        label: "Disabled",
        type: "boolean",
        defaultValue: false,
      },
      {
        name: "showError",
        label: "Show Error",
        type: "boolean",
        defaultValue: false,
      },
      {
        name: "showIcon",
        label: "Show Icon",
        type: "boolean",
        defaultValue: false,
      },
    ],
    code: '<InputField label="Email Address" type="email" placeholder="you@example.com" />',
  },

  // TextArea Interactive
  {
    id: "textarea-interactive",
    name: "TextArea - Interactive",
    description: "Multi-line text input with character count",
    render: (props) => (
      <TextArea
        label={props.label as string}
        placeholder={props.placeholder as string}
        rows={props.rows as number}
        maxLength={props.maxLength as number}
        showCharCount={props.showCharCount as boolean}
        disabled={props.disabled as boolean}
        helperText={props.helperText as string}
      />
    ),
    controls: [
      {
        name: "label",
        label: "Label",
        type: "text",
        defaultValue: "Description",
      },
      {
        name: "placeholder",
        label: "Placeholder",
        type: "text",
        defaultValue: "Enter your description...",
      },
      {
        name: "rows",
        label: "Rows",
        type: "slider",
        defaultValue: 4,
        min: 2,
        max: 10,
        step: 1,
      },
      {
        name: "maxLength",
        label: "Max Length",
        type: "slider",
        defaultValue: 500,
        min: 100,
        max: 1000,
        step: 100,
      },
      {
        name: "helperText",
        label: "Helper Text",
        type: "text",
        defaultValue: "Tell us about yourself",
      },
      {
        name: "showCharCount",
        label: "Show Character Count",
        type: "boolean",
        defaultValue: true,
      },
      {
        name: "disabled",
        label: "Disabled",
        type: "boolean",
        defaultValue: false,
      },
    ],
    code: '<TextArea label="Description" rows={4} maxLength={500} showCharCount />',
  },

  // Select Interactive
  {
    id: "select-interactive",
    name: "Select - Interactive",
    description: "Dropdown selection with options",
    render: (props) => (
      <Select
        label={props.label as string}
        placeholder={props.placeholder as string}
        size={props.size as "small" | "medium"}
        required={props.required as boolean}
        disabled={props.disabled as boolean}
        options={[
          { value: "us", label: "United States" },
          { value: "uk", label: "United Kingdom" },
          { value: "ca", label: "Canada" },
          { value: "au", label: "Australia" },
        ]}
      />
    ),
    controls: [
      {
        name: "label",
        label: "Label",
        type: "text",
        defaultValue: "Country",
      },
      {
        name: "placeholder",
        label: "Placeholder",
        type: "text",
        defaultValue: "Select a country",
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
        name: "required",
        label: "Required",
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
    code: '<Select label="Country" options={[...]} placeholder="Select a country" />',
  },

  // Checkbox Interactive
  {
    id: "checkbox-interactive",
    name: "Checkbox - Interactive",
    description: "Boolean selection with colors",
    render: (props) => (
      <Checkbox
        label={props.label as string}
        color={
          props.color as
            | "primary"
            | "secondary"
            | "error"
            | "warning"
            | "info"
            | "success"
        }
        size={props.size as "small" | "medium"}
        disabled={props.disabled as boolean}
        helperText={props.helperText as string}
      />
    ),
    controls: [
      {
        name: "label",
        label: "Label",
        type: "text",
        defaultValue: "Accept terms and conditions",
      },
      {
        name: "color",
        label: "Color",
        type: "select",
        defaultValue: "primary",
        options: [
          { value: "primary", label: "Primary" },
          { value: "secondary", label: "Secondary" },
          { value: "error", label: "Error" },
          { value: "warning", label: "Warning" },
          { value: "info", label: "Info" },
          { value: "success", label: "Success" },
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
        name: "helperText",
        label: "Helper Text",
        type: "text",
        defaultValue: "You must accept to continue",
      },
      {
        name: "disabled",
        label: "Disabled",
        type: "boolean",
        defaultValue: false,
      },
    ],
    code: '<Checkbox label="Accept terms and conditions" color="primary" />',
  },

  // RadioGroup Interactive
  {
    id: "radiogroup-interactive",
    name: "RadioGroup - Interactive",
    description: "Custom square design radio selection",
    render: (props) => (
      <RadioGroup
        label={props.label as string}
        direction={props.direction as "row" | "column"}
        options={[
          {
            value: "basic",
            label: "Basic Plan",
            description: "$9/month - Perfect for individuals",
          },
          {
            value: "pro",
            label: "Pro Plan",
            description: "$29/month - For professionals",
          },
          {
            value: "enterprise",
            label: "Enterprise",
            description: "Custom pricing",
          },
        ]}
      />
    ),
    controls: [
      {
        name: "label",
        label: "Label",
        type: "text",
        defaultValue: "Choose a plan",
      },
      {
        name: "direction",
        label: "Direction",
        type: "select",
        defaultValue: "column",
        options: [
          { value: "row", label: "Row" },
          { value: "column", label: "Column" },
        ],
      },
    ],
    code: '<RadioGroup label="Choose a plan" options={[...]} direction="column" />',
  },
];
