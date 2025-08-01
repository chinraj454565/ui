"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { FacebookPixel, FacebookPixelConfig } from "@/lib/facebook-pixel";
import { FacebookStoreSettings } from "@/api/clients/FacebookClient";

interface FacebookPixelContextType {
  pixel: FacebookPixel | null;
  settings: FacebookStoreSettings | null;
  isLoaded: boolean;
}

const FacebookPixelContext = createContext<FacebookPixelContextType>({
  pixel: null,
  settings: null,
  isLoaded: false,
});

interface FacebookPixelProviderProps {
  children: React.ReactNode;
  settings: FacebookStoreSettings | null;
  apiEndpoint: string;
}

export function FacebookPixelProvider({
  children,
  settings,
  apiEndpoint,
}: FacebookPixelProviderProps) {
  const [pixel, setPixel] = useState<FacebookPixel | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (settings?.pixel?.pixelEnabled && settings.pixel.pixelId) {
      const config: FacebookPixelConfig = {
        apiEndpoint,
        enabled: true,
        debug: process.env.NODE_ENV === "development",
      };

      const pixelInstance = new FacebookPixel(config);
      setPixel(pixelInstance);
      setIsLoaded(true);

      // Track initial page view
      pixelInstance.trackPageView();
    } else {
      setIsLoaded(true);
    }
  }, [settings, apiEndpoint]);

  return (
    <FacebookPixelContext.Provider value={{ pixel, settings, isLoaded }}>
      {children}
    </FacebookPixelContext.Provider>
  );
}

export function useFacebookPixel() {
  const context = useContext(FacebookPixelContext);
  if (!context) {
    throw new Error(
      "useFacebookPixel must be used within a FacebookPixelProvider"
    );
  }
  return context;
}
