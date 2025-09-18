# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Auto Cargo Taro is a multi-platform mini-program for an autonomous vehicle cargo system, built with Taro 4.x framework. The project uses React 18, TypeScript, and NutUI component library for UI development.

## Development Commands

### Build & Development
```bash
# Development (with hot reload)
pnpm dev:weapp    # WeChat mini-program
pnpm dev:h5       # H5 web
pnpm dev:alipay   # Alipay mini-program

# Production build
pnpm build:weapp
pnpm build:h5
pnpm build:alipay
```

### Code Quality
```bash
pnpm lint          # ESLint check
pnpm lint:fix      # ESLint auto-fix
pnpm stylelint     # Style linting
pnpm stylelint:fix # Style auto-fix
pnpm type-check    # TypeScript type checking
```

### Testing
```bash
pnpm test          # Run all tests
pnpm test:watch    # Run tests in watch mode
pnpm test:coverage # Generate test coverage report
```

## Architecture & Key Patterns

### Path Aliases
The project uses TypeScript path aliases configured in `tsconfig.json` and Webpack:
- `@/components` → `src/components`
- `@/utils` → `src/utils`
- `@/services` → `src/services`
- `@/hooks` → `src/hooks`
- `@/stores` → `src/stores`
- `@/constants` → `src/constants`
- `@/assets` → `src/assets`
- `@/styles` → `src/styles`

### State Management Pattern
The project uses two approaches for state management:
1. **React Context** (`src/stores/AppContext.tsx`) - For complex app-wide state with reducer pattern
2. **Global Data Manager** (`src/stores/globalData.ts`) - For simple key-value storage with subscription

### Component Organization
Components are divided into two categories:
- `src/components/common/` - Reusable UI components wrapping NutUI components with business logic
- `src/components/business/` - Domain-specific components for cargo/order management

### Request Handling
All API calls go through `src/services/request.ts` which provides:
- Automatic token injection from storage
- Retry mechanism for network failures
- Loading state management
- Error toast notifications
- Response interceptors for auth handling

### NutUI Integration
The project uses NutUI React Taro as the primary UI library. Configuration includes:
- Custom theme variables in `src/styles/nutui-theme.scss`
- Sass resource injection for global variables
- Selector blacklist for `nut-` prefixed classes to prevent unit transformation
- Compilation includes for `node_modules/@nutui` packages

### Platform-Specific Code
Use `process.env.TARO_ENV` for platform detection:
```typescript
if (process.env.TARO_ENV === 'weapp') {
  // WeChat mini-program specific
} else if (process.env.TARO_ENV === 'h5') {
  // H5 specific
}
```

### Custom Hooks Pattern
The project provides several utility hooks in `src/hooks/`:
- `useRequest` - Data fetching with caching, polling, and retry
- `useDebounce/useDebounceFn` - Input debouncing
- `useThrottle` - Event throttling
- `useLocation` - Geolocation with permission handling

### API Service Structure
Services are modularized in `src/services/api/`:
- Each module exports an object with API methods
- All methods return typed promises using TypeScript interfaces
- Request configurations can be customized per call

## Project-Specific Configurations

### Taro Configuration
Main config in `config/index.ts`:
- Design width: 750px (for rpx unit conversion)
- Sass resources auto-imported globally
- PostCSS pxtransform excludes NutUI components
- Node modules compilation includes NutUI packages

### Build Output
- Development builds output to `dist/` directory
- Use WeChat DevTools to open `dist/` for mini-program debugging
- H5 builds can be served directly

### Environment Variables
- API_BASE_URL can be configured via environment variables
- Default: `https://api.autocargo.com` for production

## Business Domain Context

This is a cargo management system for autonomous vehicles with:
- **Order Management**: Creating, tracking, and managing cargo orders
- **Location Services**: Real-time tracking with start/end locations
- **User Roles**: Drivers, shippers, and administrators
- **Status Workflow**: pending → confirmed → shipping → delivered/cancelled

## Testing Approach

- Unit tests for utility functions in `src/utils/__tests__/`
- Component tests using Testing Library
- Mock Taro APIs in `jest.setup.js` for testing
- Test files follow pattern: `[name].test.tsx` or in `__tests__/` directories