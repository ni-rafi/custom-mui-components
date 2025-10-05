# Custom MUI Components Library

🎉 A comprehensive React/TypeScript component library built with Material-UI and modern web technologies.

## ✨ Features

### 🎨 UI Component Library
- **Modern Design System**: Built with shadcn/ui, Radix UI primitives, and Tailwind CSS
- **Material-UI Integration**: Production-ready components with MUI theming
- **Accessibility First**: WCAG compliant components with screen reader support

### 📦 Component Categories
- **Forms**: InputField, TextArea, Select, Checkbox, RadioGroup, FilterBar, SearchBar
- **Navigation**: Sidebar, Breadcrumbs, TopBar with responsive design
- **Data Display**: Tables, Cards, Badges, Avatars, Progress indicators
- **Feedback**: Alerts, Toasts, Skeletons, Loading states, Error boundaries
- **Layout**: Responsive containers, separators, scroll areas
- **Overlays**: Dialogs, sheets, popovers, tooltips, dropdowns

### 🛠️ Technical Stack
- **React 18** with TypeScript for type safety
- **Vite** for lightning-fast development and building
- **Material-UI (MUI)** for production-ready components
- **Zustand** for lightweight state management
- **React Router** for client-side routing
- **Axios** for API integration with interceptors
- **Supertokens** for authentication and session management

### 🔧 Development Tools
- **Vitest** for comprehensive testing (1700+ tests)
- **React Testing Library** for component testing
- **ESLint** with TypeScript support for code quality
- **Prettier** for code formatting
- **Husky** for Git hooks (pre-commit linting, pre-push testing)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd custom-mui-components
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build

# Testing
npm run test         # Run tests in watch mode
npm run test:run     # Run all tests once
npm run test:ui      # Run tests with UI

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm run type-check   # TypeScript type checking
npm run format       # Format code with Prettier

# Coverage
npm run test:coverage # Run tests with coverage report
```

## 📁 Project Structure

```
src/
├── components/          # UI component library
│   ├── ui/             # shadcn/ui components
│   ├── forms/          # Form components
│   ├── navigation/     # Navigation components
│   ├── feedback/       # Feedback components
│   ├── data/           # Data display components
│   └── common/         # Shared utilities
├── features/           # Feature modules
│   ├── auth/           # Authentication
│   ├── dashboard/      # Dashboard pages
│   ├── gallery/        # Gallery feature
│   ├── home/           # Home page
│   └── settings/       # Settings page
├── core/               # Core application logic
│   ├── bootstrap/      # App initialization
│   ├── store/          # State management
│   └── providers/      # React context providers
├── routes/             # Route definitions
├── styles/             # Global styles and themes
├── test/               # Test utilities and setup
└── types/              # TypeScript type definitions
```

## 🎯 Key Features

### Component Library
- **1700+ Tests**: Comprehensive test coverage
- **TypeScript**: Full type safety across all components
- **Responsive**: Mobile-first design patterns
- **Accessible**: WCAG 2.1 AA compliance
- **Customizable**: Extensive theming and styling options

### Forms & Validation
- Advanced form components with validation
- Filter and search functionality
- Multi-select and autocomplete support
- Real-time validation feedback

### Navigation & Layout
- Collapsible sidebar navigation
- Breadcrumb navigation
- Responsive layout system
- Mobile-friendly navigation patterns

### State Management
- Zustand for lightweight state management
- React Query for server state management
- Context API for component communication

## 🔒 Authentication

The project includes Supertokens integration for:
- Session management
- Protected routes
- Role-based access control
- Social authentication providers

## 🧪 Testing

Comprehensive testing strategy with:
- **Unit Tests**: Component and utility function testing
- **Integration Tests**: Feature and user flow testing
- **E2E Tests**: Complete user journey testing
- **Coverage Reports**: Detailed coverage analysis

Run tests with:
```bash
npm run test:run      # Run all tests
npm run test:coverage # Run with coverage report
```

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
Create `.env` file based on `.env.example`:
```env
VITE_API_BASE_URL=your_api_url
VITE_APP_ENV=production
VITE_SUPERTOKENS_API_BASE_PATH=/auth
```

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes**
4. **Run tests**: `npm run test:run`
5. **Commit changes**: `git commit -m 'feat: add amazing feature'`
6. **Push to branch**: `git push origin feature/amazing-feature`
7. **Open a Pull Request**

### Code Quality
- Pre-commit hooks run ESLint and auto-fix issues
- Pre-push hooks run full test suite
- All PRs must pass CI/CD pipeline

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the amazing component library
- [Material-UI](https://mui.com/) for the robust component system
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
