 
import { useSession } from "@/modules/auth/queries/use-session"; 
import { ILineItem } from "@/modules/types/cart";
import { IProduct } from "@/modules/types/product";
import { useEffect, useState, useCallback } from "react";

// Umami generic event payload
interface UmamiEventData {
  [key: string]: string | number | boolean | null;
}

// Umami Instance Interface
interface UmamiInstance {
  track: (
    event_name: string | ((props: any) => any),
    event_data?: UmamiEventData
  ) => void;
  identify?: (sessionData: UmamiEventData) => void; // Available in Umami v2.9.0+
}

export function useUmami() {
  const [umamiInstance, setUmamiInstance] = useState<UmamiInstance | null>(
    null
  );
  // const { customer } = useSession();
const { customer, isAuthenticated } = useSession();

  useEffect(() => {
    // Guard clause for non-browser environments
    if (typeof window === "undefined") return;

    // Check if Umami is loaded
    // Note: Umami script injects 'umami' into window
    if (window.umami) {
      setUmamiInstance(window.umami);
    } else {
      // Optional: Add a listener or interval if Umami loads async/defer significantly later
      const checkForUmami = setInterval(() => {
        if (window.umami) {
          setUmamiInstance(window.umami);
          clearInterval(checkForUmami);
        }
      }, 1000);
      
      // Cleanup
      return () => clearInterval(checkForUmami);
    }
  }, []);

  // Sync Customer Data (Session Identification)
  // Note: Umami is privacy-first. 'identify' attaches data to the current session,
  // it does not create a permanent user profile like Klaviyo.
 useEffect(() => {
  if (isAuthenticated && customer?.id && umamiInstance?.identify) {
    umamiInstance.identify({
      userId: customer.id,
      email: customer.email, // optional (PII warning)
      name: `${customer.firstName} ${customer.lastName}`,
    })
  }
}, [isAuthenticated, customer, umamiInstance])


  // Core Track Method
const trackEvent = useCallback(
  (eventName: string, data?: UmamiEventData) => {
    if (!umamiInstance) return;

    umamiInstance.track(eventName, {
      ...data,

      // Attach user info explicitly (if you really need it)
      user_id: customer?.id || null,
      user_email: customer?.email || null,
      user_name: customer
        ? `${customer.firstName} ${customer.lastName}`
        : null,
    });
  },
  [umamiInstance, customer]
);


  // Track Viewed Product
  const trackViewedProduct = useCallback(
    (product: IProduct) => {
      if (!umamiInstance) return;

      const primaryVariant = product?.variants?.[0];
      const price = primaryVariant?.currentPrice || 0;

      // Flatten data for Umami (it prefers simple Key-Value pairs over nested objects)
      const eventData: UmamiEventData = {
        name: product.title,
        id: product.id,
        sku: primaryVariant?.sku || String(product.id),
        price: price,
        currency: "INR",
        category: product.brand?.title || "General",
        url: `${process.env.NEXT_PUBLIC_BASE_URL}/product/${product.handle}`,
      };

      trackEvent("Viewed Product", eventData);
    },
    [trackEvent, umamiInstance]
  );

  // Track Added To Cart
  const trackAddedToCart = useCallback(
    (
      product: IProduct,
      quantity: number = 1,
      variantId?: string | number,
      cartTotals?: { grandTotal?: number }
    ) => {
      const selectedVariant =
        product?.variants?.find((v) => v.id === variantId) ||
        product?.variants?.[0];
      const itemPrice = selectedVariant?.currentPrice || 0;

      const eventData: UmamiEventData = {
        product_name: product.title,
        product_id: product.id,
        variant_id: variantId || product.id,
        sku: selectedVariant?.sku || String(product.id),
        quantity: quantity,
        price: itemPrice,
        total_value: itemPrice * quantity,
        cart_total: cartTotals?.grandTotal || itemPrice * quantity,
        currency: "INR",
      };

      trackEvent("Added to Cart", eventData);
    },
    [trackEvent]
  );

  // Track Started Checkout
  const trackStartedCheckout = useCallback(
    (cartItems: any[], totalValue: number) => {
      const eventData: UmamiEventData = {
        total_value: totalValue,
        item_count: cartItems.length,
        currency: "INR",
        // Umami doesn't support arrays efficiently in values, 
        // so we join names or just track counts
        item_names_str: cartItems.map(i => i.ProductName).join(", ").slice(0, 500) // Truncate if too long
      };

      trackEvent("Started Checkout", eventData);
    },
    [trackEvent]
  );

  // Track Completed Order
  const trackPlacedOrder = useCallback(
    (orderId: string, orderValue: number) => {
      const eventData: UmamiEventData = {
        order_id: orderId,
        value: orderValue,
        currency: "INR",
      };

      trackEvent("Placed Order", eventData);
    },
    [trackEvent]
  );

  return {
    umamiInstance,
    trackEvent,
    trackViewedProduct,
    trackAddedToCart,
    trackStartedCheckout,
    trackPlacedOrder,
  };
}

// Add TypeScript global window interface
declare global {
  interface Window {
    umami: UmamiInstance;
  }
}
