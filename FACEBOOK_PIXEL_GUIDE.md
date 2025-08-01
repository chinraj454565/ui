# Facebook Pixel Integration Implementation Guide

## Overview

This guide explains how to implement Facebook Pixel tracking across the Beauty Barn ecommerce platform, including both client-side pixel events and server-side Conversion API events.

## Prerequisites

1. **Environment Variables** (Add to `.env.local` in UI project):
```bash
NEXT_PUBLIC_FACEBOOK_PIXEL_ID=your_pixel_id_here
NEXT_PUBLIC_API_URL=http://localhost:8080
```

2. **Facebook Settings** configured in admin panel with:
   - Valid access token
   - Pixel ID
   - Pixel enabled
   - Conversion API enabled (optional but recommended)

## Basic Implementation

### 1. App-Level Integration

Add the FacebookPixelProvider to your main app layout:

```tsx
// app/layout.tsx or _app.tsx
import { FacebookPixelProvider } from '../components/FacebookPixelProvider';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <FacebookPixelProvider enabled={true}>
          {children}
        </FacebookPixelProvider>
      </body>
    </html>
  );
}
```

### 2. Component-Level Tracking

#### Product Page Example:

```tsx
// components/ProductPage.tsx
import { useFacebookPixel } from '../hooks/useFacebookPixel';
import { useEffect } from 'react';

interface ProductPageProps {
  product: {
    id: string;
    name: string;
    price: number;
    category: string;
  };
  user?: {
    id: string;
  };
}

export default function ProductPage({ product, user }: ProductPageProps) {
  const { trackViewContent } = useFacebookPixel();

  useEffect(() => {
    // Track product view when component mounts
    trackViewContent({
      productId: product.id,
      productName: product.name,
      category: product.category,
      value: product.price,
      currency: 'INR',
      customerId: user?.id,
    });
  }, [product.id, trackViewContent, user?.id]);

  return (
    <div>
      <h1>{product.name}</h1>
      <p>Price: ₹{product.price}</p>
      {/* Rest of component */}
    </div>
  );
}
```

## Common Use Cases

- **Page Views**: Automatically tracked when FacebookPixelProvider is used
- **Product Views**: Track when users visit product pages
- **Add to Cart**: Track when items are added to cart
- **Search**: Track search queries
- **Checkout**: Track checkout initiation and completion
- **Registration**: Track user signups
- **Wishlist**: Track wishlist additions

## Monitoring

Access the admin dashboard at `/admin/facebook` to monitor:
- Real-time event statistics
- Pixel event logs
- Sync status and errors
- Performance metrics

## Best Practices

1. Always respect user privacy and consent
2. Use consistent event IDs to avoid duplicates
3. Implement proper error handling
4. Test in development with debug mode enabled
5. Monitor events via the admin dashboard
