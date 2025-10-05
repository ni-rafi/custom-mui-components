# DataTable Component

A comprehensive, feature-rich table component for displaying and managing tabular data with sorting, filtering, pagination, and more.

## Features

- ✅ **Column Configuration** - Headers, accessors, widths, alignment, custom renderers
- ✅ **Sorting** - Click column headers to sort (asc/desc/none)
- ✅ **Row Selection** - Single or multiple selection with select all
- ✅ **Pagination** - Page size, current page, total pages
- ✅ **Search** - Global search across all columns
- ✅ **Bulk Actions** - Actions on selected rows
- ✅ **Row Actions** - Action menu per row (edit, delete, view)
- ✅ **Column Visibility** - Show/hide columns dynamically
- ✅ **Export** - CSV and JSON export
- ✅ **Mobile Responsive** - Card-based layout for small screens
- ✅ **Loading States** - Skeleton rows during data fetch
- ✅ **Empty State** - Customizable empty state
- ✅ **Theme Integration** - MUI styled components
- ✅ **Accessibility** - ARIA attributes, keyboard navigation

## Installation

```tsx
import { DataTable } from '@/components/data';
import type { Column } from '@/components/data';
```

## Basic Usage

```tsx
import { DataTable } from '@/components/data';
import type { Column } from '@/components/data';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const columns: Column<User>[] = [
  { id: 'id', label: 'ID', accessor: 'id', width: 80 },
  { id: 'name', label: 'Name', accessor: 'name' },
  { id: 'email', label: 'Email', accessor: 'email' },
  { id: 'role', label: 'Role', accessor: 'role' },
];

const users: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
];

function UsersTable() {
  return <DataTable columns={columns} data={users} />;
}
```

## Advanced Examples

### With Sorting

```tsx
import { useState } from 'react';
import { DataTable } from '@/components/data';
import type { SortConfig } from '@/components/data';

function SortableTable() {
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    columnId: 'name',
    direction: 'asc',
  });

  return (
    <DataTable
      columns={columns}
      data={users}
      sortConfig={sortConfig}
      onSortChange={setSortConfig}
    />
  );
}
```

### With Selection

```tsx
import { useState } from 'react';
import { DataTable } from '@/components/data';

function SelectableTable() {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  return (
    <DataTable
      columns={columns}
      data={users}
      selectionMode="multiple"
      selectedRows={selectedRows}
      onSelectionChange={setSelectedRows}
    />
  );
}
```

### With Pagination

```tsx
import { useState } from 'react';
import { DataTable } from '@/components/data';

function PaginatedTable() {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  return (
    <DataTable
      columns={columns}
      data={users}
      pagination={{
        page,
        pageSize,
        totalRows: 100,
      }}
      onPageChange={setPage}
      onPageSizeChange={setPageSize}
    />
  );
}
```

### With Search

```tsx
import { useState } from 'react';
import { DataTable, filterDataBySearch } from '@/components/data';

function SearchableTable() {
  const [searchValue, setSearchValue] = useState('');
  const filteredData = filterDataBySearch(users, columns, searchValue);

  return (
    <DataTable
      columns={columns}
      data={filteredData}
      searchValue={searchValue}
      onSearchChange={setSearchValue}
    />
  );
}
```

### With Row Actions

```tsx
import { DataTable } from '@/components/data';
import type { RowAction } from '@/components/data';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

function TableWithActions() {
  const rowActions: RowAction<User>[] = [
    {
      label: 'Edit',
      icon: <EditIcon />,
      onClick: (row) => console.log('Edit', row),
    },
    {
      label: 'Delete',
      icon: <DeleteIcon />,
      onClick: (row) => console.log('Delete', row),
      color: 'error',
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={users}
      rowActions={rowActions}
    />
  );
}
```

### With Bulk Actions

```tsx
import { useState } from 'react';
import { DataTable } from '@/components/data';
import type { BulkAction } from '@/components/data';
import DeleteIcon from '@mui/icons-material/Delete';

function TableWithBulkActions() {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  const bulkActions: BulkAction<User>[] = [
    {
      label: 'Delete Selected',
      icon: <DeleteIcon />,
      onClick: (rows, keys) => {
        console.log('Delete', rows);
        setSelectedRows([]);
      },
      color: 'error',
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={users}
      selectionMode="multiple"
      selectedRows={selectedRows}
      onSelectionChange={setSelectedRows}
      bulkActions={bulkActions}
    />
  );
}
```

### With Column Visibility

```tsx
import { useState } from 'react';
import { DataTable } from '@/components/data';

function TableWithColumnToggle() {
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);

  return (
    <DataTable
      columns={columns}
      data={users}
      enableColumnVisibility
      hiddenColumns={hiddenColumns}
      onColumnVisibilityChange={setHiddenColumns}
    />
  );
}
```

### With Export

```tsx
import { DataTable, exportToCSV, exportToJSON } from '@/components/data';
import type { ExportConfig } from '@/components/data';

function ExportableTable() {
  const handleExport = (config: ExportConfig) => {
    if (config.format === 'csv') {
      exportToCSV(users, columns, { ...config, filename: 'users' });
    } else {
      exportToJSON(users, columns, { ...config, filename: 'users' });
    }
  };

  return (
    <DataTable
      columns={columns}
      data={users}
      enableExport
      onExport={handleExport}
    />
  );
}
```

### Custom Cell Renderers

```tsx
import { DataTable } from '@/components/data';
import type { Column } from '@/components/data';
import { Chip } from '@mui/material';

const columns: Column<User>[] = [
  { id: 'id', label: 'ID', accessor: 'id' },
  { id: 'name', label: 'Name', accessor: 'name' },
  {
    id: 'role',
    label: 'Role',
    accessor: 'role',
    render: (value) => (
      <Chip
        label={value}
        color={value === 'Admin' ? 'primary' : 'default'}
        size="small"
      />
    ),
  },
];
```

### Complete Example

```tsx
import { useState } from 'react';
import { DataTable, filterDataBySearch, sortData } from '@/components/data';
import type { Column, SortConfig, BulkAction, RowAction, ToolbarAction } from '@/components/data';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
}

function CompleteTable() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [searchValue, setSearchValue] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig | undefined>();
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const columns: Column<User>[] = [
    { id: 'id', label: 'ID', accessor: 'id', width: 80 },
    { id: 'name', label: 'Name', accessor: 'name' },
    { id: 'email', label: 'Email', accessor: 'email' },
    { id: 'role', label: 'Role', accessor: 'role' },
    {
      id: 'status',
      label: 'Status',
      accessor: 'status',
      render: (value) => (
        <Chip
          label={value}
          color={value === 'active' ? 'success' : 'default'}
          size="small"
        />
      ),
    },
  ];

  // Filter and sort data
  let processedData = filterDataBySearch(users, columns, searchValue);
  if (sortConfig) {
    processedData = sortData(processedData, columns, sortConfig.columnId, sortConfig.direction);
  }

  // Pagination
  const paginatedData = processedData.slice(page * pageSize, (page + 1) * pageSize);

  const toolbarActions: ToolbarAction[] = [
    {
      label: 'Add User',
      icon: <AddIcon />,
      onClick: () => console.log('Add user'),
      color: 'primary',
    },
  ];

  const bulkActions: BulkAction<User>[] = [
    {
      label: 'Delete Selected',
      icon: <DeleteIcon />,
      onClick: (rows) => {
        console.log('Delete', rows);
        setSelectedRows([]);
      },
      color: 'error',
    },
  ];

  const rowActions: RowAction<User>[] = [
    {
      label: 'Edit',
      icon: <EditIcon />,
      onClick: (row) => console.log('Edit', row),
    },
    {
      label: 'Delete',
      icon: <DeleteIcon />,
      onClick: (row) => console.log('Delete', row),
      color: 'error',
    },
  ];

  return (
    <DataTable
      title="Users Management"
      columns={columns}
      data={paginatedData}
      loading={loading}
      // Selection
      selectionMode="multiple"
      selectedRows={selectedRows}
      onSelectionChange={setSelectedRows}
      // Sorting
      sortConfig={sortConfig}
      onSortChange={setSortConfig}
      // Pagination
      pagination={{
        page,
        pageSize,
        totalRows: processedData.length,
      }}
      onPageChange={setPage}
      onPageSizeChange={setPageSize}
      // Search
      searchValue={searchValue}
      onSearchChange={setSearchValue}
      // Actions
      toolbarActions={toolbarActions}
      bulkActions={bulkActions}
      rowActions={rowActions}
      // Column visibility
      enableColumnVisibility
      hiddenColumns={hiddenColumns}
      onColumnVisibilityChange={setHiddenColumns}
      // Export
      enableExport
      onExport={(config) => console.log('Export', config)}
      // Styling
      hoverable
      striped
      density="medium"
      bordered
      stickyHeader
    />
  );
}
```

## API Reference

### DataTable Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columns` | `Column<T>[]` | **Required** | Column definitions |
| `data` | `T[]` | **Required** | Table data rows |
| `rowKey` | `keyof T \| (row: T) => string \| number` | `'id'` | Unique key accessor for rows |
| `selectionMode` | `'none' \| 'single' \| 'multiple'` | `'none'` | Row selection mode |
| `selectedRows` | `(string \| number)[]` | `[]` | Selected row keys |
| `onSelectionChange` | `(keys: (string \| number)[]) => void` | - | Selection change handler |
| `sortConfig` | `SortConfig` | - | Sort configuration |
| `onSortChange` | `(config: SortConfig) => void` | - | Sort change handler |
| `pagination` | `PaginationConfig` | - | Pagination configuration |
| `onPageChange` | `(page: number) => void` | - | Page change handler |
| `onPageSizeChange` | `(pageSize: number) => void` | - | Page size change handler |
| `rowActions` | `RowAction<T>[]` | - | Row actions |
| `searchValue` | `string` | - | Global search value |
| `onSearchChange` | `(value: string) => void` | - | Search change handler |
| `toolbarActions` | `ToolbarAction[]` | - | Toolbar actions |
| `bulkActions` | `BulkAction<T>[]` | - | Bulk actions for selected rows |
| `title` | `string` | - | Toolbar title |
| `enableColumnVisibility` | `boolean` | `false` | Enable column visibility toggle |
| `hiddenColumns` | `string[]` | `[]` | Hidden column IDs |
| `onColumnVisibilityChange` | `(hiddenColumns: string[]) => void` | - | Column visibility change handler |
| `enableExport` | `boolean` | `false` | Enable export functionality |
| `onExport` | `(config: ExportConfig) => void` | - | Export handler |
| `loading` | `boolean` | `false` | Whether table is loading |
| `loadingRows` | `number` | `5` | Number of skeleton rows when loading |
| `emptyMessage` | `string` | `'No data available'` | Empty state message |
| `emptyState` | `ReactNode` | - | Custom empty state component |
| `onRowClick` | `(row: T, index: number) => void` | - | Row click handler |
| `hoverable` | `boolean` | `true` | Whether rows are hoverable |
| `striped` | `boolean` | `false` | Whether rows are striped |
| `density` | `'compact' \| 'medium' \| 'comfortable'` | `'medium'` | Table density |
| `bordered` | `boolean` | `true` | Whether to show table borders |
| `stickyHeader` | `boolean` | `false` | Whether to enable sticky header |
| `maxHeight` | `string \| number` | - | Maximum table height |
| `className` | `string` | - | Custom className |
| `testId` | `string` | `'data-table'` | Test ID |

### Column Type

```tsx
interface Column<T> {
  id: string;
  label: string;
  accessor: keyof T | ((row: T) => any);
  width?: string | number;
  minWidth?: string | number;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  render?: (value: any, row: T, index: number) => ReactNode;
  hidden?: boolean;
}
```

### Utility Functions

```tsx
// Filter data by search value
filterDataBySearch<T>(data: T[], columns: Column<T>[], searchValue: string): T[]

// Sort data
sortData<T>(data: T[], columns: Column<T>[], columnId: string, direction: 'asc' | 'desc' | null): T[]

// Export to CSV
exportToCSV<T>(data: T[], columns: Column<T>[], config: ExportConfig): void

// Export to JSON
exportToJSON<T>(data: T[], columns: Column<T>[], config: ExportConfig): void
```

## Best Practices

1. **Use TypeScript** - Define your data types for better type safety
2. **Memoize data** - Use `useMemo` for filtered/sorted data to avoid unnecessary recalculations
3. **Server-side operations** - For large datasets, implement server-side sorting, filtering, and pagination
4. **Custom renderers** - Use the `render` prop for complex cell content
5. **Accessibility** - The component includes ARIA attributes, but ensure your custom content is also accessible
6. **Mobile responsive** - The component automatically switches to card view on small screens
7. **Performance** - For very large datasets (10,000+ rows), consider virtual scrolling or server-side pagination

## Troubleshooting

### Table not rendering
- Ensure `columns` and `data` props are provided
- Check that column `accessor` keys match your data structure

### Sorting not working
- Provide `onSortChange` handler
- Ensure column is not marked as `sortable: false`

### Selection not working
- Set `selectionMode` to `'single'` or `'multiple'`
- Provide `onSelectionChange` handler

### Export not working
- Set `enableExport` to `true`
- Provide `onExport` handler
- Use utility functions `exportToCSV` or `exportToJSON`

## License

MIT
