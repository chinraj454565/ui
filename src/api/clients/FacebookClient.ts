import { BaseClient } from "./templates/BaseClient";

export interface FacebookPixelSettings {
  pixelId?: string;
  pixelEnabled: boolean;
  conversionApiEnabled: boolean;
  testEventCode?: string;
  pixelEventsConfig?: {
    viewContent: boolean;
    addToCart: boolean;
    initiateCheckout: boolean;
    addPaymentInfo: boolean;
    purchase: boolean;
    search: boolean;
    viewCategory: boolean;
    addToWishlist: boolean;
    lead: boolean;
    completeRegistration: boolean;
    subscribe: boolean;
    customEvents: Record<string, boolean>;
  };
}

export interface FacebookStoreSettings {
  pixel: FacebookPixelSettings;
}

export class FacebookClient extends BaseClient {
  constructor() {
    super("store/facebook");
  }

  /**
   * Get Facebook pixel settings for the store
   * This endpoint returns only public settings needed for pixel tracking
   */
  async getPixelSettings(): Promise<FacebookStoreSettings> {
    const response = await this.get<FacebookStoreSettings>("/settings");
    return response.data.data!;
  }

  /**
   * Track Facebook Pixel event via server-side Conversion API
   */
  async trackPixelEvent(eventData: {
    eventName: string;
    customerId?: string;
    sessionId?: string;
    eventData?: Record<string, any>;
    userAgent?: string;
    fbp?: string;
    fbc?: string;
  }): Promise<{ success: boolean; message: string }> {
    const response = await this.post<{ success: boolean; message: string }>(
      "/pixel/track",
      eventData
    );
    return response.data.data!;
  }
}
