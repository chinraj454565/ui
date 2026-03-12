# Return Order UI Implementation Summary

## ✅ Completed Implementation

### 1. Type Definitions
**File:** `ui/src/modules/types/order.ts`

Added the following types:
- `ReturnOrderStatus` enum (REQUESTED, APPROVED, REJECTED, INITIATED, COMPLETED, CANCELLED)
- `IReturnOrderItem` interface
- `IReturnAttachment` interface
- `IReturnOrder` interface
- `IReturnSettings` interface
- `ICreateReturnRequest` interface
- Updated `OrderStatus` enum with return statuses (RETURN_REQUESTED, RETURN_APPROVED, RETURN_INITIATED, RETURNED)

### 2. API Client
**Files:**
- `ui/src/api/clients/ReturnOrderClient.ts` - Main client class
- `ui/src/api/clients/return-order-client.ts` - Client instance export

**Endpoints Implemented:**
- `createReturnRequest(payload)` - POST /store/returns
- `getCustomerReturns(params)` - GET /store/returns
- `getReturnSettings()` - GET /store/returns/settings
- `getReturnDetails(id)` - GET /store/returns/:id
- `cancelReturnRequest(id, payload)` - POST /store/returns/:id/cancel

### 3. React Query Hooks
**Files:**
- `ui/src/modules/account/queries/use-return-settings.ts` - Fetch return settings
- `ui/src/modules/account/mutations/use-create-return-request.ts` - Create return request with error handling and cache invalidation

### 4. Reusable Components

#### Image Upload Component
**File:** `ui/src/modules/common/components/image-upload-input.tsx`

Features:
- Generic component using React Hook Form
- Supports multiple file uploads (configurable maxCount)
- Image validation (type and size)
- Preview with picture-card layout
- Drag and drop support
- Progress indicator with custom colors
- Error handling and display
- Configurable max file size

#### Return Order Item Card
**File:** `ui/src/modules/account/components/return-order-item-card.tsx`

Features:
- Checkbox selection for items
- Displays product image, title, description
- Shows available quantity (excluding already returned)
- Integrated with React Hook Form
- Automatically filters out fully returned items

### 5. Main Return Order Form Template
**File:** `ui/src/modules/account/templates/return-order-form.tsx`

Features:
- **Eligibility Checking:**
  - Validates return settings are enabled
  - Checks order status (COMPLETED/DELIVERED only)
  - Validates return window based on settings
  - Shows clear error messages for ineligible orders

- **Form Sections:**
  1. Order Information Card
     - Order number and placement date
     - Current order status badge
     - Return policy information with link
  
  2. Item Selection Card
     - List of returnable items
     - Checkbox selection
     - Quantity display
     - Alert if no items selected
  
  3. Return Reason Card
     - Dynamic reason dropdown (from settings)
     - Additional comments textarea
     - Form validation
  
  4. Image Upload Card
     - Optional attachments (up to 5 images)
     - 5MB per file limit
     - Drag and drop support

- **Form Behavior:**
  - Client-side validation
  - Loading states during submission
  - Success redirect to order details
  - Error toast notifications
  - Breadcrumb navigation
  - Back button with confirmation

### 6. Updated Order Card Component
**File:** `ui/src/modules/account/components/order-card.tsx`

New Features:
- Return eligibility check logic
- Return order status badges with colors:
  - RETURN_REQUESTED: yellow
  - RETURN_APPROVED: blue
  - RETURN_INITIATED: cyan
  - RETURNED: green
- "Return Order" button (orange outline)
- Shows return status badge on order card
- Hides tracking/cancel buttons for return orders
- Integrates with return settings

### 7. Order Tabs Update
**File:** `ui/src/modules/account/components/tabs.tsx`

Added:
- "Return Orders" tab
- Status filter for returns

### 8. Orders Query Update
**File:** `ui/src/modules/account/queries/use-orders.tsx`

Added:
- "returns" to OrderStatus type
- Allows filtering orders by return status

### 9. Page Routes
**File:** `ui/src/app/(routes)/(main-layout)/account/orders/[orderId]/return/page.tsx`

Features:
- Dynamic route for order ID
- Renders ReturnOrderTemplate
- Proper container layout

## 🎨 UI/UX Features

### Design Consistency
- Follows existing BeautyBarn design patterns
- Uses Mantine UI components
- Matches color scheme (pink/primary colors)
- Consistent card layouts and spacing
- Mobile responsive design

### User Experience
- Clear breadcrumb navigation
- Informative alerts and messages
- Disabled states for ineligible orders
- Loading indicators
- Form validation feedback
- Success/error toast notifications
- Back button with navigation

### Return Eligibility Display
- Shows return window information
- Links to return policy
- Clear eligibility errors
- Automatic date calculations
- Considers delivery vs order date based on settings

## 🔄 Return Order Flow

### Customer Journey:
1. Navigate to Order History (`/account/orders`)
2. View completed/delivered order
3. See "Return Order" button (if eligible)
4. Click to navigate to return form
5. Select items to return
6. Provide reason and optional comments
7. Upload optional images
8. Submit return request
9. Redirect to order details with updated status

### Order Card States:
- **Normal Order:** Shows track/cancel buttons
- **Eligible for Return:** Shows "Return Order" button
- **Return Requested:** Shows yellow "RETURN REQUESTED" badge
- **Return Approved:** Shows blue "RETURN APPROVED" badge
- **Return Initiated:** Shows cyan "RETURN INITIATED" badge
- **Returned:** Shows green "RETURNED" badge

## 📋 API Integration

### Headers & Authentication
- Uses existing `af` (axios instance with credentials)
- Automatic JWT token handling
- Session management integration

### Image Upload
- Endpoint: `/api/v1/store/image/upload`
- Method: POST (multipart/form-data)
- Returns: `{ data: { url: string } }`
- Used for return attachments

### Error Handling
- API errors shown via toast
- Form validation errors inline
- Network error handling
- Response error messages displayed

## 🔒 Validation Rules

### Return Eligibility:
- Returns must be enabled in settings
- Order status: COMPLETED or DELIVERED only
- Within return window (configurable days)
- Based on order date or delivery date (configurable)
- Not already in return process

### Form Validation:
- At least one item must be selected
- Return reason is required
- Comments are optional
- Images are optional (max 5, 5MB each)
- Only image files accepted

### Item Validation:
- Only shows items with available quantity
- Excludes fully returned items
- Validates quantity limits

## 🚀 How to Use

### For Customers:
1. Go to **Account > Orders**
2. Find completed/delivered order
3. Click **"Return Order"** button (if eligible)
4. Select items to return
5. Choose reason from dropdown
6. Add comments if needed
7. Upload images if needed
8. Click **"Submit Return Request"**

### Return Status Tracking:
- View all return orders in **"Return Orders"** tab
- Status badges show current state
- Return orders show in main orders list with badges

### Settings Requirements:
Admin must configure in backend:
- Enable returns
- Set return window (days)
- Set reference date (order or delivery)
- Define return reasons list
- Set return policy link (optional)

## 📁 File Structure

```
ui/src/
├── api/
│   └── clients/
│       ├── ReturnOrderClient.ts          # API client class
│       └── return-order-client.ts        # Client instance
├── modules/
│   ├── types/
│   │   └── order.ts                      # Return types added
│   ├── common/
│   │   └── components/
│   │       └── image-upload-input.tsx    # Reusable upload component
│   └── account/
│       ├── components/
│       │   ├── order-card.tsx            # Updated with return button
│       │   ├── tabs.tsx                  # Added return tab
│       │   └── return-order-item-card.tsx # Item selection card
│       ├── templates/
│       │   └── return-order-form.tsx     # Main return form
│       ├── queries/
│       │   ├── use-return-settings.ts    # Fetch settings
│       │   └── use-orders.tsx            # Updated with returns filter
│       └── mutations/
│           └── use-create-return-request.ts # Create return mutation
└── app/
    └── (routes)/(main-layout)/account/orders/
        └── [orderId]/return/
            └── page.tsx                  # Return page route
```

## ✨ Key Features Highlights

1. **Fully Type-Safe:** All TypeScript interfaces defined
2. **Reusable Components:** Image upload can be used elsewhere
3. **Error Handling:** Comprehensive error states
4. **Loading States:** All async operations show loading
5. **Mobile Responsive:** Works on all screen sizes
6. **Accessibility:** Proper labels and ARIA attributes
7. **Performance:** Query caching with React Query
8. **User Feedback:** Toast notifications for all actions
9. **Navigation:** Breadcrumbs and back button
10. **Data Validation:** Client and server-side validation

## 🎯 Future Enhancements (Optional)

- View return request details page
- Cancel return request from customer side
- Return request history timeline
- Email notifications integration
- Return shipping label generation
- Return status tracking
- Refund status display
- Return analytics dashboard

## 📝 Testing Checklist

- [ ] Create return request for eligible order
- [ ] Verify eligibility validation works
- [ ] Test item selection/deselection
- [ ] Upload images (multiple)
- [ ] Submit form with all fields
- [ ] Submit form with minimum fields
- [ ] Test form validation errors
- [ ] Test return button visibility
- [ ] Test return status badges
- [ ] Test return orders tab filter
- [ ] Test mobile responsiveness
- [ ] Test back button navigation
- [ ] Test breadcrumb navigation
- [ ] Verify API error handling
- [ ] Check loading states

## 🔗 Related Documentation

- See `RETURN_ORDER_ENDPOINTS.md` in api folder for backend endpoints
- See `RETURN_ORDER_IMPLEMENTATION.md` in api folder for backend details
- See `QUICK_REFERENCE.md` in api folder for deployment steps

---

**Implementation Date:** December 2024
**Status:** ✅ Complete and Ready for Testing
**Version:** 1.0