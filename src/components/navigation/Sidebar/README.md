# Sidebar Navigation Component

A professional sidebar navigation component for the OBE Result Processing System, designed to match the provided Figma mockups with dark/light theme support.

## Features

✅ **User Profile Section** - Displays user avatar, name, and role at the top  
✅ **Collapsible Sidebar** - Smooth animations when expanding/collapsing  
✅ **Nested Menu Items** - Support for multi-level navigation with expand/collapse  
✅ **Badge Support** - Show notification counts and status indicators  
✅ **Messages Section** - Display contacts with online status indicators  
✅ **Call-to-Action Button** - "Add New Task" button with custom styling  
✅ **Dark/Light Theme** - Automatically adapts to MUI theme mode  
✅ **Type-Safe** - Full TypeScript support with comprehensive interfaces  
✅ **Testable** - Comprehensive test coverage with Vitest  
✅ **Permission-Based** - Support for role and permission filtering  

## Design Reference

The component follows the design from the provided Figma mockups:
- Dark brown theme (#2D1B1B background)
- Light peach theme for light mode
- Smooth hover and active states
- Rounded corners and modern spacing
- Avatar badges for online status

## Usage

### Basic Implementation

```tsx
import { Sidebar, menuSections } from '@/components/navigation';
import type { UserProfile, MessageContact } from '@/components/navigation';

const user: UserProfile = {
  name: 'Andrew Smith',
  role: 'Product Designer',
  initials: 'AS',
  avatarUrl: '/path/to/avatar.jpg',
};

const messages: MessageContact[] = [
  {
    id: '1',
    name: 'Erik Gunsel',
    initials: 'EG',
    online: true,
  },
];

function App() {
  return (
    <Sidebar
      sections={menuSections}
      user={user}
      messages={messages}
      onAddTask={() => console.log('Add task')}
    />
  );
}
```

### With Custom Menu Configuration

```tsx
import { Sidebar } from '@/components/navigation';
import type { MenuSection } from '@/components/navigation';
import DashboardIcon from '@mui/icons-material/Dashboard';

const customSections: MenuSection[] = [
  {
    id: 'main',
    label: 'MAIN',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: DashboardIcon,
        path: '/dashboard',
        children: [
          {
            id: 'activity',
            label: 'Activity',
            path: '/dashboard/activity',
          },
        ],
      },
    ],
  },
];

function App() {
  return <Sidebar sections={customSections} />;
}
```

### Controlled Collapse State

```tsx
import { useState } from 'react';
import { Sidebar, menuSections } from '@/components/navigation';

function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Sidebar
      sections={menuSections}
      collapsed={collapsed}
      onCollapseChange={setCollapsed}
    />
  );
}
```

### With Event Handlers

```tsx
import { Sidebar, menuSections } from '@/components/navigation';
import type { MenuItem, MessageContact } from '@/components/navigation';

function App() {
  const handleMenuClick = (item: MenuItem) => {
    console.log('Menu item clicked:', item.label);
  };

  const handleMessageClick = (contact: MessageContact) => {
    console.log('Message contact clicked:', contact.name);
  };

  const handleAddTask = () => {
    console.log('Add new task');
  };

  return (
    <Sidebar
      sections={menuSections}
      onMenuItemClick={handleMenuClick}
      onMessageClick={handleMessageClick}
      onAddTask={handleAddTask}
    />
  );
}
```

## Menu Configuration

The default menu configuration (`menuSections`) includes:

### MAIN Section
- **Dashboard** (with Activity, Traffic, Statistic submenus)
- **Results** (Entry, View, Approve, Publish)
- **Grade Processing** (Calculate, Distribution)
- **Wallet**
- **Notification** (with badge support)

### EXAMINATION Section
- **Committee** (Members, Meetings, Decisions)
- **Exam Schedule**

### COURSE EVALUATION Section
- **Evaluations** (Create, Responses, Reports)
- **OBE Assessment** (CO-PO Mapping, Attainment, Reports)

### USER MANAGEMENT Section
- **Users** (All Users, Add User, Roles & Permissions)

### SYSTEM Section
- **Settings** (General, Security, Notifications)
- **Transcripts**
- **Analytics**

## Type Definitions

### MenuItem

```typescript
interface MenuItem {
  id: string;
  label: string;
  icon?: SvgIconComponent;
  path?: string;
  badge?: string | number;
  badgeColor?: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
  children?: MenuItem[];
  disabled?: boolean;
  requiredPermissions?: string[];
  requiredRoles?: string[];
  hidden?: boolean;
  onClick?: () => void;
}
```

### MenuSection

```typescript
interface MenuSection {
  id: string;
  label: string;
  items: MenuItem[];
}
```

### UserProfile

```typescript
interface UserProfile {
  name: string;
  role: string;
  avatarUrl?: string;
  initials?: string;
}
```

### MessageContact

```typescript
interface MessageContact {
  id: string;
  name: string;
  avatarUrl?: string;
  initials?: string;
  online?: boolean;
  unreadCount?: number;
}
```

### SidebarProps

```typescript
interface SidebarProps {
  sections: MenuSection[];
  user?: UserProfile;
  messages?: MessageContact[];
  activePath?: string;
  collapsed?: boolean;
  onCollapseChange?: (collapsed: boolean) => void;
  onMenuItemClick?: (item: MenuItem) => void;
  onMessageClick?: (contact: MessageContact) => void;
  onAddTask?: () => void;
  className?: string;
}
```

## Styling

The sidebar uses the following design tokens:

- **Expanded Width**: 280px
- **Collapsed Width**: 90px
- **Background (Dark)**: #2D1B1B (custom brown)
- **Background (Light)**: alpha(primary, 0.03)
- **Border Radius**: 8-12px for items
- **Transitions**: 225ms with sharp easing

### Customizing Colors

The sidebar automatically adapts to your MUI theme. To customize:

```typescript
// In your theme configuration
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#3451B2',
    },
    secondary: {
      main: '#FF8C42', // Orange for CTA button
    },
  },
});
```

## Accessibility

- ✅ Keyboard navigation support
- ✅ ARIA labels for icons
- ✅ Focus management
- ✅ Screen reader friendly
- ✅ Tooltips in collapsed state

## Performance

- ✅ Memoized rendering
- ✅ Lazy expansion of nested menus
- ✅ Optimized re-renders
- ✅ Smooth CSS transitions

## Testing

Comprehensive tests are available in `src/test/components/navigation/Sidebar.test.tsx`:

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm test -- --watch
```

## Integration with React Router

The sidebar automatically integrates with React Router:

```tsx
import { BrowserRouter } from 'react-router-dom';
import { Sidebar, menuSections } from '@/components/navigation';

function App() {
  return (
    <BrowserRouter>
      <Sidebar sections={menuSections} />
      {/* Your routes */}
    </BrowserRouter>
  );
}
```

Active routes are automatically highlighted based on the current path.

## Permission Filtering

To filter menu items based on user permissions:

```typescript
import { useMemo } from 'react';
import { menuSections } from '@/components/navigation';
import type { MenuItem, MenuSection } from '@/components/navigation';

function useFilteredMenu(userPermissions: string[], userRoles: string[]) {
  return useMemo(() => {
    const filterItems = (items: MenuItem[]): MenuItem[] => {
      return items
        .filter((item) => {
          if (item.requiredRoles && !item.requiredRoles.some(role => userRoles.includes(role))) {
            return false;
          }
          if (item.requiredPermissions && !item.requiredPermissions.every(perm => userPermissions.includes(perm))) {
            return false;
          }
          return !item.hidden;
        })
        .map((item) => ({
          ...item,
          children: item.children ? filterItems(item.children) : undefined,
        }));
    };

    return menuSections.map((section) => ({
      ...section,
      items: filterItems(section.items),
    }));
  }, [userPermissions, userRoles]);
}
```

## Troubleshooting

### Sidebar not showing

Ensure you have React Router set up:

```tsx
import { BrowserRouter } from 'react-router-dom';

<BrowserRouter>
  <Sidebar sections={menuSections} />
</BrowserRouter>
```

### Icons not displaying

Make sure you have `@mui/icons-material` installed:

```bash
npm install @mui/icons-material
```

### Theme not applying

Wrap your app with `ThemeProvider`:

```tsx
import { ThemeProvider } from '@mui/material/styles';
import { createAppTheme } from '@/theme';

const theme = createAppTheme('dark');

<ThemeProvider theme={theme}>
  <Sidebar sections={menuSections} />
</ThemeProvider>
```

## Future Enhancements

- [ ] Drag-and-drop menu reordering
- [ ] Pinned/favorite items
- [ ] Search functionality
- [ ] Keyboard shortcuts
- [ ] Mobile responsive drawer
- [ ] Custom themes per section
- [ ] Animation presets

## Related Components

- `ThemeModeToggle` - Toggle between light/dark themes
- `AppLayout` - Main application layout wrapper
- `Breadcrumbs` - Breadcrumb navigation (planned)

## Contributing

When modifying the sidebar:

1. Update types in `types.ts`
2. Add tests in `Sidebar.test.tsx`
3. Update this README
4. Follow the component checklist in `components/README.md`
