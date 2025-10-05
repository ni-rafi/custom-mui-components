# Common Components Implementation Log

This document tracks common/shared UI components implementation.

---

## Completed Components

### 1. ActionButton ✅
**Location:** `client/src/components/common/ActionButton/`

**Features:**
- **10 semantic action types** with auto text/icon/color:
  - `save` → "Save" + SaveIcon + Primary
  - `delete` → "Delete" + DeleteIcon + Danger (red)
  - `cancel` → "Cancel" + CancelIcon + Outlined
  - `submit` → "Submit" + CheckCircleIcon + Primary
  - `confirm` → "Confirm" + CheckCircleIcon + Primary
  - `draft` → "Save Draft" + DraftsIcon + Secondary
  - `send` → "Send" + SendIcon + Primary
  - `edit` → "Edit" + EditIcon + Secondary
  - `create` → "Create" + CreateIcon + Primary
  - `update` → "Update" + EditIcon + Primary
- **5 button variants:** primary, secondary, outlined, text, danger
- **3 sizes:** small, medium, large
- **Loading state** with visible spinner and contextual text ("Saving...", "Deleting...", etc.)
- **Flexible icon system:**
  - Auto icons from action type
  - Custom icons via `startIcon` prop
  - Hide icons with `hideIcon` prop
- **Flexible text system:**
  - Auto text from action type
  - Custom text via `children` prop
  - Custom loading text via `loadingText` prop
- Disabled state
- Full-width option
- Dedicated hook (`useActionButton`) for business logic separation
- Comprehensive tests

**Files:**
- `ActionButton.tsx` - UI component
- `useActionButton.ts` - Business logic hook (action mappings, text/icon resolution)
- `types.ts` - TypeScript definitions
- Tests in `client/src/test/components/common/`

**Usage:**
```tsx
import { ActionButton } from '@/components/common';

// Action type (auto everything)
<ActionButton action="save" />
// Shows: [SaveIcon] Save

// Action with loading
<ActionButton action="delete" loading />
// Shows: [Spinner] Deleting... (in red)

// Action with custom text
<ActionButton action="save">Save Changes</ActionButton>
// Shows: [SaveIcon] Save Changes

// Action without icon
<ActionButton action="save" hideIcon />
// Shows: Save (no icon)

// Fully custom
<ActionButton startIcon={<StarIcon />}>Custom Button</ActionButton>
// Shows: [StarIcon] Custom Button

// Custom loading text
<ActionButton action="save" loading loadingText="Processing...">
  Save
</ActionButton>
// Shows: [Spinner] Processing...
```

---

### 2. Avatar / AvatarGroup ✅
**Location:** `client/src/components/common/Avatar/`

**Features:**
- **Display modes:**
  - Image with fallback handling
  - Initials (auto-generated from name)
  - **Short name (2-4 characters)** - takes priority over initials
  - Icon mode
- **4 sizes:** small, medium, large, xlarge
- **2 variants:** circular, rounded
- **Dynamic font sizing:** Automatically adjusts font size for 3-4 character short names to prevent overlap
- **Status indicator:** online, offline, busy, away
- **AvatarGroup features:**
  - Multiple avatars with overflow indicator
  - Configurable max visible count
  - Custom spacing (including overlap)
  - **Tooltip support** with member list display
  - Custom tooltip title option
- Clickable with onClick handler
- Dedicated hooks (`useAvatar`) for business logic
- Comprehensive tests with shortName coverage

**Files:**
- `Avatar.tsx` - Single avatar component with dynamic font sizing
- `AvatarGroup.tsx` - Group container with tooltip
- `useAvatar.ts` - Avatar hook with shortName priority logic
- `types.ts` - TypeScript definitions
- Tests in `client/src/test/components/common/`

**Priority Order:**
1. `shortName` (2-4 chars) → Displayed as-is
2. `initials` → Truncated to 2 chars
3. `name` → Auto-generates initials (first + last)
4. `icon` → Custom icon
5. Default → PersonIcon

**Usage:**
```tsx
import { Avatar, AvatarGroup } from '@/components/common';

// Image avatar
<Avatar src="/user.jpg" alt="John Doe" />

// Initials avatar (auto-generated)
<Avatar name="John Doe" />
// Shows: JD

// Short name avatar (2-4 characters)
<Avatar shortName="ALJO" name="Alice Johnson" />
// Shows: ALJO (takes priority over name)

// With status
<Avatar src="/user.jpg" status="online" />

// Avatar group with overflow
<AvatarGroup max={3} avatars={[
  { name: 'Alice Johnson', shortName: 'ALJO' },
  { name: 'Bob Smith', shortName: 'BOBS' },
  { name: 'Charlie Brown' },
  { name: 'Diana Prince' }
]} />
// Shows: ALJO, BOBS, CB, +1

// Avatar group with tooltip
<AvatarGroup 
  max={3} 
  showTooltip 
  avatars={avatarList}
/>
// Hover shows: Members (4)
//              Alice Johnson
//              Bob Smith
//              Charlie Brown
//              Diana Prince
```

---

### 3. Tooltip / Popover ✅
**Location:** `client/src/components/common/Tooltip/`

**Features:**
- 12 placement options (top, bottom, left, right with start/end variants)
- Arrow indicator
- Delay control (enter/leave)
- Interactive mode (clickable content)
- Custom max width
- Disabled state
- Follow cursor option
- Dedicated hook (`useTooltip`) for positioning logic
- 32 comprehensive tests (100% passing)

**Files:**
- `Tooltip.tsx` - Main component
- `useTooltip.ts` - Custom hook
- `types.ts` - TypeScript definitions
- Tests in `client/src/test/components/common/`

**Usage:**
```tsx
import { Tooltip } from '@/components/common';
import { Button } from '@mui/material';

// Basic tooltip
<Tooltip title="Click to save">
  <Button>Save</Button>
</Tooltip>

// With arrow and placement
<Tooltip title="Delete item" arrow placement="top">
  <IconButton><DeleteIcon /></IconButton>
</Tooltip>

// Interactive tooltip
<Tooltip 
  title={<div><a href="/help">Learn more</a></div>}
  interactive
>
  <HelpIcon />
</Tooltip>

// Custom max width
<Tooltip title="Long text..." maxWidth={300}>
  <Button>Hover me</Button>
</Tooltip>
```

**Note:** The existing `ConditionalTooltip` component in `feedback/` remains available for conditional rendering use cases.

---

## Testing Summary

**Total Tests:** 100  
**Passing:** 100 (100%)  
**Coverage:** Comprehensive (components, hooks, edge cases)

**Test Categories:**
- Rendering tests
- Interaction tests
- Accessibility tests
- Edge case handling
- State management
