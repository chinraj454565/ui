import { api } from "@/api";

/**
 * Facebook Pixel integration for Beauty Barn
 * Handles both client-side pixel events and server-side Conversion API events
 */

// Extend global Window interface for fbq
declare global {
  interface Window {
    fbq: any;
    _fbq: any;
  }
}

export interface FacebookSettings {
  id: string;
  pixelId?: string;
  pixelEnabled: boolean;
  conversionApiEnabled: boolean;
  testEventCode?: string;
  currency: string;
  pixelEventsConfig?: Record<string, any>;
  isAuthenticated: boolean;
}

export interface FacebookPixelConfig {
  apiEndpoint: string;
  enabled?: boolean;
  debug?: boolean;
  // Remove pixelId from config as it will come from settings
}

export interface PixelEventData {
  eventName: string;
  customerId?: string;
  sessionId?: string;
  eventData?: Record<string, any>;
  userAgent?: string;
  ipAddress?: string;
  fbp?: string;
  fbc?: string;
}

export class FacebookPixel {
  private config: FacebookPixelConfig;
  private settings: FacebookSettings | null = null;
  private initialized = false;
  private queue: PixelEventData[] = [];

  constructor(config: FacebookPixelConfig) {
    this.config = config;

    if (typeof window !== "undefined") {
      this.initializeWithSettings();
    }
  }

  /**
   * Fetch Facebook settings from the API and initialize pixel
   */
  private async initializeWithSettings(): Promise<void> {
    try {
      const settings = await this.fetchSettings();
      if (settings && settings.pixelEnabled && settings.pixelId) {
        this.settings = settings;
        this.initializePixel();
      } else {
        if (this.config.debug) {
          console.log("Facebook Pixel not enabled or configured");
        }
      }
    } catch (error) {
      console.error("Failed to fetch Facebook settings:", error);
    }
  }

  /**
   * Fetch Facebook settings from the store API
   */
  private async fetchSettings(): Promise<FacebookSettings | null> {
    try {
      const storeSettings = await api.facebook.getPixelSettings();
      // Transform store settings to match the expected interface
      return {
        id: "store-settings",
        pixelId: storeSettings.pixel.pixelId,
        pixelEnabled: storeSettings.pixel.pixelEnabled,
        conversionApiEnabled: storeSettings.pixel.conversionApiEnabled,
        testEventCode: storeSettings.pixel.testEventCode,
        currency: "INR", // Default currency for store
        pixelEventsConfig: storeSettings.pixel.pixelEventsConfig,
        isAuthenticated: !!storeSettings.pixel.pixelId,
      };
    } catch (error) {
      console.error("Error fetching Facebook settings:", error);
      return null;
    }
  }

  /**
   * Initialize Facebook Pixel base code
   */
  private initializePixel(): void {
    if (
      this.initialized ||
      typeof window === "undefined" ||
      !this.settings?.pixelId
    )
      return;

    // Load Facebook Pixel base code
    (function (f: any, b: any, e: any, v: any, n: any, t: any, s: any) {
      if (f.fbq) return;
      n = f.fbq = function (...args: any[]) {
        n.callMethod ? n.callMethod.apply(n, args) : n.queue.push(args);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(
      window,
      document,
      "script",
      "https://connect.facebook.net/en_US/fbevents.js",
      undefined,
      undefined,
      undefined
    );

    // Initialize pixel
    window.fbq("init", this.settings.pixelId);

    if (this.config.debug) {
      console.log("Facebook Pixel initialized:", this.settings.pixelId);
    }

    this.initialized = true;

    // Process queued events
    this.queue.forEach((event) => this.trackEvent(event));
    this.queue = [];
  }

  /**
   * Track a Facebook Pixel event
   */
  async trackEvent(data: PixelEventData): Promise<void> {
    if (!this.settings?.pixelEnabled) return;

    // Queue event if not initialized yet
    if (!this.initialized) {
      this.queue.push(data);
      return;
    }

    try {
      // Client-side pixel tracking
      if (typeof window !== "undefined" && window.fbq) {
        if (data.eventData && Object.keys(data.eventData).length > 0) {
          window.fbq("track", data.eventName, data.eventData);
        } else {
          window.fbq("track", data.eventName);
        }

        if (this.config.debug) {
          console.log(
            "Facebook Pixel event tracked (client-side):",
            data.eventName,
            data.eventData
          );
        }
      }

      // Server-side tracking via our API (only if Conversion API is enabled)
      if (this.settings?.conversionApiEnabled) {
        await this.sendToServer(data);
      }
    } catch (error) {
      console.error("Facebook Pixel tracking failed:", error);
    }
  }

  /**
   * Send event to server for Conversion API processing
   */
  private async sendToServer(data: PixelEventData): Promise<void> {
    try {
      const payload = {
        eventName: data.eventName,
        customerId: data.customerId,
        sessionId: data.sessionId,
        eventData: data.eventData,
        userAgent: navigator.userAgent,
        fbp: this.getFbp(),
        fbc: this.getFbc(),
      };

      const result = await api.facebook.trackPixelEvent(payload);

      if (this.config.debug) {
        console.log(
          "Facebook Pixel event sent to server:",
          data.eventName,
          result
        );
      }
    } catch (error) {
      console.error("Server-side tracking failed:", error);
    }
  }

  /**
   * Get Facebook browser cookie (fbp)
   */
  private getFbp(): string | undefined {
    if (typeof document === "undefined") return undefined;

    const match = document.cookie.match(/(?:^|;)\s*_fbp=([^;]*)/);
    return match ? decodeURIComponent(match[1]) : undefined;
  }

  /**
   * Get Facebook click ID (fbc)
   */
  private getFbc(): string | undefined {
    if (typeof document === "undefined") return undefined;

    const match = document.cookie.match(/(?:^|;)\s*_fbc=([^;]*)/);
    return match ? decodeURIComponent(match[1]) : undefined;
  }

  /**
   * Track page view
   */
  async trackPageView(customerId?: string): Promise<void> {
    await this.trackEvent({
      eventName: "PageView",
      customerId,
      sessionId: this.getSessionId(),
      eventData: {},
    });
  }

  /**
   * Track product view
   */
  async trackViewContent(productData: {
    productId: string;
    productName: string;
    category?: string;
    value?: number;
    currency?: string;
    customerId?: string;
  }): Promise<void> {
    await this.trackEvent({
      eventName: "ViewContent",
      customerId: productData.customerId,
      sessionId: this.getSessionId(),
      eventData: {
        content_ids: [productData.productId],
        content_type: "product",
        content_name: productData.productName,
        content_category: productData.category,
        value: productData.value,
        currency: productData.currency || this.settings?.currency || "INR",
      },
    });
  }

  /**
   * Track add to cart
   */
  async trackAddToCart(cartData: {
    productId: string;
    productName: string;
    quantity: number;
    value: number;
    currency?: string;
    customerId?: string;
  }): Promise<void> {
    await this.trackEvent({
      eventName: "AddToCart",
      customerId: cartData.customerId,
      sessionId: this.getSessionId(),
      eventData: {
        content_ids: [cartData.productId],
        content_type: "product",
        content_name: cartData.productName,
        value: cartData.value,
        currency: cartData.currency || this.settings?.currency || "INR",
        num_items: cartData.quantity,
      },
    });
  }

  /**
   * Track checkout initiation
   */
  async trackInitiateCheckout(checkoutData: {
    value: number;
    currency?: string;
    numItems: number;
    customerId?: string;
  }): Promise<void> {
    await this.trackEvent({
      eventName: "InitiateCheckout",
      customerId: checkoutData.customerId,
      sessionId: this.getSessionId(),
      eventData: {
        value: checkoutData.value,
        currency: checkoutData.currency || this.settings?.currency || "INR",
        num_items: checkoutData.numItems,
      },
    });
  }

  /**
   * Track purchase
   */
  async trackPurchase(purchaseData: {
    orderId: string;
    value: number;
    currency?: string;
    productIds: string[];
    numItems: number;
    customerId?: string;
  }): Promise<void> {
    await this.trackEvent({
      eventName: "Purchase",
      customerId: purchaseData.customerId,
      sessionId: this.getSessionId(),
      eventData: {
        content_ids: purchaseData.productIds,
        content_type: "product",
        value: purchaseData.value,
        currency: purchaseData.currency || this.settings?.currency || "INR",
        num_items: purchaseData.numItems,
        order_id: purchaseData.orderId,
      },
    });
  }

  /**
   * Track search
   */
  async trackSearch(searchData: {
    searchString: string;
    customerId?: string;
  }): Promise<void> {
    await this.trackEvent({
      eventName: "Search",
      customerId: searchData.customerId,
      sessionId: this.getSessionId(),
      eventData: {
        search_string: searchData.searchString,
      },
    });
  }

  /**
   * Track user registration
   */
  async trackCompleteRegistration(customerId: string): Promise<void> {
    await this.trackEvent({
      eventName: "CompleteRegistration",
      customerId,
      sessionId: this.getSessionId(),
      eventData: {},
    });
  }

  /**
   * Track add to wishlist
   */
  async trackAddToWishlist(wishlistData: {
    productId: string;
    productName: string;
    value?: number;
    currency?: string;
    customerId?: string;
  }): Promise<void> {
    await this.trackEvent({
      eventName: "AddToWishlist",
      customerId: wishlistData.customerId,
      sessionId: this.getSessionId(),
      eventData: {
        content_ids: [wishlistData.productId],
        content_type: "product",
        content_name: wishlistData.productName,
        value: wishlistData.value,
        currency: wishlistData.currency || this.settings?.currency || "INR",
      },
    });
  }

  /**
   * Get or generate session ID
   */
  private getSessionId(): string {
    if (typeof window === "undefined") return "";

    let sessionId = sessionStorage.getItem("bb_session_id");
    if (!sessionId) {
      sessionId = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem("bb_session_id", sessionId);
    }
    return sessionId;
  }

  /**
   * Update configuration and reinitialize if needed
   */
  updateConfig(newConfig: Partial<FacebookPixelConfig>): void {
    this.config = { ...this.config, ...newConfig };

    // Reinitialize with new settings if API endpoint changed
    if (newConfig.apiEndpoint && typeof window !== "undefined") {
      this.settings = null;
      this.initialized = false;
      this.initializeWithSettings();
    }
  }

  /**
   * Get current Facebook settings
   */
  getSettings(): FacebookSettings | null {
    return this.settings;
  }

  /**
   * Check if pixel is enabled and ready
   */
  isEnabled(): boolean {
    return this.settings?.pixelEnabled || false;
  }

  /**
   * Check if pixel is initialized
   */
  isInitialized(): boolean {
    return this.initialized;
  }

  /**
   * Manually refresh settings from API
   */
  async refreshSettings(): Promise<void> {
    if (typeof window !== "undefined") {
      this.settings = null;
      this.initialized = false;
      await this.initializeWithSettings();
    }
  }
}

// Default export for easy usage
let pixelInstance: FacebookPixel | null = null;

export const initializeFacebookPixel = (
  config: FacebookPixelConfig
): FacebookPixel => {
  pixelInstance = new FacebookPixel(config);
  return pixelInstance;
};

export const getFacebookPixel = (): FacebookPixel | null => {
  return pixelInstance;
};

export default FacebookPixel;
