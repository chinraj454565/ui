# Return Order Form Refactoring Documentation

## Overview

The return order form has been refactored to follow the **Single Responsibility Principle (SRP)**, breaking down a monolithic 350+ line component into smaller, focused, reusable components.

## Previous Structure

Previously, everything was in a single file:
- `ui/src/modules/account/templates/return-order-form.tsx` (~350 lines)
  - Form logic
  - Eligibility checking
  - Order info display
  - Item selection
  - Reason selection
  - Image uploads
  - Form submission

## New Structure

### 1. Forms Directory (`ui/src/modules/account/forms/return-order/`)

#### `types.ts`
**Responsibility:** Type definitions for the return order form
- `ReturnFormData`: Form data structure
- `ReturnEligibility`: Eligibility check result type

#### `use-return-eligibility.ts`
**Responsibility:** Custom hook for checking return eligibility
- Validates if returns are enabled
- Checks order status (completed/delivered)
- Calculates return window based on order/delivery date
- Returns eligibility status and error messages

**Usage:**
```typescript
const { eligibilityError, isEligible, checkEligibility } = useReturnEligibility({
  order,
  returnSettings
});
```

#### `return-reason-form.tsx`
**Responsibility:** Render return reason selection and comments
- Reason dropdown with dynamic options from settings
- Additional comments textarea
- Form validation

**Props:**
- `control`: React Hook Form control
- `errors`: Form errors
- `returnSettings`: Settings containing available reasons

#### `return-order-form.tsx`
**Responsibility:** Main form orchestration and submission
- Form state management (React Hook Form)
- Coordinates all form sections
- Handles mutation internally (no callback props needed)
- Manages navigation after submission
- Validates selected items

**Props:**
- `order`: Order data
- `returnSettings`: Return settings

**Note:** This component is fully self-contained. It handles the mutation and navigation internally using hooks, eliminating the need for callback props and avoiding serialization issues.

#### `index.ts`
**Responsibility:** Barrel exports for clean imports

### 2. Components Directory (`ui/src/modules/account/components/`)

#### `return-order-info.tsx`
**Responsibility:** Display order information and return policy
- Order number, date, status badge
- Return window information
- Policy link

**Props:**
- `order`: Order data
- `returnSettings`: Return settings

#### `return-items-selection.tsx`
**Responsibility:** Item selection interface
- Lists all order items with checkboxes
- Displays warning if no items selected
- Delegates item rendering to `ReturnOrderItemCard`

**Props:**
- `orderItems`: Array of order items
- `control`: React Hook Form control
- `selectedItemsCount`: Number of selected items

#### `return-attachments-upload.tsx`
**Responsibility:** Image upload interface
- Wraps the generic `ImageUploadInput` component
- Provides context-specific labels and descriptions
- Max 5 images, 5MB each

**Props:**
- `control`: React Hook Form control

#### `return-order-item-card.tsx` (existing)
**Responsibility:** Individual item card with selection controls
- Item image, title, variant info
- Quantity selector
- Checkbox for selection

#### `return-order-components.ts`
**Responsibility:** Barrel exports for return order components

### 3. Template (`ui/src/modules/account/templates/`)

#### `return-order-form.tsx` (refactored)
**Responsibility:** Page-level template and orchestration
- Data fetching (order, settings)
- Breadcrumb management
- Eligibility checks via hook
- Composing all smaller components

**Reduced from ~350 lines to ~110 lines** (69% reduction)

**Note:** Mutation and navigation are now handled in the form component itself, further simplifying this template.

## Benefits of Refactoring

### 1. Single Responsibility Principle
Each component/file has one clear purpose:
- Forms handle form logic
- Components handle UI presentation
- Hooks handle business logic
- Templates handle page-level orchestration

### 2. Reusability
Components can be reused in other contexts:
- `ReturnOrderInfo` could be used in order details
- `ReturnAttachmentsUpload` could be used in support tickets
- `useReturnEligibility` could be used in order list

### 3. Testability
Smaller, focused units are easier to test:
- Test eligibility logic independently
- Test form components in isolation
- Mock dependencies easily

### 4. Maintainability
- Easier to locate specific functionality
- Changes are scoped to relevant files
- Less risk of breaking unrelated features

### 5. Readability
- Clear file structure communicates intent
- Each file is under 110 lines
- Easy to understand component hierarchy

### 6. No Serialization Issues
- Components handle their own side effects internally
- No function props that could cause serialization warnings
- Each component is self-contained with proper "use client" directives

## File Organization

```
ui/src/modules/account/
├── forms/
│   └── return-order/
│       ├── index.ts                          # Exports
│       ├── types.ts                          # Type definitions
│       ├── use-return-eligibility.ts         # Business logic hook
│       ├── return-reason-form.tsx            # Reason selection form
│       └── return-order-form.tsx             # Main form with mutation
├── components/
│   ├── return-order-info.tsx                 # Order info display
│   ├── return-items-selection.tsx            # Items selection UI
│   ├── return-attachments-upload.tsx         # Attachment upload UI
│   ├── return-order-item-card.tsx            # Individual item card
│   └── return-order-components.ts            # Exports
└── templates/
    └── return-order-form.tsx                 # Page template
```

## Import Patterns

### Clean Barrel Imports
```typescript
// From forms
import { ReturnOrderForm, useReturnEligibility } from "../forms/return-order";

// From components
import { ReturnOrderInfo } from "../components/return-order-info";
```

### Direct Imports (when needed)
```typescript
import { ReturnFormData } from "../forms/return-order/types";
```

## Migration Guide

If you have existing code referencing the old structure:

### Before:
```typescript
import ReturnOrderTemplate from "@/modules/account/templates/return-order-form";
```

### After:
```typescript
// Template still works the same
import ReturnOrderTemplate from "@/modules/account/templates/return-order-form";

// But now you can also import individual pieces:
import { ReturnOrderForm } from "@/modules/account/forms/return-order";
import { ReturnOrderInfo } from "@/modules/account/components/return-order-info";
import { useReturnEligibility } from "@/modules/account/forms/return-order";

// No need to pass callbacks - form handles mutations internally
<ReturnOrderForm order={order} returnSettings={settings} />
```

## Component Hierarchy

```
ReturnOrderTemplate (Page)
├── Breadcrumbs
├── Header with Back Button
├── Eligibility Alert (if not eligible)
└── (if eligible)
    ├── ReturnOrderInfo
    │   ├── Order details (number, date, status)
    │   └── Policy information
    └── ReturnOrderForm
        ├── ReturnItemsSelection
        │   └── ReturnOrderItemCard (for each item)
        ├── ReturnReasonForm
        │   ├── Reason Select
        │   └── Comments Textarea
        ├── ReturnAttachmentsUpload
        │   └── ImageUploadInput
        └── Action Buttons (Cancel/Submit)
```

## Testing Strategy

### Unit Tests
1. **useReturnEligibility hook**
   - Test eligibility logic with various order states
   - Test date calculations
   - Test settings validation

2. **ReturnReasonForm**
   - Test reason selection
   - Test form validation
   - Test comments input

3. **ReturnOrderInfo**
   - Test information display
   - Test policy link rendering

### Integration Tests
1. **ReturnOrderForm**
   - Test form submission flow
   - Test item selection
   - Test validation

2. **ReturnOrderTemplate**
   - Test data fetching
   - Test navigation
   - Test mutation handling

## Performance Considerations

### Code Splitting
Components are now split into separate files, enabling:
- Better tree-shaking
- Lazy loading opportunities
- Reduced bundle size per route

### Memoization Opportunities
Smaller components can be easily wrapped with `React.memo`:
```typescript
export const ReturnOrderInfo = React.memo(({ order, returnSettings }) => {
  // ...
});
```

## Future Improvements

1. **Form Validation Schema**
   - Consider adding Zod or Yup schema for form validation
   - Move validation logic to a separate file

2. **Constants File**
   - Extract magic numbers (max images: 5, max size: 5MB)
   - Create constants file for configuration

3. **Error Boundary**
   - Add error boundary around form components
   - Graceful error handling

4. **Accessibility**
   - Add ARIA labels
   - Keyboard navigation improvements
   - Screen reader testing

## Related Files

- API Client: `ui/src/modules/account/clients/return-order.client.ts`
- Mutations: `ui/src/modules/account/mutations/use-create-return-request.ts` (used internally by ReturnOrderForm)
- Queries: `ui/src/modules/account/queries/use-return-settings.ts`
- Types: `ui/src/modules/types/order.ts`

## Questions or Issues?

If you encounter any issues with the refactored components:
1. Check that all imports are using the correct paths
2. Verify types are imported from `@/modules/types/order`
3. Ensure React Hook Form version is compatible (v7+)
4. Check Mantine UI version for component compatibility

## Summary

This refactoring demonstrates best practices in React component architecture:
- ✅ Single Responsibility Principle
- ✅ Component composition over large monoliths
- ✅ Separation of concerns (UI, logic, types)
- ✅ Reusability and testability
- ✅ Clean imports and exports
- ✅ Maintainable file structure
- ✅ No serialization issues (components handle their own side effects)
- ✅ Self-contained components with proper encapsulation

The code is now more modular, easier to understand, test, and maintain while preserving all original functionality. Components are truly independent and don't require complex callback prop chains.