/**
 * Gallery examples for navigation components.
 */

import HomeIcon from "@mui/icons-material/Home";
import SettingsIcon from "@mui/icons-material/Settings";

import { Breadcrumbs } from "@/components";

import type { ComponentExample } from "../types";

export const navigationExamples: ComponentExample[] = [
  // Breadcrumbs Interactive
  {
    id: "breadcrumbs-interactive",
    name: "Breadcrumbs - Interactive",
    description: "Dynamic navigation trail",
    render: (props) => (
      <Breadcrumbs
        items={[
          {
            id: "home",
            label: "Home",
            path: "/",
            icon: props.showIcons ? HomeIcon : undefined,
          },
          { id: "dashboard", label: "Dashboard", path: "/dashboard" },
          {
            id: "settings",
            label: "Settings",
            path: "/dashboard/settings",
            icon: props.showIcons ? SettingsIcon : undefined,
          },
        ]}
        maxItems={props.maxItems as number}
      />
    ),
    controls: [
      {
        name: "maxItems",
        label: "Max Items",
        type: "slider",
        defaultValue: 8,
        min: 2,
        max: 10,
        step: 1,
      },
      {
        name: "showIcons",
        label: "Show Icons",
        type: "boolean",
        defaultValue: false,
      },
    ],
    code: `<Breadcrumbs
  items={[
    { id: 'home', label: 'Home', path: '/' },
    { id: 'dashboard', label: 'Dashboard', path: '/dashboard' }
  ]}
/>`,
  },
];
