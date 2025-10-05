/**
 * Gallery examples for common components.
 */

import { Button } from "@mui/material";

import { Avatar, AvatarGroup, Tooltip } from "@/components";

import type { ComponentExample } from "../types";

export const commonExamples: ComponentExample[] = [
  // Avatar Interactive
  {
    id: "avatar-interactive",
    name: "Avatar - Interactive",
    description:
      "Avatar with different sizes, status indicators, and short names",
    render: (props) => (
      <Avatar
        name={props.name as string}
        shortName={props.shortName as string}
        size={props.size as "small" | "medium" | "large" | "xlarge"}
        status={
          props.showStatus
            ? (props.status as "online" | "offline" | "busy" | "away")
            : undefined
        }
        variant={props.variant as "circular" | "rounded"}
      />
    ),
    controls: [
      {
        name: "name",
        label: "Name (for initials)",
        type: "text",
        defaultValue: "John Doe",
      },
      {
        name: "shortName",
        label: "Short Name (2-4 chars, overrides initials)",
        type: "text",
        defaultValue: "",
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
          { value: "xlarge", label: "X-Large" },
        ],
      },
      {
        name: "variant",
        label: "Variant",
        type: "select",
        defaultValue: "circular",
        options: [
          { value: "circular", label: "Circular" },
          { value: "rounded", label: "Rounded" },
        ],
      },
      {
        name: "showStatus",
        label: "Show Status",
        type: "boolean",
        defaultValue: false,
      },
      {
        name: "status",
        label: "Status",
        type: "select",
        defaultValue: "online",
        options: [
          { value: "online", label: "Online" },
          { value: "offline", label: "Offline" },
          { value: "busy", label: "Busy" },
          { value: "away", label: "Away" },
        ],
      },
    ],
    code: '<Avatar name="John Doe" shortName="JOHN" size="medium" status="online" />',
  },

  // AvatarGroup
  {
    id: "avatar-group",
    name: "AvatarGroup - Interactive",
    description: "Group of avatars with overflow and tooltip support",
    render: (props) => {
      const avatars = [
        { name: "Alice Johnson", shortName: "ALJO" },
        { name: "Bob Smith", shortName: "BOBS" },
        { name: "Charlie Brown", shortName: "CHBR" },
        { name: "Diana Prince", shortName: "DIPR" },
        { name: "Eve Anderson", shortName: "EVAN" },
        { name: "Frank Miller" },
        { name: "Grace Lee", shortName: "GRL" },
      ];
      return (
        <AvatarGroup
          max={props.max as number}
          avatars={avatars}
          showTooltip={props.showTooltip as boolean}
        />
      );
    },
    controls: [
      {
        name: "max",
        label: "Max Visible",
        type: "slider",
        defaultValue: 3,
        min: 1,
        max: 7,
        step: 1,
      },
      {
        name: "showTooltip",
        label: "Show Tooltip (hover to see all members)",
        type: "boolean",
        defaultValue: true,
      },
    ],
    code: `<AvatarGroup 
  max={3} 
  showTooltip={true}
  avatars={[
    { name: 'Alice Johnson', shortName: 'ALJO' },
    { name: 'Bob Smith', shortName: 'BOBS' },
    { name: 'Charlie Brown', shortName: 'CHBR' },
  ]} 
/>`,
  },

  // Tooltip Interactive
  {
    id: "tooltip-interactive",
    name: "Tooltip - Interactive",
    description: "Tooltip with different placements and options",
    render: (props) => (
      <Tooltip
        title={props.title as string}
        placement={props.placement as "top" | "bottom" | "left" | "right"}
        arrow={props.arrow as boolean}
      >
        <Button variant="contained">Hover Me</Button>
      </Tooltip>
    ),
    controls: [
      {
        name: "title",
        label: "Tooltip Text",
        type: "text",
        defaultValue: "This is a helpful tooltip",
      },
      {
        name: "placement",
        label: "Placement",
        type: "select",
        defaultValue: "top",
        options: [
          { value: "top", label: "Top" },
          { value: "bottom", label: "Bottom" },
          { value: "left", label: "Left" },
          { value: "right", label: "Right" },
        ],
      },
      {
        name: "arrow",
        label: "Show Arrow",
        type: "boolean",
        defaultValue: true,
      },
    ],
    code: '<Tooltip title="Helpful text" placement="top" arrow><Button>Hover Me</Button></Tooltip>',
  },
];
