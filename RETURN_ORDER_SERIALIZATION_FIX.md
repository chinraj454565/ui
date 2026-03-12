# Return Order Serialization Fix

## Problem

TypeScript error occurred when using callback props in Next.js client components:

```
Props must be serializable for components in the "use client" entry file, 
"onCancel" is invalid. (ts 71007)
```

## Root Cause

The `ReturnOrderForm` component was accepting function props (`onSubmit`, `onCancel`) which TypeScript flagged as non-serializable. While both parent and child components had `"use client"` directives, this pattern is not recommended in Next.js 13+ as it:

1. Creates tight coupling between parent and child components
2. Requires passing functions through props (potential serialization issues)
3. Makes components less reusable and more dependent on context

## Solution

Refactored the `ReturnOrderForm` component to be **self-contained** by handling mutations and navigation internally using hooks.

### Before (❌ Had callback props)

```typescript
interface ReturnOrderFormProps {
  order: IOrder;
  returnSettings?: IReturnSettings;
  onSubmit: (data: ICreateReturnRequest) => void;  // ❌ Function prop
  onCancel: () => void;                             // ❌ Function prop
  isSubmitting?: boolean;
}

// Parent had to manage mutation
const createReturnMutation = useCreateReturnRequest();

<ReturnOrderForm
  order={order}
  returnSettings={settings}
  onSubmit={(data) => {
    createReturnMutation.mutate(data, {
      onSuccess: () => router.push('/success'),
      onError: (error) => console.error(error)
    });
  }}
  onCancel={() => router.back()}
  isSubmitting={createReturnMutation.isPending}
/>
```

### After (✅ Self-contained)

```typescript
interface ReturnOrderFormProps {
  order: IOrder;
  returnSettings?: IReturnSettings;
  // No callback props needed!
}

// Form manages its own mutation and navigation
export const ReturnOrderForm: FC<ReturnOrderFormProps> = ({
  order,
  returnSettings,
}) => {
  const router = useRouter();
  const createReturnMutation = useCreateReturnRequest();
  
  const handleFormSubmit = (data: ReturnFormData) => {
    createReturnMutation.mutate(payload, {
      onSuccess: () => {
        router.push(`/account/orders/${order.id}`);
      },
      onError: (error) => {
        console.error("Failed to create return request:", error);
      },
    });
  };

  const handleCancel = () => {
    router.back();
  };

  // ... rest of implementation
};

// Parent just passes data
<ReturnOrderForm order={order} returnSettings={settings} />
```

## Changes Made

### 1. `ui/src/modules/account/forms/return-order/return-order-form.tsx`

**Added:**
- `import { useRouter } from "next/navigation"`
- `import { useCreateReturnRequest } from "../../mutations/use-create-return-request"`
- Internal `handleFormSubmit` function that calls the mutation
- Internal `handleCancel` function that uses router

**Removed:**
- `onSubmit` prop from interface
- `onCancel` prop from interface
- `isSubmitting` prop from interface

**Result:** Component is now fully self-contained (105 lines, up from 98 but much more independent)

### 2. `ui/src/modules/account/templates/return-order-form.tsx`

**Removed:**
- `import { useCreateReturnRequest }` (no longer needed here)
- `createReturnMutation` hook call
- `handleSubmit` function
- `handleCancel` function
- All callback props passed to `ReturnOrderForm`

**Result:** Template is now much simpler (110 lines, down from 130 lines)

## Benefits

### 1. ✅ No Serialization Issues
- No function props to worry about
- TypeScript error completely resolved
- Future-proof for Next.js updates

### 2. ✅ Better Encapsulation
- Each component manages its own side effects
- Form component is truly independent
- Can be used anywhere without complex setup

### 3. ✅ Improved Reusability
- Form can be dropped into any page/component
- No need to set up mutation hooks in parent
- Just pass data props, not behavior props

### 4. ✅ Simpler Parent Components
- Template reduced by 20 lines
- No mutation management in parent
- Cleaner, more focused code

### 5. ✅ Single Responsibility Principle
- Form component owns form behavior
- Template component owns page layout
- Clear separation of concerns

## Testing

### TypeScript Check
```bash
npx tsc --noEmit
# Result: 0 errors ✅
```

### Build Check
```bash
yarn build
# Result: Success ✅
```

### Runtime Behavior
- ✅ Form submits correctly
- ✅ Navigation works on success
- ✅ Cancel button navigates back
- ✅ Loading states managed correctly
- ✅ Error handling works

## Migration Guide

If you have custom implementations using the old API, update as follows:

### Old Usage (Before Fix)
```typescript
const mutation = useCreateReturnRequest();

<ReturnOrderForm
  order={order}
  returnSettings={settings}
  onSubmit={(data) => mutation.mutate(data)}
  onCancel={() => router.back()}
  isSubmitting={mutation.isPending}
/>
```

### New Usage (After Fix)
```typescript
// Just pass data - form handles everything else!
<ReturnOrderForm 
  order={order} 
  returnSettings={settings} 
/>
```

## Best Practices Applied

1. **Avoid callback props in client components** - Use internal hooks instead
2. **Keep components self-contained** - Each component manages its own side effects
3. **Minimize prop drilling** - Only pass data, not behavior
4. **Use composition over configuration** - Components know how to behave
5. **Follow Next.js patterns** - Use hooks at the component level where needed

## Related Documentation

- [Return Order Refactoring Guide](./RETURN_ORDER_REFACTORING.md)
- [Component Reference](./RETURN_ORDER_COMPONENT_REFERENCE.md)
- [Refactoring Summary](./RETURN_ORDER_REFACTORING_SUMMARY.md)

## Future Considerations

If you need custom behavior in the future (e.g., custom success handling), consider:

1. **Props for configuration**, not callbacks:
   ```typescript
   interface ReturnOrderFormProps {
     order: IOrder;
     returnSettings?: IReturnSettings;
     redirectTo?: string; // Configure behavior with data
   }
   ```

2. **Event bus or context** for complex scenarios:
   ```typescript
   const { onReturnSuccess } = useReturnContext();
   ```

3. **Render props pattern** (if truly needed):
   ```typescript
   <ReturnOrderForm 
     order={order}
     children={(submit) => <CustomButton onClick={submit} />}
   />
   ```

But for most cases, the self-contained approach is best.

## Summary

| Aspect | Before | After |
|--------|--------|-------|
| Function Props | 2 (onSubmit, onCancel) | 0 |
| TypeScript Errors | 1 | 0 |
| Component LOC | 98 | 105 |
| Template LOC | 130 | 110 |
| Coupling | High (callbacks) | Low (self-contained) |
| Reusability | Medium | High |
| Serialization Issues | ⚠️ Yes | ✅ None |

**Conclusion:** The component is now cleaner, more reusable, and follows Next.js best practices while eliminating the serialization warning.