/**
 * Menu configuration for OBE Result Processing System.
 */

import AssessmentIcon from "@mui/icons-material/Assessment";
import AssignmentIcon from "@mui/icons-material/Assignment";
import BarChartIcon from "@mui/icons-material/BarChart";
import DashboardIcon from "@mui/icons-material/Dashboard";
import DescriptionIcon from "@mui/icons-material/Description";
import GradingIcon from "@mui/icons-material/Grading";
import GroupIcon from "@mui/icons-material/Group";
import NotificationsIcon from "@mui/icons-material/Notifications";
import PeopleIcon from "@mui/icons-material/People";
import SchoolIcon from "@mui/icons-material/School";
import SettingsIcon from "@mui/icons-material/Settings";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

import type { MenuItem, MenuSection } from "./types";

/**
 * Main navigation menu items for the OBE system.
 */
export const mainMenuItems: MenuItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: DashboardIcon,
    path: "/dashboard",
    children: [
      {
        id: "dashboard-activity",
        label: "Activity",
        path: "/dashboard/activity",
      },
      {
        id: "dashboard-traffic",
        label: "Traffic",
        path: "/dashboard/traffic",
      },
      {
        id: "dashboard-statistics",
        label: "Statistic",
        path: "/dashboard/statistics",
      },
    ],
  },
  {
    id: "results",
    label: "Results",
    icon: AssessmentIcon,
    path: "/results",
    children: [
      {
        id: "results-entry",
        label: "Result Entry",
        path: "/results/entry",
        requiredPermissions: ["results:create", "results:update"],
      },
      {
        id: "results-view",
        label: "View Results",
        path: "/results/view",
        requiredPermissions: ["results:read"],
      },
      {
        id: "results-approve",
        label: "Approve Results",
        path: "/results/approve",
        requiredPermissions: ["results:approve"],
        requiredRoles: ["admin", "examiner"],
      },
      {
        id: "results-publish",
        label: "Publish Results",
        path: "/results/publish",
        requiredPermissions: ["results:publish"],
        requiredRoles: ["admin"],
      },
    ],
  },
  {
    id: "grades",
    label: "Grade Processing",
    icon: GradingIcon,
    path: "/grades",
    children: [
      {
        id: "grade-calculation",
        label: "Calculate Grades",
        path: "/grades/calculate",
      },
      {
        id: "grade-distribution",
        label: "Grade Distribution",
        path: "/grades/distribution",
      },
    ],
  },
  {
    id: "notifications",
    label: "Notification",
    icon: NotificationsIcon,
    path: "/notifications",
    badge: 3,
    badgeColor: "error",
  },
];

/**
 * Examination committee menu items.
 */
export const examinationMenuItems: MenuItem[] = [
  {
    id: "exam-committee",
    label: "Committee",
    icon: GroupIcon,
    path: "/examination/committee",
    children: [
      {
        id: "committee-members",
        label: "Members",
        path: "/examination/committee/members",
        requiredPermissions: ["committee:read"],
      },
      {
        id: "committee-meetings",
        label: "Meetings",
        path: "/examination/committee/meetings",
        requiredPermissions: ["committee:read"],
      },
      {
        id: "committee-decisions",
        label: "Decisions",
        path: "/examination/committee/decisions",
        requiredPermissions: ["committee:read"],
      },
    ],
  },
  {
    id: "exam-schedule",
    label: "Exam Schedule",
    icon: AssignmentIcon,
    path: "/examination/schedule",
  },
];

/**
 * Course evaluation menu items.
 */
export const evaluationMenuItems: MenuItem[] = [
  {
    id: "evaluations",
    label: "Evaluations",
    icon: SchoolIcon,
    path: "/evaluations",
    children: [
      {
        id: "evaluation-create",
        label: "Create Evaluation",
        path: "/evaluations/create",
        requiredPermissions: ["evaluation:create"],
      },
      {
        id: "evaluation-responses",
        label: "View Responses",
        path: "/evaluations/responses",
        requiredPermissions: ["evaluation:read"],
      },
      {
        id: "evaluation-reports",
        label: "Reports",
        path: "/evaluations/reports",
        requiredPermissions: ["evaluation:read"],
      },
    ],
  },
  {
    id: "obe-assessment",
    label: "OBE Assessment",
    icon: BarChartIcon,
    path: "/obe",
    children: [
      {
        id: "obe-mapping",
        label: "CO-PO Mapping",
        path: "/obe/mapping",
      },
      {
        id: "obe-attainment",
        label: "Attainment Analysis",
        path: "/obe/attainment",
      },
      {
        id: "obe-reports",
        label: "OBE Reports",
        path: "/obe/reports",
      },
    ],
  },
];

/**
 * User management menu items.
 */
export const userManagementMenuItems: MenuItem[] = [
  {
    id: "users",
    label: "Users",
    icon: PeopleIcon,
    path: "/users",
    requiredRoles: ["admin"],
    children: [
      {
        id: "users-list",
        label: "All Users",
        path: "/users/list",
      },
      {
        id: "users-create",
        label: "Add User",
        path: "/users/create",
        requiredPermissions: ["users:create"],
      },
      {
        id: "users-roles",
        label: "Roles & Permissions",
        path: "/users/roles",
        requiredPermissions: ["roles:manage"],
      },
    ],
  },
];

/**
 * System settings menu items.
 */
export const systemMenuItems: MenuItem[] = [
  {
    id: "settings",
    label: "Settings",
    icon: SettingsIcon,
    path: "/settings",
    requiredRoles: ["admin"],
    children: [
      {
        id: "settings-general",
        label: "General",
        path: "/settings/general",
      },
      {
        id: "settings-security",
        label: "Security",
        path: "/settings/security",
      },
      {
        id: "settings-notifications",
        label: "Notifications",
        path: "/settings/notifications",
      },
    ],
  },
  {
    id: "transcripts",
    label: "Transcripts",
    icon: DescriptionIcon,
    path: "/transcripts",
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: TrendingUpIcon,
    path: "/analytics",
  },
];

/**
 * All menu sections for the sidebar.
 */
export const menuSections: MenuSection[] = [
  {
    id: "main",
    label: "MAIN",
    items: mainMenuItems,
  },
  {
    id: "examination",
    label: "EXAMINATION",
    items: examinationMenuItems,
  },
  {
    id: "evaluation",
    label: "COURSE EVALUATION",
    items: evaluationMenuItems,
  },
  {
    id: "management",
    label: "USER MANAGEMENT",
    items: userManagementMenuItems,
  },
  {
    id: "system",
    label: "SYSTEM",
    items: systemMenuItems,
  },
];
