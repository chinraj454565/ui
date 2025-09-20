"use client";

// Lightweight React hook for Facebook Pixel events
// Assumes the Pixel base code is already injected in <head> and global fbq is available

// Declare fbq on the window to satisfy TypeScript
declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

export type PixelParams = Record<string, any>;

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function callFbq(
  action: "track" | "trackCustom",
  event: string,
  params?: PixelParams
) {
  if (!isBrowser()) return;
  if (typeof window.fbq !== "function") {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `[usePixel] fbq is not available yet. Skipping ${action}(${event}).`
      );
    }
    return;
  }
  try {
    if (params && Object.keys(params).length > 0) {
      window.fbq(action, event, params);
    } else {
      window.fbq(action, event);
    }
  } catch (err) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`[usePixel] Failed to send ${action}(${event})`, err);
    }
  }
}

export function usePixel() {
  // Standard events
  const trackPurchase = (
    params: { value: number; currency: string } & PixelParams
  ) => {
    callFbq("track", "Purchase", params);
  };

  const trackInitiateCheckout = (params?: PixelParams) => {
    callFbq("track", "InitiateCheckout", params);
  };

  const trackAddToCart = (params?: PixelParams) => {
    callFbq("track", "AddToCart", params);
  };

  const trackCompleteRegistration = (params?: PixelParams) => {
    callFbq("track", "CompleteRegistration", params);
  };

  // Custom events
  const trackViewCart = (params?: PixelParams) => {
    callFbq("trackCustom", "ViewCart", params);
  };

  // Generic helpers (optional)
  const track = (eventName: string, params?: PixelParams) => {
    callFbq("track", eventName, params);
  };

  const trackCustom = (eventName: string, params?: PixelParams) => {
    callFbq("trackCustom", eventName, params);
  };

  const isReady = () => isBrowser() && typeof window.fbq === "function";

  return {
    isReady,
    // Ecommerce-focused helpers
    trackPurchase,
    trackInitiateCheckout,
    trackAddToCart,
    trackCompleteRegistration,
    trackViewCart,
    // Generic
    track,
    trackCustom,
  } as const;
}
