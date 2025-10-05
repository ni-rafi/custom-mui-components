/**
 * Gallery examples for data presentation components.
 */

import { DataTable } from "@/components/data";

import type { ComponentExample } from "../types";

// Sample data for the table
interface UserData {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

const sampleUsers: UserData[] = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    role: "User",
    status: "Active",
  },
  {
    id: 3,
    name: "Charlie Brown",
    email: "charlie@example.com",
    role: "Editor",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Diana Prince",
    email: "diana@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 5,
    name: "Eve Anderson",
    email: "eve@example.com",
    role: "User",
    status: "Active",
  },
];

const columns = [
  { id: "name", label: "Name", accessor: "name" as const, sortable: true },
  { id: "email", label: "Email", accessor: "email" as const, sortable: true },
  { id: "role", label: "Role", accessor: "role" as const, sortable: true },
  {
    id: "status",
    label: "Status",
    accessor: "status" as const,
    sortable: true,
  },
];

export const dataExamples: ComponentExample[] = [
  {
    id: "datatable-basic",
    name: "DataTable - Interactive",
    description: "Data table with sorting, filtering, and pagination",
    render: (props) => (
      <DataTable
        columns={columns}
        data={sampleUsers}
        pagination={{
          page: 0,
          pageSize: props.pageSize as number,
          totalRows: sampleUsers.length,
        }}
        selectionMode={props.enableSelection ? "multiple" : "none"}
      />
    ),
    controls: [
      {
        name: "pageSize",
        label: "Page Size",
        type: "slider",
        defaultValue: 5,
        min: 3,
        max: 10,
        step: 1,
      },
      {
        name: "enableSelection",
        label: "Enable Selection",
        type: "boolean",
        defaultValue: true,
      },
    ],
    code: `<DataTable
  columns={columns}
  data={data}
  pagination={{
    page: 0,
    pageSize: 5,
    totalRows: data.length,
  }}
  selectionMode="multiple"
/>`,
  },
];
