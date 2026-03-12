# Return Order Component Reference Guide

Quick reference for using the refactored return order components.

## 📁 Directory Structure

```
ui/src/modules/account/
├── forms/return-order/
│   ├── index.ts                          # Barrel exports
│   ├── types.ts                          # Type definitions
│   ├── use-return-eligibility.ts         # Eligibility hook
│   ├── return-reason-form.tsx            # Reason form component
│   └── return-order-form.tsx             # Main form component
│
├── components/
│   ├── return-order-info.tsx             # Order info component
│   ├── return-items-selection.tsx        # Item selection component
│   ├── return-attachments-upload.tsx     # Upload component
│   ├── return-order-item-card.tsx        # Item card component
│   └── return-order-components.ts        # Barrel exports
│
└── templates/
    └── return-order-form.tsx             # Page template
```

---

## 🎯 Component Usage

### 1. Page Template (Use this for routing)

```typescript
import ReturnOrderTemplate from "@/modules/account/templates/return-order-form";

// In your page/route
<ReturnOrderTemplate orderId="order_123" />
```

**Purpose:** Complete return order page with data fetching, navigation, and error handling.

---

### 2. Return Order Form (Main form component)

```typescript
import { ReturnOrderForm } from "@/modules/account/forms/return-order";

<ReturnOrderForm
  order={orderData}
  returnSettings={settingsData}
/>
```

**Props:**
- `order: IOrder` - Order data object
- `returnSettings?: IReturnSettings` - Return policy settings

**When to use:** When you need a complete return form with all sections. The form handles submission and navigation internally.

**Note:** This component handles the mutation and navigation internally, so you don't need to pass callback functions.

---

### 3. Return Order Info (Order details display)

```typescript
import { ReturnOrderInfo } from "@/modules/account/components/return-order-info";

<ReturnOrderInfo
  order={orderData}
  returnSettings={settingsData}
/>
```

**Props:**
- `order: IOrder` - Order data
- `returnSettings?: IReturnSettings` - Settings for policy display

**When to use:** Display order information and return policy details.

---

### 4. Return Items Selection (Item picker)

```typescript
import { ReturnItemsSelection } from "@/modules/account/components/return-items-selection";
import { useForm } from "react-hook-form";

const { control, watch } = useForm<ReturnFormData>();
const selectedItems = watch("items");

<ReturnItemsSelection
  orderItems={order.orderItems}
  control={control}
  selectedItemsCount={selectedItems.length}
/>
```

**Props:**
- `orderItems: IOrderItem[]` - Array of order items
- `control: Control<ReturnFormData>` - React Hook Form control
- `selectedItemsCount: number` - Number of selected items

**When to use:** When you need item selection with checkboxes and quantity controls.

---

### 5. Return Reason Form (Reason selection)

```typescript
import { ReturnReasonForm } from "@/modules/account/forms/return-order";

<ReturnReasonForm
  control={control}
  errors={errors}
  returnSettings={settingsData}
/>
```

**Props:**
- `control: Control<ReturnFormData>` - React Hook Form control
- `errors: FieldErrors<ReturnFormData>` - Form errors object
- `returnSettings?: IReturnSettings` - Settings containing reasons

**When to use:** When you need reason dropdown and comments textarea.

---

### 6. Return Attachments Upload (Image upload)

```typescript
import { ReturnAttachmentsUpload } from "@/modules/account/components/return-attachments-upload";

<ReturnAttachmentsUpload control={control} />
```

**Props:**
- `control: Control<ReturnFormData>` - React Hook Form control

**When to use:** When you need image upload for return requests (max 5 images, 5MB each).

---

### 7. Return Eligibility Hook (Business logic)

```typescript
import { useReturnEligibility } from "@/modules/account/forms/return-order";

const { eligibilityError, isEligible, checkEligibility } = useReturnEligibility({
  order: orderData,
  returnSettings: settingsData
});

if (!isEligible) {
  return <Alert>{eligibilityError}</Alert>;
}
```

**Parameters:**
- `order?: IOrder` - Order to check
- `returnSettings?: IReturnSettings` - Settings for validation

**Returns:**
- `eligibilityError: string | null` - Error message if not eligible
- `isEligible: boolean` - Whether return is allowed
- `checkEligibility: () => ReturnEligibility` - Function to manually check

**When to use:** Check if an order is eligible for return before showing form.

---

## 📦 Type Definitions

### ReturnFormData

```typescript
interface ReturnFormData {
  orderId: string;
  reason: string;
  reasonCategory?: string;
  comments?: string;
  items: {
    orderItemId: string;
    quantity: number;
    reason?: string;
  }[];
  attachments?: string[];
}
```

### ReturnEligibility

```typescript
interface ReturnEligibility {
  eligible: boolean;
  reason?: string;
}
```

---

## 🔗 Import Patterns

### Recommended (Barrel Imports)

```typescript
// Forms
import { 
  ReturnOrderForm, 
  ReturnReasonForm,
  useReturnEligibility,
  type ReturnFormData 
} from "@/modules/account/forms/return-order";

// Components
import { ReturnOrderInfo } from "@/modules/account/components/return-order-info";
import { ReturnItemsSelection } from "@/modules/account/components/return-items-selection";
import { ReturnAttachmentsUpload } from "@/modules/account/components/return-attachments-upload";

// Types
import { IOrder, IReturnSettings, ICreateReturnRequest } from "@/modules/types/order";
```

### Direct Imports (If needed)

```typescript
import { ReturnFormData } from "@/modules/account/forms/return-order/types";
import { useReturnEligibility } from "@/modules/account/forms/return-order/use-return-eligibility";
```

---

## 🎨 Example: Custom Return Form

Build your own return flow using individual components:

```typescript
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@mantine/core";
import { 
  ReturnOrderForm,
  useReturnEligibility,
  type ReturnFormData 
} from "@/modules/account/forms/return-order";
import { ReturnOrderInfo } from "@/modules/account/components/return-order-info";

export default function CustomReturnPage({ orderId }) {
  const { data: order } = useOrder(orderId);
  const { data: settings } = useReturnSettings();
  
  const { eligibilityError, isEligible } = useReturnEligibility({
    order,
    returnSettings: settings
  });

  if (!isEligible) {
    return <div>Not eligible: {eligibilityError}</div>;
  }

  return (
    <div>
      <h1>Custom Return Flow</h1>
      <ReturnOrderInfo order={order} returnSettings={settings} />
      <ReturnOrderForm
        order={order}
        returnSettings={settings}
      />
    </div>
  );
}
```

---

## 🧪 Testing Examples

### Test Eligibility Hook

```typescript
import { renderHook } from "@testing-library/react";
import { useReturnEligibility } from "@/modules/account/forms/return-order";

test("should return not eligible when returns disabled", () => {
  const { result } = renderHook(() => 
    useReturnEligibility({
      order: mockOrder,
      returnSettings: { enabled: false, allowReturnDays: 30, allowReturnDaysFrom: "order_date" }
    })
  );

  expect(result.current.isEligible).toBe(false);
  expect(result.current.eligibilityError).toBe("Returns are currently disabled");
});
```

### Test Return Order Info

```typescript
import { render, screen } from "@testing-library/react";
import { ReturnOrderInfo } from "@/modules/account/components/return-order-info";

test("should display order number and policy link", () => {
  render(
    <ReturnOrderInfo
      order={mockOrder}
      returnSettings={{ 
        enabled: true, 
        allowReturnDays: 30, 
        allowReturnDaysFrom: "order_date",
        policyLink: "https://example.com/policy"
      }}
    />
  );

  expect(screen.getByText(/Order #/)).toBeInTheDocument();
  expect(screen.getByText("View Return Policy")).toHaveAttribute("href", "https://example.com/policy");
});
```

---

## 🔍 Common Use Cases

### 1. Show Return Button on Order Card

```typescript
import { useReturnEligibility } from "@/modules/account/forms/return-order";

const OrderCard = ({ order, settings }) => {
  const { isEligible } = useReturnEligibility({ order, returnSettings: settings });

  return (
    <div>
      {/* Order details */}
      {isEligible && (
        <Button onClick={() => router.push(`/account/orders/${order.id}/return`)}>
          Return Order
        </Button>
      )}
    </div>
  );
};
```

### 2. Prefill Form from Draft

```typescript
const { control } = useForm<ReturnFormData>({
  defaultValues: {
    orderId: order.id,
    reason: savedDraft?.reason || "",
    comments: savedDraft?.comments || "",
    items: savedDraft?.items || [],
    attachments: savedDraft?.attachments || []
  }
});
```

### 3. Custom Validation

```typescript
const { control } = useForm<ReturnFormData>({
  defaultValues: { /* ... */ },
  mode: "onChange"
});

// Add custom validation rules
<Controller
  name="reason"
  control={control}
  rules={{ 
    required: "Please select a reason",
    validate: (value) => value !== "other" || "Please specify a reason"
  }}
  render={/* ... */}
/>
```

---

## 📚 Related Documentation

- [Full Refactoring Guide](./RETURN_ORDER_REFACTORING.md)
- [Refactoring Summary](./RETURN_ORDER_REFACTORING_SUMMARY.md)
- [Implementation Guide](./RETURN_ORDER_UI_IMPLEMENTATION.md)
- [Quick Start](./RETURN_ORDER_QUICK_START.md)

---

## 🆘 Troubleshooting

### "Cannot find module '@/modules/types/return-settings'"

**Solution:** Import from `@/modules/types/order` instead:
```typescript
import { IReturnSettings } from "@/modules/types/order";
```

### "Control is undefined"

**Solution:** Ensure you're passing React Hook Form's control object:
```typescript
const { control } = useForm<ReturnFormData>();
```

### "Items not selecting"

**Solution:** Make sure form field name matches:
```typescript
// Field name must be "items"
<Controller name="items" control={control} ... />
```

---

## 💡 Best Practices

1. **Always check eligibility** before showing return form
2. **Use barrel imports** for cleaner code
3. **Pass control object** from parent form to child components
4. **Let components handle their own logic** - ReturnOrderForm manages mutations internally
5. **Validate form data** before submission
6. **Show user feedback** on success/error (handled automatically by the form)

---

## 📊 Component Sizes

| Component | Lines | Purpose |
|-----------|-------|---------|
| `types.ts` | 17 | Type definitions |
| `use-return-eligibility.ts` | 77 | Business logic hook |
| `return-reason-form.tsx` | 59 | Reason selection |
| `return-order-form.tsx` | 105 | Main form with mutation |
| `return-order-info.tsx` | 51 | Order display |
| `return-items-selection.tsx` | 42 | Item picker |
| `return-attachments-upload.tsx` | 32 | Image upload |
| `return-order-form.tsx` (template) | 110 | Page template |

**Total: ~493 lines** (vs. 350 lines in monolithic version, better organized with single responsibility)

---

## ✅ Checklist for New Implementations

- [ ] Import required components
- [ ] Check return eligibility with hook
- [ ] Set up React Hook Form
- [ ] Handle form submission
- [ ] Add loading states
- [ ] Add error handling
- [ ] Test on different order states
- [ ] Verify image uploads work
- [ ] Test validation messages
- [ ] Check responsive design

---

**Last Updated:** 2024
**Version:** 1.0.0