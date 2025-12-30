# Cart Best Paired Together - UI Implementation

## Overview
Added "Complete Your Look" section to the cart page that displays product recommendations based on ALL items in the cart. This appears before the "$100 Authentic" section.

## Files Created

### 1. Query Hook
**File**: `src/modules/cart/queries/use-best-paired-together.tsx`
- Uses React Query to fetch best paired products
- Takes cartId, page, and limit as parameters
- Automatically disabled if no cartId

### 2. Component
**File**: `src/modules/cart/components/best-paired-together.tsx`
- Displays products in horizontal swiper carousel
- Uses ProductHorizontalCard for consistent styling
- Shows shimmer loading states
- Titled "Complete Your Look" (vs "Frequently Bought Together" on product pages)

### 3. API Method
**Updated**: `src/api/clients/CartClient.ts`
- Added `getBestPairedTogether(cartId, page, limit)` method
- Calls `/store/carts/:id/best-paired` endpoint

## Integration

### Cart Template
**Updated**: `src/modules/cart/template/index.tsx`
- Imported BestPairedTogether component
- Added section after cost summary, before other sections
- Only renders when:
  - Cart exists
  - Cart has an ID
  - Cart has line items (not empty)

### Placement
```
Cart Items
↓
Cost Summary (Desktop)
↓
Cost Summary (Mobile)
↓
**Complete Your Look** ← NEW
↓
$100 Authentic Section
```

## Features

✅ **Conditional Rendering**: Only shows when cart has items  
✅ **Responsive Design**: Horizontal swiper with touch support  
✅ **Loading States**: Shimmer placeholders while fetching  
✅ **Lazy Loading**: Won't fetch unless cart has items  
✅ **Color Cycling**: Uses buttonColors for card styling  
✅ **Consistent UI**: Matches "Frequently Bought Together" design

## Component Props

```typescript
interface BestPairedTogetherProps {
  cartId: string | null | undefined
}
```

## Query Parameters

- **page**: 1 (default)
- **limit**: 10 (default)
- Returns paginated products with full details

## User Experience

1. User adds items to cart
2. "Complete Your Look" section appears
3. Shows products that pair well with **all** cart items
4. Products prioritized by:
   - How many cart items they pair with
   - Purchase frequency
   - Ranking position
5. User can add recommended products to cart directly from horizontal cards

## Differences from Product Page

| Feature | Product Page | Cart Page |
|---------|-------------|-----------|
| Title | "Frequently Bought Together" | "Complete Your Look" |
| Based On | Single product | All cart items |
| Endpoint | `/products/:id/frequently-bought` | `/carts/:id/best-paired` |
| Algorithm | Single product relations | Aggregated cart relations |
| Component | `SimilarProducts` | `BestPairedTogether` |

## Technical Details

- **Framework**: React with TypeScript
- **State Management**: React Query (TanStack Query)
- **Styling**: Tailwind CSS
- **Carousel**: Swiper.js via CustomSwiper wrapper
- **Cards**: ProductHorizontalCard component

## Future Enhancements

- Add "Add All to Cart" button
- Show bundle pricing
- Personalization based on customer history
- A/B test different titles
- Analytics tracking for recommendations

