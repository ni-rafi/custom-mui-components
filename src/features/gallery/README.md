# Component Gallery

**DEV ONLY** - Visual showcase of all common components with interactive controls.

## Access

Navigate to `/gallery` in development mode to view the component gallery.

## Features

- **Interactive Controls**: Modify component props in real-time with input fields, sliders, selects, and toggles
- **Organized Categories**: Components grouped by type (Interactive, Feedback, Common, Forms, Navigation, Data)
- **Code Examples**: View code snippets for each component
- **Live Preview**: See components render with your custom props

## Structure

```
gallery/
├── ComponentGallery.tsx       # Main gallery page
├── components/
│   └── ComponentCard.tsx      # Individual component display card
├── data/
│   ├── interactiveExamples.tsx  # Components with interactive controls
│   ├── feedbackExamples.tsx     # Feedback component examples
│   ├── commonExamples.tsx       # Common component examples
│   ├── formsExamples.tsx        # Form component examples
│   ├── navigationExamples.tsx   # Navigation component examples
│   └── dataExamples.tsx         # Data component examples
├── types.ts                   # TypeScript definitions
└── README.md                  # This file
```

## Adding New Examples

### Basic Example (Static)

```tsx
{
  id: 'component-variant',
  name: 'Component Name - Variant',
  description: 'Description of what this demonstrates',
  render: () => <YourComponent prop="value" />,
  code: '<YourComponent prop="value" />',
}
```

### Interactive Example (With Controls)

```tsx
{
  id: 'component-interactive',
  name: 'Component - Interactive',
  description: 'Try different props',
  render: (props) => (
    <YourComponent
      variant={props.variant as 'option1' | 'option2'}
      size={props.size as 'small' | 'medium' | 'large'}
      label={props.label as string}
    />
  ),
  controls: [
    {
      name: 'variant',
      label: 'Variant',
      type: 'select',
      defaultValue: 'option1',
      options: [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
      ],
    },
    {
      name: 'size',
      label: 'Size',
      type: 'select',
      defaultValue: 'medium',
      options: [
        { value: 'small', label: 'Small' },
        { value: 'medium', label: 'Medium' },
        { value: 'large', label: 'Large' },
      ],
    },
    {
      name: 'label',
      label: 'Label Text',
      type: 'text',
      defaultValue: 'Example',
    },
  ],
  code: '<YourComponent variant="option1" size="medium" label="Example" />',
}
```

## Control Types

- **text**: Text input field
- **number**: Number input with optional min/max/step
- **boolean**: Checkbox toggle
- **select**: Dropdown with predefined options
- **color**: Color picker
- **slider**: Numeric slider with min/max/step

## Component Count

- **Total**: 28 components
- **Categories**: 6
- **Tests**: 1300+

## Notes

- Gallery is only available in development mode (`import.meta.env.DEV`)
- Not included in production builds
- Use this to visually test components before implementing features
- Check implementation logs in each component category for detailed documentation
