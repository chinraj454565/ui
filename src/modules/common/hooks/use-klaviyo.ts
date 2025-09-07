import { useSession } from "@/modules/auth/queries/use-session";
import { ILineItem } from "@/modules/types/cart";
import { IProduct } from "@/modules/types/product";
import { useEffect, useState, useCallback } from "react";

// Enhanced Klaviyo interface with all available methods
interface KlaviyoInstance {
  // Core methods
  push: (args: any[]) => void;
  track: (event: string, data?: any, callback?: Function) => Promise<boolean>;
  identify: (data: any, callback?: Function) => Promise<object>;
  trackViewedItem: (item: object, callback?: Function) => Promise<void>;

  // Form and utility methods
  openForm: (formId: string, callback?: Function) => void;
  account: (accountId?: string, callback?: Function) => Promise<string>;
  cookieDomain: (domain?: string, callback?: Function) => Promise<string>;
  isIdentified: (callback?: Function) => Promise<boolean>;
}

// Customer identity properties interface
interface CustomerIdentity {
  email?: string | null;
  phone_number?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  title?: string | null;
  organization?: string | null;
  [key: string]: any; // Allow custom properties
}

// Event properties interface
interface EventProperties {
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

// Product tracking data interface for Viewed Product event
interface ViewedProductTrackingData {
  Title: string;
  Categories: string[];
  variantId: string | number;
  Url: string;
  ProductID: string | number;
  ImageUrl?: string;
  ItemId: string | number;
  Metadata: {
    Price: number;
  };
  $value: number;
  $value_currency: string;
}

// Legacy product tracking data interface (for other events)
interface ProductTrackingData {
  ProductName?: string;
  ProductID?: string | number;
  SKU?: string | null;
  Categories?: string[];
  ImageURL?: string;
  URL?: string;
  Brand?: string;
  Price?: number;
  CompareAtPrice?: number;
  ProductType?: string | null;
  ProductCategories?: string[];
  ProductTags?: string;
  ProductDescription?: string | null;
  ProductURL?: string;
  ProductImageURL?: string;
}

// Utility function to convert product attributes to categories array
const convertProductAttributesToCategories = (product: IProduct): string[] => {
  const categories: string[] = [];

  // For Klaviyo, use brand name as primary category as requested
  if (product.brand?.title) {
    categories.push(product.brand.title);
  }

  // Add breadcrumb categories if available (from productCategories)
  if (product.breadCrumbs && product.breadCrumbs.length > 0) {
    categories.push(
      ...product.breadCrumbs.map((breadcrumb) => breadcrumb.label)
    );
  }

  // Add product attributes as categories
  if (
    product.productValuesForAttribute &&
    product.productValuesForAttribute.length > 0
  ) {
    const attributeCategories = product.productValuesForAttribute
      .map((item) => item?.productAttributeValue?.value)
      .filter((value): value is string => Boolean(value));
    categories.push(...attributeCategories);
  }

  // Add product categories if available and not already included
  if (product.productCategories && product.productCategories.length > 0) {
    product.productCategories.forEach((pc) => {
      if (pc.category?.name && !categories.includes(pc.category.name)) {
        categories.push(pc.category.name);
      }
    });
  }

  // Remove duplicates and return
  return Array.from(new Set(categories));
};

export function useKlaviyo() {
  const [klaviyoInstance, setKlaviyoInstance] =
    useState<KlaviyoInstance | null>(null);

  const { customer } = useSession();

  useEffect(() => {
    // Guard clause for non-browser environments
    if (typeof window === "undefined") return;

    // Check if Klaviyo is already loaded
    if (window.klaviyo) {
      setKlaviyoInstance(window.klaviyo);
      return;
    }

    // If Klaviyo isn't available, just log it
    console.log("Klaviyo instance not found");
  }, []);

  // Enhanced identify method with comprehensive customer data
  const identifyCustomer = useCallback(
    (additionalProperties?: Record<string, any>, callback?: Function) => {
      if (!klaviyoInstance) return Promise.resolve({});

      const identityData: CustomerIdentity = {
        email: customer?.email,
        phone_number: customer?.phone,
        first_name: customer?.firstName,
        last_name: customer?.lastName,
        ...additionalProperties,
      };

      // Remove undefined values
      Object.keys(identityData).forEach((key) => {
        if (identityData[key] === undefined) {
          delete identityData[key];
        }
      });

      return klaviyoInstance.identify(identityData, callback);
    },
    [klaviyoInstance, customer]
  );

  // Generic track method for any event
  const trackEvent = useCallback(
    (eventName: string, properties?: EventProperties, callback?: Function) => {
      if (!klaviyoInstance) return Promise.resolve(false);

      return klaviyoInstance.track(eventName, properties, callback);
    },
    [klaviyoInstance]
  );

  // Track viewed product with enhanced data
  const trackViewedProduct = useCallback(
    (product: IProduct) => {
      if (!klaviyoInstance) return;

      const primaryVariant = product?.variants?.[0];
      const price = primaryVariant?.currentPrice || 0;

      const trackingData: ViewedProductTrackingData = {
        Title: product.title,
        Categories: convertProductAttributesToCategories(product),
        variantId: primaryVariant?.id || product.id,
        Url: process.env.NEXT_PUBLIC_BASE_URL + "/product/" + product.handle,
        ProductID: product.id,
        ImageUrl: product?.images?.[0]
          ? process.env.NEXT_PUBLIC_ASSETS_URL + product.images[0]
          : undefined,
        ItemId: product.id,
        Metadata: {
          Price: price,
        },
        $value: price,
        $value_currency: "INR",
      };

      klaviyoInstance.track("Viewed Product", trackingData);
    },
    [klaviyoInstance]
  );

  // Track viewed item using Klaviyo's dedicated method
  const trackViewedItem = useCallback(
    (item: object, callback?: Function) => {
      if (!klaviyoInstance) return Promise.resolve();

      return klaviyoInstance.trackViewedItem(item, callback);
    },
    [klaviyoInstance]
  );

  // E-commerce tracking methods
  const trackAddedToCart = useCallback(
    (
      product: IProduct,
      quantity: number = 1,
      variantId?: string | number,
      cartItems?: ILineItem[],
      cartTotals?: {
        subTotal?: number;
        taxTotal?: number;
        shippingTotal?: number;
        grandTotal?: number;
        cartRebuildKey?: string;
      },
      callback?: Function
    ) => {
      const selectedVariant =
        product?.variants?.find((v) => v.id === variantId) ||
        product?.variants?.[0];
      const itemPrice = selectedVariant?.currentPrice || 0;
      const itemTotal = itemPrice * quantity;

      // Build the comprehensive event properties following the provided pattern
      const properties: EventProperties = {
        // Added item specific properties
        AddedItemPrice: itemPrice,
        AddedItemProductName: product?.title,
        AddedItemURL:
          process.env.NEXT_PUBLIC_BASE_URL + "/product/" + product?.handle,
        AddedItemProductID: product?.id,
        AddedItemCategories:
          product?.breadCrumbs?.map((breadcrumb) => breadcrumb?.label) || [],
        AddedItemTags: product?.tags?.map((tag) => tag?.tag?.title) || [],
        AddedItemQuantity: quantity,
        AddedItemSKU: selectedVariant?.sku || product?.id?.toString(),
        AddedItemImageURL: product?.images?.[0] || "",

        // Cart-level properties
        ItemNames: cartItems?.map((item) => item?.product?.title) || [
          product?.title,
        ],
        Categories:
          product?.breadCrumbs?.map((breadcrumb) => breadcrumb?.label) || [],
        Tags: product?.tags?.map((tag) => tag?.tag?.title) || [],
        ItemCount: cartItems?.length || 1,

        // Value properties
        $value: itemTotal,
        $value_currency: "INR",

        // Extra cart details
        extra: {
          TaxTotal: cartTotals?.taxTotal || 0,
          Items: cartItems?.map((item) => ({
            Categories:
              item?.product?.breadCrumbs?.map((bc) => bc?.label) || [],
            Total: (item?.unitPrice ?? 0) * (item?.quantity ?? 0),
            Quantity: item?.quantity || 1,
            URL:
              process.env.NEXT_PUBLIC_BASE_URL +
                "/product/" +
                item?.product?.handle || "",
            VariantID: item?.variantId || item?.product?.id,
            SubTotal: item?.unitPrice ?? itemPrice,
            ProductID: item?.product?.id,
            Tax: 0,
            TotalWithTax:
              (item?.unitPrice ?? itemPrice) * (item?.quantity ?? 1) ||
              itemPrice,
            Variation: [],
            LineTotal:
              (item?.unitPrice ?? itemPrice) * (item?.quantity ?? 1) ||
              itemTotal,
            Name: item?.product?.title,
            Images: [{ URL: item?.product?.images?.[0] || "" }],
          })) || [
            {
              Categories:
                product?.breadCrumbs?.map((breadcrumb) => breadcrumb?.label) ||
                [],
              Total: 0,
              Quantity: quantity,
              URL:
                process.env.NEXT_PUBLIC_BASE_URL +
                "/product/" +
                product?.handle,
              VariantID: variantId || product?.id,
              SubTotal: itemPrice,
              ProductID: product?.id,
              Tax: 0,
              TotalWithTax: itemPrice,
              Variation: [],
              LineTotal: itemTotal,
              Name: product?.title,
              Images: [{ URL: product?.images?.[0] || "" }],
            },
          ],
          CartRebuildKey: cartTotals?.cartRebuildKey || "",
          GrandTotal:
            cartTotals?.grandTotal?.toString() || itemTotal?.toString(),
          ShippingTotal: cartTotals?.shippingTotal?.toString() || "0",
          SubTotal: cartTotals?.subTotal || itemTotal,
        },
      };

      return trackEvent("Added to Cart", properties, callback);
    },
    [trackEvent]
  );

  const trackStartedCheckout = useCallback(
    (cartItems: any[], totalValue: number, callback?: Function) => {
      const properties = {
        $value: totalValue,
        ItemNames: cartItems.map((item) => item.ProductName),
        Categories: cartItems.flatMap((item) => item.Categories || []),
        CheckoutURL: window.location.href,
      };

      return trackEvent("Started Checkout", properties, callback);
    },
    [trackEvent]
  );

  // const trackPlacedOrder = useCallback(
  //   (
  //     orderId: string,
  //     orderValue: number,
  //     items: any[],
  //     callback?: Function
  //   ) => {
  //     const properties = {
  //       $event_id: orderId,
  //       $value: orderValue,
  //       OrderId: orderId,
  //       ItemNames: items.map((item) => item.ProductName),
  //       Categories: items.flatMap((item) => item.Categories || []),
  //     };

  //     return trackEvent("Placed Order", properties, callback);
  //   },
  //   [trackEvent]
  // );

  // Form and utility methods
  const openForm = useCallback(
    (formId: string, callback?: Function) => {
      if (!klaviyoInstance) return;

      klaviyoInstance.openForm(formId, callback);
    },
    [klaviyoInstance]
  );

  const checkIsIdentified = useCallback(
    (callback?: Function) => {
      if (!klaviyoInstance) return Promise.resolve(false);

      return klaviyoInstance.isIdentified(callback);
    },
    [klaviyoInstance]
  );

  const setAccount = useCallback(
    (accountId: string, callback?: Function) => {
      if (!klaviyoInstance) return Promise.resolve("");

      return klaviyoInstance.account(accountId, callback);
    },
    [klaviyoInstance]
  );

  const setCookieDomain = useCallback(
    (domain: string, callback?: Function) => {
      if (!klaviyoInstance) return Promise.resolve("");

      return klaviyoInstance.cookieDomain(domain, callback);
    },
    [klaviyoInstance]
  );

  return {
    // Core methods
    klaviyoInstance,
    identifyCustomer,
    trackEvent,

    // Product tracking
    trackViewedProduct,
    trackViewedItem,

    // E-commerce tracking
    trackAddedToCart,
    trackStartedCheckout,

    // Form and utility methods
    openForm,
    checkIsIdentified,
    setAccount,
    setCookieDomain,
  };
}

// Add TypeScript global window interface
declare global {
  interface Window {
    klaviyo: KlaviyoInstance;
  }
}
