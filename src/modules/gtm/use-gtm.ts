"use client";

import { useSession } from "@/modules/auth/queries/use-session";
import { ILineItem } from "@/modules/types/cart";
import { IProduct } from "@/modules/types/product";
import { useCallback } from "react";

// GTM DataLayer interface
interface GTMDataLayer {
  event: string;
  [key: string]: any;
}

// Enhanced GTM interface
interface GTMInstance {
  push: (data: GTMDataLayer) => void;
}

// Event properties interface
interface GTMEventProperties {
  [key: string]:
    | string
    | number
    | boolean
    | Date
    | string[]
    | object
    | null
    | undefined;
}

// E-commerce item interface for GTM
interface GTMEcommerceItem {
  item_id: string | number;
  item_name: string;
  item_category?: string;
  item_category2?: string;
  item_category3?: string;
  item_brand?: string;
  item_variant?: string;
  price: number;
  quantity: number;
  currency?: string;
}

// Purchase data interface
interface GTMPurchaseData {
  transaction_id: string;
  value: number;
  currency: string;
  items: GTMEcommerceItem[];
  coupon?: string;
  shipping?: number;
  tax?: number;
}

// Utility function to check if we're in browser environment
function isBrowser(): boolean {
  return typeof window !== "undefined";
}

// Utility function to safely push to dataLayer
function pushToDataLayer(data: GTMDataLayer) {
  if (!isBrowser()) return;

  if (typeof window.dataLayer === "undefined") {
    window.dataLayer = [];
  }

  try {
    window.dataLayer.push(data);
  } catch (err) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[useGTM] Failed to push to dataLayer", err);
    }
  }
}

// Convert product to GTM ecommerce item format
const convertProductToGTMItem = (
  product: IProduct,
  quantity: number = 1,
  variantId?: string | number
): GTMEcommerceItem => {
  const selectedVariant =
    product?.variants?.find((v) => v.id === variantId) ||
    product?.variants?.[0];

  return {
    item_id: variantId || product.id,
    item_name: product.title,
    item_category:
      product.breadCrumbs?.[0]?.label ||
      product.productCategories?.[0]?.category?.name,
    item_category2: product.breadCrumbs?.[1]?.label,
    item_category3: product.breadCrumbs?.[2]?.label,
    item_brand: product.brand?.title,
    item_variant: selectedVariant?.title,
    price: selectedVariant?.currentPrice || 0,
    quantity,
    currency: "INR",
  };
};

export function useGTM() {
  const { customer } = useSession();

  // Generic event tracking
  const trackEvent = useCallback(
    (eventName: string, parameters?: GTMEventProperties) => {
      pushToDataLayer({
        event: eventName,
        ...parameters,
      });
    },
    []
  );

  // Page view tracking
  const trackPageView = useCallback(
    (pagePath?: string, pageTitle?: string) => {
      pushToDataLayer({
        event: "page_view",
        page_path: pagePath || window.location.pathname,
        page_title: pageTitle || document.title,
        user_id: customer?.id,
      });
    },
    [customer?.id]
  );

  // Product view tracking
  const trackViewItem = useCallback(
    (product: IProduct, variantId?: string | number) => {
      const item = convertProductToGTMItem(product, 1, variantId);

      pushToDataLayer({
        event: "view_item",
        currency: "INR",
        value: item.price,
        items: [item],
        user_id: customer?.id,
      });
    },
    [customer?.id]
  );

  // Add to cart tracking
  const trackAddToCart = useCallback(
    (product: IProduct, quantity: number = 1, variantId?: string | number) => {
      const item = convertProductToGTMItem(product, quantity, variantId);

      pushToDataLayer({
        event: "add_to_cart",
        currency: "INR",
        value: item.price * quantity,
        items: [item],
        user_id: customer?.id,
      });
    },
    [customer?.id]
  );

  // Remove from cart tracking
  const trackRemoveFromCart = useCallback(
    (product: IProduct, quantity: number = 1, variantId?: string | number) => {
      const item = convertProductToGTMItem(product, quantity, variantId);

      pushToDataLayer({
        event: "remove_from_cart",
        currency: "INR",
        value: item.price * quantity,
        items: [item],
        user_id: customer?.id,
      });
    },
    [customer?.id]
  );

  // View cart tracking
  const trackViewCart = useCallback(
    (cartItems: ILineItem[], cartValue: number) => {
      const items: GTMEcommerceItem[] = cartItems.map((item) =>
        convertProductToGTMItem(
          item.product as IProduct,
          item.quantity,
          item.variantId
        )
      );

      pushToDataLayer({
        event: "view_cart",
        currency: "INR",
        value: cartValue,
        items,
        user_id: customer?.id,
      });
    },
    [customer?.id]
  );

  // Begin checkout tracking
  const trackBeginCheckout = useCallback(
    (cartItems: ILineItem[], cartValue: number) => {
      const items: GTMEcommerceItem[] = cartItems.map((item) =>
        convertProductToGTMItem(
          item.product as IProduct,
          item.quantity,
          item.variantId
        )
      );

      pushToDataLayer({
        event: "begin_checkout",
        currency: "INR",
        value: cartValue,
        items,
        user_id: customer?.id,
      });
    },
    [customer?.id]
  );

  // Purchase tracking
  const trackPurchase = useCallback(
    (purchaseData: GTMPurchaseData) => {
      pushToDataLayer({
        event: "purchase",
        transaction_id: purchaseData.transaction_id,
        value: purchaseData.value,
        currency: purchaseData.currency,
        items: purchaseData.items,
        coupon: purchaseData.coupon,
        shipping: purchaseData.shipping,
        tax: purchaseData.tax,
        user_id: customer?.id,
      });
    },
    [customer?.id]
  );

  // Search tracking
  const trackSearch = useCallback(
    (searchTerm: string, searchResults?: number) => {
      pushToDataLayer({
        event: "search",
        search_term: searchTerm,
        search_results: searchResults,
        user_id: customer?.id,
      });
    },
    [customer?.id]
  );

  // Login tracking
  const trackLogin = useCallback(
    (method?: string) => {
      pushToDataLayer({
        event: "login",
        method: method || "email",
        user_id: customer?.id,
      });
    },
    [customer?.id]
  );

  // Sign up tracking
  const trackSignUp = useCallback(
    (method?: string) => {
      pushToDataLayer({
        event: "sign_up",
        method: method || "email",
        user_id: customer?.id,
      });
    },
    [customer?.id]
  );

  // Add to wishlist tracking
  const trackAddToWishlist = useCallback(
    (product: IProduct, variantId?: string | number) => {
      const item = convertProductToGTMItem(product, 1, variantId);

      pushToDataLayer({
        event: "add_to_wishlist",
        currency: "INR",
        value: item.price,
        items: [item],
        user_id: customer?.id,
      });
    },
    [customer?.id]
  );

  // Share tracking
  const trackShare = useCallback(
    (contentType: string, itemId: string, method?: string) => {
      pushToDataLayer({
        event: "share",
        content_type: contentType,
        item_id: itemId,
        method: method || "unknown",
        user_id: customer?.id,
      });
    },
    [customer?.id]
  );

  // Custom event tracking with user context
  const trackCustomEvent = useCallback(
    (eventName: string, parameters?: GTMEventProperties) => {
      pushToDataLayer({
        event: eventName,
        user_id: customer?.id,
        ...parameters,
      });
    },
    [customer?.id]
  );

  // Check if GTM is ready
  const isReady = useCallback(() => {
    return isBrowser() && typeof window.dataLayer !== "undefined";
  }, []);

  return {
    // Core methods
    isReady,
    trackEvent,
    trackCustomEvent,

    // Page tracking
    trackPageView,

    // E-commerce tracking
    trackViewItem,
    trackAddToCart,
    trackRemoveFromCart,
    trackViewCart,
    trackBeginCheckout,
    trackPurchase,

    // User actions
    trackSearch,
    trackLogin,
    trackSignUp,
    trackAddToWishlist,
    trackShare,
  } as const;
}

// Add TypeScript global window interface
declare global {
  interface Window {
    dataLayer: GTMDataLayer[];
  }
}
