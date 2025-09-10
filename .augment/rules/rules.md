---
type: "always_apply"
---

# Augment Rules for BeautyBarn Customer Frontend

## Project Context
- This is the Customer Frontend component of the BeautyBarn e-commerce platform
- Part of a multi-project workspace: ../api (NestJS backend), ../admin (admin dashboard), ../ui (this project)
- Built with Next.js 14+ and Tailwind CSS with Mantine components
- Runs on port 3001 in development (admin on 3000, API on 3000)

## Package Management - CRITICAL
- ALWAYS use Yarn as the package manager - NEVER use npm, pnpm, or other managers
- Use `yarn add`, `yarn remove`, `yarn install` for all dependency operations
- Never manually edit package.json - always use yarn commands
- Current Yarn version should be v1.22.x or higher

## Technology Stack
- Framework: Next.js 14+ with TypeScript and App Router
- Styling: Tailwind CSS v3.4+ as primary styling solution
- UI Components: Mantine v7.11+ (selective components, NOT full Mantine theming)
- Forms: React Hook Form v7.53+ with @hookform/resolvers and Zod validation
- State Management: Zustand v4.5+ for global state, React hooks for local state
- Data Fetching: TanStack Query v5.56+ with Axios and Ky for API calls
- Icons: @solar-icons/react v1.0+ and React Icons v5.2+
- Animations: Tailwind CSS animations and transitions
- SEO: next-seo v6.8+ for meta tags and structured data
- Analytics: PostHog for user analytics and tracking

## Development Environment
- Node.js v18+ required
- Development server: `yarn dev` (runs on port 3001)
- Build: `yarn build` (Next.js production build)
- Linting: `yarn lint` (Next.js ESLint configuration)
- Bundle analysis: `ANALYZE=true yarn build` (webpack bundle analyzer)

## Code Quality Standards
- TypeScript strict mode - maintain strong typing for all components and utilities
- Use Tailwind CSS as the primary styling solution - avoid custom CSS when possible
- Follow Next.js App Router patterns and conventions
- Implement proper form validation with React Hook Form + Zod
- Use Tailwind's utility classes for responsive design
- Maintain consistent component patterns and naming conventions

## Styling Guidelines - CRITICAL
- **Primary Styling**: Use Tailwind CSS utility classes for all styling
- **Mantine Integration**: Use Mantine components selectively (forms, modals, dates) but NOT for theming
- **Custom Colors**: Use the defined Tailwind color palette (primary: #962E3C, etc.)
- **Responsive Design**: Use Tailwind's responsive prefixes (sm:, md:, lg:, xl:)
- **Component Styling**: Prefer Tailwind utilities over custom CSS classes
- **Shadows**: Use defined custom shadows (card, custom-faint, faint)
- **Border Radius**: Use custom border radius (primary: 10px)

## Component Architecture
- Use functional components with React hooks
- Implement proper loading and error states with custom components
- Use React Hook Form for all form handling
- Leverage Zustand for global state management
- Follow established component patterns in src/components/
- Use proper TypeScript interfaces for component props

## Form Handling
- Use React Hook Form for all forms with proper TypeScript typing
- Implement Zod schemas for comprehensive validation
- Use @hookform/resolvers for React Hook Form + Zod integration
- Use react-hook-form-mantine for Mantine form component integration
- Handle form errors with proper error display patterns
- Implement proper form submission and loading states

## API Integration
- Connect to the BeautyBarn API (../api) for all data operations
- Use TanStack Query for data fetching, caching, and synchronization
- Use Ky as the primary HTTP client with proper error handling
- Implement proper TypeScript interfaces for API responses
- Use React hooks for data fetching and state management
- Handle loading and error states consistently across the application

## File Organization
```
src/
├── app/                 # Next.js App Router pages and layouts
├── components/          # Reusable UI components
│   ├── common/         # Shared components
│   ├── icons/          # Icon components
│   ├── layouts/        # Layout components
│   └── ui/             # Base UI components
├── modules/            # Feature-specific modules
├── api/                # API client and types
├── lib/                # Utility functions and configurations
├── libs/               # Additional utilities
├── providers/          # React context providers
└── middleware.ts       # Next.js middleware
```

## State Management
- Use Zustand for global application state (cart, user, preferences)
- Use React hooks (useState, useEffect) for local component state
- Use TanStack Query for server state management and caching
- Implement proper state persistence where needed
- Use React Context sparingly, prefer Zustand for complex state

## SEO & Performance
- Use next-seo for comprehensive SEO meta tags
- Implement proper structured data with schema-dts
- Use Next.js Image component for optimized images
- Implement proper code splitting with Next.js dynamic imports
- Use TanStack Query for efficient data caching
- Optimize bundle size and loading performance
- Implement proper lazy loading for images and components

## Customer-Specific Features
- Product catalog browsing and search
- Shopping cart and checkout functionality
- User account management and authentication
- Order history and tracking
- Product reviews and ratings
- Wishlist functionality
- Rewards and loyalty program
- Skin analysis and AI recommendations
- Social authentication (Google, Apple)

## E-commerce Functionality
- Product listing with filtering and sorting
- Product detail pages with variants and options
- Shopping cart with quantity management
- Checkout flow with payment integration
- Order confirmation and tracking
- User account dashboard
- Address management
- Payment method management
- Order history and reordering

## Performance Optimization
- Use Next.js Image component for all images
- Implement proper code splitting and lazy loading
- Use TanStack Query for efficient data caching
- Optimize Tailwind CSS with purging unused styles
- Use Next.js dynamic imports for heavy components
- Implement proper loading states and skeleton screens
- Use React.memo for expensive components when necessary

## Testing Strategy
- Write unit tests for utility functions and custom hooks
- Test form validation and submission flows
- Test component rendering with different props and states
- Mock API calls for consistent testing
- Use Jest and React Testing Library
- Test responsive design and mobile functionality

## Mobile & Responsive Design
- Mobile-first approach with Tailwind responsive utilities
- Use proper touch targets and mobile interactions
- Implement swipe gestures where appropriate (Swiper.js)
- Test on various screen sizes and devices
- Use proper viewport meta tags and responsive images
- Implement proper mobile navigation patterns

## Analytics & Tracking
- Use PostHog for user behavior analytics
- Implement proper event tracking for e-commerce actions
- Track conversion funnels and user journeys
- Use Google Analytics integration via @next/third-parties
- Implement proper privacy compliance (GDPR, CCPA)
- Track performance metrics and Core Web Vitals

## Common Commands
- `yarn dev` - Start development server (port 3001)
- `yarn build` - Create production build
- `yarn start` - Start production server (port 3001)
- `yarn lint` - Run ESLint
- `yarn build:at` - Build with test mode enabled
- `ANALYZE=true yarn build` - Build with bundle analyzer

## Docker Support
- Dockerfile available for containerized deployment
- Staging: `yarn stage:build`, `yarn stage:up`
- Use docker-compose.stage.yml for staging environment
- PM2 configuration available for production

## Integration with Other Projects
- API Backend: ../api provides all data and business logic
- Admin Dashboard: ../admin shares some design patterns but uses Mantine theming
- Maintain consistent API contracts with backend
- Consider impact on admin dashboard when making shared component changes

## Tailwind-Specific Guidelines
- Use Tailwind utility classes for all styling needs
- Leverage Tailwind's color system with custom brand colors
- Use Tailwind's spacing system (p-4, m-2, etc.)
- Implement responsive design with Tailwind breakpoints
- Use Tailwind's flexbox and grid utilities for layouts
- Use custom Tailwind configuration for brand-specific values

## Error Handling
- Use React Error Boundaries for component error handling
- Implement proper API error handling with TanStack Query
- Use React Toastify for user notifications
- Handle network errors and offline states gracefully
- Implement proper 404 and error pages
- Log errors appropriately for debugging

## Accessibility
- Follow WCAG guidelines for web accessibility
- Use proper semantic HTML elements
- Implement proper keyboard navigation
- Use appropriate ARIA labels and roles
- Test with screen readers when possible
- Ensure proper color contrast ratios
- Use focus indicators and skip links

## Security Considerations
- Implement proper client-side input validation
- Use HTTPS in production environments
- Implement proper authentication token handling
- Avoid exposing sensitive data in client-side code
- Use proper CORS configuration
- Implement CSP headers for security
- Regular security audits and dependency updates

## Important Reminders
- This is the customer-facing frontend for a production e-commerce platform
- Prioritize user experience and conversion optimization
- Maintain fast loading times and smooth interactions
- Test thoroughly on mobile devices and various browsers
- Consider SEO implications of all changes
- Implement proper error handling and fallbacks
- Monitor Core Web Vitals and performance metrics
- Follow e-commerce best practices for UX and conversion
