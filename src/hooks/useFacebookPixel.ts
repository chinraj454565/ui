import { useCallback } from "react";
import { useFacebookPixel as useFacebookPixelProvider } from "../providers/facebook-pixel-provider";
import { FacebookStoreSettings } from "../api/clients/FacebookClient";

export interface UseFacebookPixelOptions {
  // Options can be kept for backward compatibility but not used anymore
  apiEndpoint?: string;
  debug?: boolean;
}

export interface FacebookPixelHook {
  pixel: any; // Using any for the pixel instance
  isInitialized: boolean;
  isEnabled: boolean;
  settings: FacebookStoreSettings | null;
  refreshSettings: () => Promise<void>;
  trackPageView: (customerId?: string) => Promise<void>;
  trackViewContent: (data: {
    productId: string;
    productName: string;
    category?: string;
    value?: number;
    currency?: string;
    customerId?: string;
  }) => Promise<void>;
  trackAddToCart: (data: {
    productId: string;
    productName: string;
    quantity: number;
    value: number;
    currency?: string;
    customerId?: string;
  }) => Promise<void>;
  trackInitiateCheckout: (data: {
    value: number;
    currency?: string;
    numItems: number;
    customerId?: string;
  }) => Promise<void>;
  trackPurchase: (data: {
    orderId: string;
    value: number;
    currency?: string;
    productIds: string[];
    numItems: number;
    customerId?: string;
  }) => Promise<void>;
  trackSearch: (data: {
    searchString: string;
    customerId?: string;
  }) => Promise<void>;
  trackCompleteRegistration: (customerId: string) => Promise<void>;
  trackAddToWishlist: (data: {
    productId: string;
    productName: string;
    value?: number;
    currency?: string;
    customerId?: string;
  }) => Promise<void>;
}

/**
 * React hook for Facebook Pixel integration
 * Now uses the provider context for settings and pixel instance
 */
export const useFacebookPixel = (
  options: UseFacebookPixelOptions = {}
): FacebookPixelHook => {
  const { pixel, settings, isLoaded } = useFacebookPixelProvider();

  // Refresh settings - delegate to provider
  const refreshSettings = useCallback(async () => {
    if (pixel) {
      await pixel.refreshSettings();
    }
  }, [pixel]);

  // Track page view
  const trackPageView = useCallback(
    async (customerId?: string) => {
      if (!pixel) return;
      await pixel.trackPageView(customerId);
    },
    [pixel]
  );

  // Track view content
  const trackViewContent = useCallback(
    async (data: {
      productId: string;
      productName: string;
      category?: string;
      value?: number;
      currency?: string;
      customerId?: string;
    }) => {
      if (!pixel) return;
      await pixel.trackViewContent(data);
    },
    [pixel]
  );

  // Track add to cart
  const trackAddToCart = useCallback(
    async (data: {
      productId: string;
      productName: string;
      quantity: number;
      value: number;
      currency?: string;
      customerId?: string;
    }) => {
      if (!pixel) return;
      await pixel.trackAddToCart(data);
    },
    [pixel]
  );

  // Track initiate checkout
  const trackInitiateCheckout = useCallback(
    async (data: {
      value: number;
      currency?: string;
      numItems: number;
      customerId?: string;
    }) => {
      if (!pixel) return;
      await pixel.trackInitiateCheckout(data);
    },
    [pixel]
  );

  // Track purchase
  const trackPurchase = useCallback(
    async (data: {
      orderId: string;
      value: number;
      currency?: string;
      productIds: string[];
      numItems: number;
      customerId?: string;
    }) => {
      if (!pixel) return;
      await pixel.trackPurchase(data);
    },
    [pixel]
  );

  // Track search
  const trackSearch = useCallback(
    async (data: { searchString: string; customerId?: string }) => {
      if (!pixel) return;
      await pixel.trackSearch(data);
    },
    [pixel]
  );

  // Track complete registration
  const trackCompleteRegistration = useCallback(
    async (customerId: string) => {
      if (!pixel) return;
      await pixel.trackCompleteRegistration(customerId);
    },
    [pixel]
  );

  // Track add to wishlist
  const trackAddToWishlist = useCallback(
    async (data: {
      productId: string;
      productName: string;
      value?: number;
      currency?: string;
      customerId?: string;
    }) => {
      if (!pixel) return;
      await pixel.trackAddToWishlist(data);
    },
    [pixel]
  );

  return {
    pixel,
    isInitialized: isLoaded && !!pixel,
    isEnabled: settings?.pixel?.pixelEnabled || false,
    settings,
    refreshSettings,
    trackPageView,
    trackViewContent,
    trackAddToCart,
    trackInitiateCheckout,
    trackPurchase,
    trackSearch,
    trackCompleteRegistration,
    trackAddToWishlist,
  };
};

export default useFacebookPixel;
