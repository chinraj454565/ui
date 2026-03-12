# Return Order Feature - Quick Start Guide

## 🚀 Quick Start (5 Minutes)

### Step 1: Configure Backend Settings
Go to Admin Panel → Store Settings → Return Settings and configure:
```json
{
  "enabled": true,
  "allowReturnDays": 7,
  "allowReturnDaysFrom": "delivery_date",
  "policyLink": "https://beautybarn.in/return-policy",
  "reasons": [
    "Defective product",
    "Wrong item received",
    "Changed my mind",
    "Not as described",
    "Other"
  ]
}
```

### Step 2: Test Return Flow
1. Navigate to: `/account/orders`
2. Find a **COMPLETED** or **DELIVERED** order
3. Click the **"Return Order"** button (orange)
4. Select items to return
5. Choose a reason
6. (Optional) Upload images
7. Submit return request

### Step 3: Verify
- Return status badge appears on order card
- Return shows in "Return Orders" tab
- Order status updated to `RETURN_REQUESTED`

---

## 📁 File Structure (What Was Created)

```
ui/
├── src/
│   ├── api/clients/
│   │   ├── ReturnOrderClient.ts       ✨ NEW
│   │   └── return-order-client.ts     ✨ NEW
│   │
│   ├── modules/
│   │   ├── types/
│   │   │   └── order.ts               📝 UPDATED (added return types)
│   │   │
│   │   ├── common/components/
│   │   │   └── image-upload-input.tsx ✨ NEW (reusable)
│   │   │
│   │   └── account/
│   │       ├── components/
│   │       │   ├── order-card.tsx           📝 UPDATED
│   │       │   ├── tabs.tsx                 📝 UPDATED
│   │       │   └── return-order-item-card.tsx ✨ NEW
│   │       │
│   │       ├── templates/
│   │       │   └── return-order-form.tsx    ✨ NEW
│   │       │
│   │       ├── queries/
│   │       │   ├── use-orders.tsx           📝 UPDATED
│   │       │   └── use-return-settings.ts   ✨ NEW
│   │       │
│   │       └── mutations/
│   │           └── use-create-return-request.ts ✨ NEW
│   │
│   └── app/(routes)/(main-layout)/account/orders/
│       └── [orderId]/return/
│           └── page.tsx                ✨ NEW
│
└── Documentation/
    ├── RETURN_ORDER_UI_IMPLEMENTATION.md  ✨ NEW
    ├── RETURN_ORDER_CHECKLIST.md          ✨ NEW
    └── RETURN_ORDER_QUICK_START.md        ✨ NEW (this file)
```

---

## 🎯 Key Components Overview

### 1. API Client (`ReturnOrderClient.ts`)
```typescript
// Usage example
import { returnOrderClient } from "@/api/clients/return-order-client"

// Create return request
const result = await returnOrderClient.createReturnRequest({
  orderId: "order_123",
  reason: "Defective product",
  items: [{ orderItemId: "item_1", quantity: 1 }],
  attachments: ["https://..."]
})

// Get return settings
const settings = await returnOrderClient.getReturnSettings()
```

### 2. React Query Hooks
```typescript
// In your component
import { useReturnSettings } from "@/modules/account/queries/use-return-settings"
import { useCreateReturnRequest } from "@/modules/account/mutations/use-create-return-request"

const { data: settings } = useReturnSettings()
const createReturn = useCreateReturnRequest()

createReturn.mutate(payload, {
  onSuccess: () => router.push("/account/orders")
})
```

### 3. Reusable Image Upload Component
```typescript
import { ImageUploadInput } from "@/modules/common/components/image-upload-input"

<ImageUploadInput
  control={control}
  name="attachments"
  maxCount={5}
  maxSize={5}
  label="Upload Images"
  description="Maximum 5 images, 5MB each"
/>
```

### 4. Return Order Form Template
```typescript
import ReturnOrderTemplate from "@/modules/account/templates/return-order-form"

<ReturnOrderTemplate orderId={orderId} />
```

---

## 🔄 Return Order Flow

```
┌─────────────────────────────────────────────────────────────┐
│ 1. CUSTOMER: Views Order History                           │
│    /account/orders                                          │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. CUSTOMER: Sees "Return Order" Button                    │
│    - Only on COMPLETED/DELIVERED orders                     │
│    - Only within return window                              │
│    - Button color: Orange (outline)                         │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. CUSTOMER: Clicks "Return Order"                         │
│    Navigate to: /account/orders/{orderId}/return           │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. SYSTEM: Checks Eligibility                              │
│    ✓ Returns enabled?                                       │
│    ✓ Order status = COMPLETED/DELIVERED?                   │
│    ✓ Within return window?                                  │
│    ✗ Show error if not eligible                            │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ 5. CUSTOMER: Fills Return Form                             │
│    □ Select items (checkbox)                                │
│    □ Choose reason (dropdown)                               │
│    □ Add comments (optional)                                │
│    □ Upload images (optional, max 5)                        │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ 6. CUSTOMER: Submits Form                                  │
│    POST /api/v1/store/returns                              │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ 7. SYSTEM: Creates Return Request                          │
│    - Status: REQUESTED                                      │
│    - Order status: RETURN_REQUESTED                         │
│    - Email notification sent (future)                       │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ 8. CUSTOMER: Redirected to Order Details                   │
│    - Yellow badge: "RETURN REQUESTED"                       │
│    - Visible in "Return Orders" tab                         │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 UI Components & Styling

### Return Button (Order Card)
- **Color**: Orange outline (`color="orange"`)
- **Text**: "Return Order"
- **Visibility**: Only on eligible orders
- **Size**: Extra small (`size="xs"`)
- **Full width**: Yes

### Return Status Badges
```typescript
RETURN_REQUESTED → Yellow badge
RETURN_APPROVED  → Blue badge
RETURN_INITIATED → Cyan badge
RETURNED         → Green badge
```

### Return Orders Tab
- **Position**: 4th tab (after Orders, Not Shipped, Cancelled)
- **Label**: "Return Orders"
- **Filter**: Shows orders with return statuses

### Return Form Layout
1. **Breadcrumb Navigation** (top)
2. **Header** with back button + title
3. **Order Info Card** (order #, date, status, policy link)
4. **Items Selection Card** (checkboxes + product cards)
5. **Return Reason Card** (dropdown + textarea)
6. **Image Upload Card** (drag & drop)
7. **Action Buttons** (Cancel + Submit)

---

## 🔧 Configuration Examples

### Minimal Configuration
```json
{
  "enabled": true,
  "allowReturnDays": 7,
  "allowReturnDaysFrom": "delivery_date"
}
```

### Full Configuration
```json
{
  "enabled": true,
  "policyLink": "https://beautybarn.in/return-policy",
  "allowReturnDays": 7,
  "allowReturnDaysFrom": "delivery_date",
  "reasons": [
    "Defective product",
    "Wrong item received",
    "Changed my mind",
    "Not as described",
    "Size/fit issue",
    "Quality not as expected",
    "Arrived too late",
    "Found better price elsewhere",
    "Other"
  ]
}
```

### Configuration Options

| Field | Type | Required | Options | Description |
|-------|------|----------|---------|-------------|
| `enabled` | boolean | Yes | true/false | Enable/disable returns |
| `allowReturnDays` | number | Yes | 1-365 | Days allowed for returns |
| `allowReturnDaysFrom` | string | Yes | "order_date" \| "delivery_date" | Reference date |
| `policyLink` | string | No | URL | Link to return policy |
| `reasons` | string[] | No | Array of strings | Predefined reasons |

---

## ✅ Testing Checklist

### Happy Path
- [ ] Order is COMPLETED or DELIVERED
- [ ] Within return window (7 days)
- [ ] Return button visible and clickable
- [ ] Form loads successfully
- [ ] Can select items
- [ ] Can choose reason
- [ ] Can upload images
- [ ] Form submits successfully
- [ ] Status badge updates
- [ ] Appears in Return Orders tab

### Error Cases
- [ ] Order not eligible → Shows error alert
- [ ] No items selected → Shows warning
- [ ] No reason selected → Form validation error
- [ ] Upload non-image → Shows error toast
- [ ] Upload >5MB → Shows error toast
- [ ] Network error → Shows error toast
- [ ] API error → Shows error toast

### Edge Cases
- [ ] Order with 1 item
- [ ] Order with multiple items
- [ ] Order with some items already returned
- [ ] Return window expires today
- [ ] No delivery date (order_date mode)
- [ ] Mobile view
- [ ] Slow network (loading states)

---

## 🐛 Common Issues & Solutions

### Issue: Return button not showing
**Check:**
1. Is order status COMPLETED or DELIVERED?
2. Is return window still valid?
3. Are return settings enabled?
4. Is customer authenticated?

**Solution:**
```typescript
// Debug in browser console
const order = /* your order object */
const settings = /* return settings */

console.log({
  status: order.status,
  referenceDate: order.deliveredAt || order.paidAt || order.createdAt,
  daysSince: dayjs().diff(dayjs(referenceDate), 'day'),
  allowedDays: settings.allowReturnDays,
  eligible: daysSince <= settings.allowReturnDays
})
```

### Issue: Form submission fails
**Check:**
1. Network tab in browser dev tools
2. API endpoint availability
3. Request payload format
4. Authentication token

**Solution:**
```typescript
// Check mutation error
createReturn.mutate(payload, {
  onError: (error) => {
    console.error('Return creation failed:', error)
    console.log('Response:', error.response?.data)
  }
})
```

### Issue: Images not uploading
**Check:**
1. File size (<5MB)
2. File type (images only)
3. Upload endpoint working
4. Network permissions

**Solution:**
```typescript
// Test upload endpoint directly
const formData = new FormData()
formData.append('file', imageFile)

fetch('/api/v1/store/image/upload', {
  method: 'POST',
  body: formData,
  credentials: 'include'
})
```

---

## 📊 API Endpoints Reference

### Create Return Request
```http
POST /api/v1/store/returns
Content-Type: application/json

{
  "orderId": "order_123",
  "reason": "Defective product",
  "reasonCategory": "defective",
  "comments": "The product arrived damaged",
  "items": [
    {
      "orderItemId": "item_1",
      "quantity": 1,
      "reason": "Damaged on arrival"
    }
  ],
  "attachments": [
    "assets/images/return-123.jpg"
  ]
}
```

### Get Return Settings
```http
GET /api/v1/store/returns/settings
```

### Get Customer Returns
```http
GET /api/v1/store/returns?page=1&limit=10
```

### Upload Image
```http
POST /api/v1/store/image/upload
Content-Type: multipart/form-data

file: <binary>
```

---

## 🎓 Developer Tips

### 1. Debugging Return Eligibility
Add temporary logging in `return-order-form.tsx`:
```typescript
console.log('Eligibility Check:', {
  enabled: returnSettings?.enabled,
  orderStatus: order?.status,
  referenceDate,
  daysSince,
  allowedDays: returnSettings?.allowReturnDays
})
```

### 2. Testing Without Real Orders
Mock the order response in `use-order.ts`:
```typescript
// For testing only
return {
  data: {
    data: mockOrderData
  },
  isLoading: false
}
```

### 3. Custom Return Reasons
Pass custom reasons to the API:
```typescript
const customReasons = [
  "Custom Reason 1",
  "Custom Reason 2"
]
```

### 4. Styling Customization
Adjust colors in order-card.tsx:
```typescript
const getReturnStatusColor = () => {
  switch (order.status) {
    case OrderStatus.RETURN_REQUESTED:
      return "yellow" // Change to your brand color
    // ...
  }
}
```

---

## 📚 Related Documentation

- **Backend API**: See `api/RETURN_ORDER_ENDPOINTS.md`
- **Implementation Details**: See `ui/RETURN_ORDER_UI_IMPLEMENTATION.md`
- **Testing Checklist**: See `ui/RETURN_ORDER_CHECKLIST.md`
- **Backend Setup**: See `api/RETURN_ORDER_IMPLEMENTATION.md`

---

## 🚀 Next Steps

1. **Test thoroughly** using the checklist above
2. **Configure settings** in admin panel
3. **Deploy to staging** for QA testing
4. **Gather user feedback** from test users
5. **Monitor logs** for any issues
6. **Deploy to production** after approval

---

**Created**: December 2024  
**Version**: 1.0  
**Status**: Ready for Testing