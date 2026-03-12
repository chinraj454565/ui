import { api } from "@/api";
import { useSession } from "@/modules/auth/queries/use-session";
import { ICart } from "@/modules/types/cart";
import { IProduct } from "@/modules/types/product";
import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import { useCartMutations } from "../mutations/use-cart-mutations";
import { useFetchCart } from "../queries/use-fetch-cart";
import { useCartProgress } from "../queries/use-cart-progress";
import { AddItemToCartDto } from "../schema/add-item-to-cart.schema";
import { useKlaviyo } from "@/modules/common/hooks/use-klaviyo";
import { useUmami } from "@/modules/common/hooks/use-umami";
import { usePixel } from "@/modules/pixel/hooks/use-pixel";
import { useGTM } from "@/modules/gtm/use-gtm";
import { CartProgressData } from "../types/progress";

type CartContextType = {
  cart: ICart | null;
  progress?: CartProgressData;
  isLoading: boolean;
  addItemToCart: (dto: AddItemToCartDto) => Promise<void>;
  addAllItemToCart: (dto: AddItemToCartDto) => Promise<void>;
  applyCoupon: (dto: { cartId: string; code: string }) => Promise<void>;
  removeCoupon: () => Promise<void>;
  removeItem: (dto: {
    cartId: string;
    itemId: string;
    product: IProduct;
  }) => Promise<void>;
  updateItemQuantity: (dto: {
    cartId: string;
    itemId: string;
    quantity: number;
    product: IProduct;
  }) => Promise<void>;
  applyRewardPoints: (dto: { cartId: string; points: number }) => Promise<void>;
  updateRewardPoints: (dto: {
    cartId: string;
    points: number;
  }) => Promise<void>;
  removeRewardPoints: () => Promise<void>;
};

export const CartContext = createContext<CartContextType>({
  cart: null,
  isLoading: false,
  addItemToCart: async () => {},
  addAllItemToCart: async () => {},
  applyCoupon: async () => {},
  removeCoupon: async () => {},
  removeItem: async () => {},
  updateItemQuantity: async () => {},
  applyRewardPoints: async () => {},
  updateRewardPoints: async () => {},
  removeRewardPoints: async () => {},
});

export const CartProvider = ({
  children,
  cartId,
}: {
  children: React.ReactNode;
  cartId?: string;
}) => {
  const { isAuthenticated, isLoading: isLoadingSession } = useSession();
  const {
    data: cart,
    isLoading,
    localStorageCartId,
    setLocalStorageCartId,
    refetch: refetchCart,
  } = useFetchCart(cartId);

  const { data: progress } = useCartProgress(cart?.data?.id || localStorageCartId || undefined);

  const { trackAddedToCart, trackEvent } = useKlaviyo();
  const { 
    trackAddedToCart: trackAddedToCartUmami, 
    trackEvent: trackEventUmami 
  } = useUmami();
  const { trackAddToCart } = usePixel();
  const { trackAddToCart: trackAddToCartGTM } = useGTM();

  const {
    addItemMutation,
    addAllItemMutation,
    applyCouponMutation,
    removeCouponMutation,
    removeItemMutation,
    updateItemQuantityMutation,
    applyRewardPointsMutation,
    updateRewardPointsMutation,
    removeRewardPointsMutation,
  } = useCartMutations(cart?.data?.id || localStorageCartId);

  // Handle cart sync on login
  useEffect(() => {
    if (
      isAuthenticated &&
      !isLoadingSession &&
      localStorageCartId &&
      localStorageCartId !== "undefined"
    ) {
      api.cart
        .syncCartWithLocalStorage(localStorageCartId)
        .then(() => {
          setLocalStorageCartId("");
          refetchCart();
          toast.success("Cart synchronized successfully");
        })
        .catch((error) => {
          console.error("Cart sync error:", error);
          // Even if sync fails, try to refetch the cart
          refetchCart();
        });
    }
  }, [
    isAuthenticated,
    isLoadingSession,
    localStorageCartId,
    setLocalStorageCartId,
    refetchCart,
  ]);

  // Ensure we always have a valid cart for authenticated users
  useEffect(() => {
    if (isAuthenticated && !isLoadingSession && !cart?.data) {
      // If we don't have a cart, try to fetch it
      refetchCart();
    }
  }, [isAuthenticated, isLoadingSession, cart?.data, refetchCart]);

  // Track which affiliate code was synced to which cart to prevent duplicate calls
  const affiliateSyncedRef = useRef<{ cartId: string; code: string } | null>(null);

  // Sync affiliate link code from localStorage to cart
  // This function can be called from multiple places to ensure affiliate is synced
  const syncAffiliateToCart = useCallback(async (cartId: string) => {
    try {
      const affiliateLinkCode = localStorage.getItem("affiliateLinkCode");
      const affiliateLinkTimestamp = localStorage.getItem("affiliateLinkTimestamp");

      if (!affiliateLinkCode) return;

      // Check if we've already synced this exact combination
      if (
        affiliateSyncedRef.current?.cartId === cartId &&
        affiliateSyncedRef.current?.code === affiliateLinkCode
      ) {
        return;
      }

      // Check if the affiliate link has expired (30 days)
      if (affiliateLinkTimestamp) {
        const timestamp = parseInt(affiliateLinkTimestamp, 10);
        const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
        if (Date.now() - timestamp > thirtyDaysMs) {
          // Expired, remove from localStorage
          localStorage.removeItem("affiliateLinkCode");
          localStorage.removeItem("affiliateLinkTimestamp");
          return;
        }
      }

      // Set affiliate link on cart
      await api.affiliate.setCartAffiliateLink(cartId, affiliateLinkCode);
      affiliateSyncedRef.current = { cartId, code: affiliateLinkCode };
      console.log("[CartProvider] Affiliate link synced to cart:", affiliateLinkCode);
    } catch (error) {
      console.error("[CartProvider] Error syncing affiliate link to cart:", error);
    }
  }, []);

  // Sync affiliate link when cart becomes available or changes
  useEffect(() => {
    const cartId = cart?.data?.id;
    if (cartId) {
      syncAffiliateToCart(cartId);
    }
  }, [cart?.data?.id, syncAffiliateToCart]);

  // Also check periodically in case user clicked affiliate link after cart was created
  // This runs every 5 seconds but the ref prevents duplicate API calls
  useEffect(() => {
    const intervalId = setInterval(() => {
      const cartId = cart?.data?.id;
      if (cartId) {
        syncAffiliateToCart(cartId);
      }
    }, 5000);

    return () => clearInterval(intervalId);
  }, [cart?.data?.id, syncAffiliateToCart]);

  const addItemToCart = useCallback(
    async (dto: AddItemToCartDto) => {
      try {
        const result = await addItemMutation.mutateAsync(dto);

        // Store cart ID in localStorage for guest users
        if (result?.data?.cartId && !isAuthenticated) {
          setLocalStorageCartId(result.data.cartId);
        }

        // Always refetch the cart after adding an item to ensure UI is updated
        await refetchCart();

        // --- TRACKING: KLAVIYO ---
        await trackAddedToCart(
          dto.product,
          dto.quantity,
          dto.variantId,
          cart?.data?.lineItems,
          {
            subTotal: cart?.data?.subtotal,
            taxTotal: cart?.data?.taxTotal,
            shippingTotal: cart?.data?.shippingTotal,
            grandTotal: cart?.data?.total,
          }
        );

        // --- TRACKING: UMAMI ---
        trackAddedToCartUmami(
          dto.product,
          dto.quantity,
          dto.variantId,
          { grandTotal: cart?.data?.total }
        );

        // --- TRACKING: PIXEL ---
        trackAddToCart({
          event: "AddToCart",
          value: dto.product?.priceStart * dto.quantity,
          currency: "INR",
          content_id: `variant_${dto.variantId}`,
          content_name: dto.title,
          num_items: dto.quantity,
          brands: dto.product?.brand ? [dto.product.brand.title] : [],
          product_category:
            dto.product?.productCategories?.map((cat) => cat.category?.name) ||
            [],
          user_type: isAuthenticated ? "returning" : "new",
        });

        // --- TRACKING: GTM ---
        trackAddToCartGTM(dto.product, dto.quantity, dto.variantId);

      } catch (error) {
        console.error("Error adding item to cart:", error);
        refetchCart();
        throw error;
      }
    },
    [
      addItemMutation,
      isAuthenticated,
      refetchCart,
      trackAddedToCart,
      trackAddedToCartUmami, // Added dependency
      cart?.data?.lineItems,
      cart?.data?.subtotal,
      cart?.data?.taxTotal,
      cart?.data?.shippingTotal,
      cart?.data?.total,
      trackAddToCart,
      trackAddToCartGTM,
      setLocalStorageCartId,
    ]
  );

  const addAllItemToCart = useCallback(
    async (dto: AddItemToCartDto) => {
      try {
        const result = await addAllItemMutation.mutateAsync(dto);

        if (result?.data?.cartId && !isAuthenticated) {
          setLocalStorageCartId(result.data.cartId);
        }
        refetchCart();
      } catch (error) {
        console.error("Error adding item to cart:", error);
        refetchCart();
        throw error;
      }
    },
    [addAllItemMutation, isAuthenticated, setLocalStorageCartId, refetchCart]
  );

  const applyCoupon = useCallback(
    async (dto: { cartId: string; code: string }) => {
      try {
        await applyCouponMutation.mutateAsync(dto);
        refetchCart();

        // Klaviyo
        await trackEvent("Applied Coupon", {
          CouponCode: dto.code,
          CartID: dto.cartId,
          CartTotal: cart?.data?.total,
          CartItems: cart?.data?.totalItems,
        });

        // Umami
        trackEventUmami("Applied Coupon", {
          coupon_code: dto.code,
          cart_total: cart?.data?.total || 0,
        });

      } catch (error) {
        console.error("Error applying coupon:", error);
        refetchCart();
        throw error;
      }
    },
    [
      applyCouponMutation,
      refetchCart,
      trackEvent,
      trackEventUmami, // Added dependency
      cart?.data?.total,
      cart?.data?.totalItems,
    ]
  );

  const removeCoupon = useCallback(async () => {
    try {
      const currentCoupon = cart?.data?.cartDiscounts?.[0]?.discount;

      await removeCouponMutation.mutateAsync();
      refetchCart();

      if (currentCoupon) {
        // Klaviyo
        await trackEvent("Removed Coupon", {
          CouponCode: currentCoupon.code,
          CouponName: currentCoupon.name,
          CartID: cart?.data?.id,
          CartTotal: cart?.data?.total,
        });

        // Umami
        trackEventUmami("Removed Coupon", {
          coupon_code: currentCoupon.code,
          cart_total: cart?.data?.total || 0
        });
      }
    } catch (error) {
      console.error("Error removing coupon:", error);
      refetchCart();
      throw error;
    }
  }, [
    removeCouponMutation, 
    refetchCart, 
    trackEvent, 
    trackEventUmami, // Added dependency
    cart?.data
  ]);

  const removeItem = useCallback(
    async (dto: { cartId: string; itemId: string; product: IProduct }) => {
      try {
        const itemToRemove = cart?.data?.lineItems?.find(
          (item) => item.id === dto.itemId
        );

        await removeItemMutation.mutateAsync({
          cartId: dto.cartId,
          itemId: dto.itemId,
        });
        refetchCart();

        if (itemToRemove) {
          // Klaviyo
          await trackEvent("Removed from Cart", {
            ProductID: itemToRemove.productId,
            VariantID: itemToRemove.variantId,
            Quantity: itemToRemove.quantity,
            ProductName: itemToRemove.title || itemToRemove.product?.title,
            CartID: dto.cartId,
          });

          // Umami
          trackEventUmami("Removed from Cart", {
            product_name: itemToRemove.title || itemToRemove.product?.title || "",
            variant_id: itemToRemove.variantId || "",
            quantity: itemToRemove.quantity || 1
          });
        }
      } catch (error) {
        console.error("Error removing item:", error);
        refetchCart();
        throw error;
      }
    },
    [
      removeItemMutation, 
      refetchCart, 
      cart?.data?.lineItems, 
      trackEvent,
      trackEventUmami // Added dependency
    ]
  );

  const updateItemQuantity = useCallback(
    async (dto: {
      cartId: string;
      itemId: string;
      quantity: number;
      product?: IProduct;
    }) => {
      try {
        const itemToUpdate = cart?.data?.lineItems?.find(
          (item) => item.id === dto.itemId
        );
        const previousQuantity = itemToUpdate?.quantity || 0;

        await updateItemQuantityMutation.mutateAsync(dto);
        refetchCart();

        // Track quantity change event in Klaviyo (fire-and-forget, don't block UI)
        if (itemToUpdate) {
          const quantityDifference = dto.quantity - previousQuantity;
          const eventName =
            quantityDifference > 0
              ? "Increased Cart Quantity"
              : "Decreased Cart Quantity";

          trackEvent(eventName, {
            ProductID: itemToUpdate.productId,
            VariantID: itemToUpdate.variantId,
            PreviousQuantity: previousQuantity,
            NewQuantity: dto.quantity,
            QuantityChange: Math.abs(quantityDifference),
            ProductName: itemToUpdate.title || itemToUpdate.product?.title,
            CartID: dto.cartId,
          });

          // Umami
          trackEventUmami(eventName, {
            product_name: itemToUpdate.title || itemToUpdate.product?.title || "",
            new_quantity: dto.quantity,
            change: Math.abs(quantityDifference)
          });
        }
      } catch (error) {
        console.error("Error updating item quantity:", error);
        refetchCart();
        throw error;
      }
    },
    [
      updateItemQuantityMutation, 
      refetchCart, 
      cart?.data?.lineItems, 
      trackEvent,
      trackEventUmami // Added dependency
    ]
  );

  const applyRewardPoints = useCallback(
    async (dto: { cartId: string; points: number }) => {
      try {
        await applyRewardPointsMutation.mutateAsync(dto);
        refetchCart();
      } catch (error) {
        console.error("Error applying reward points:", error);
        refetchCart();
        throw error;
      }
    },
    [applyRewardPointsMutation, refetchCart]
  );

  const updateRewardPoints = useCallback(
    async (dto: { cartId: string; points: number }) => {
      try {
        await updateRewardPointsMutation.mutateAsync(dto);
        refetchCart();
      } catch (error) {
        console.error("Error updating reward points:", error);
        refetchCart();
        throw error;
      }
    },
    [updateRewardPointsMutation, refetchCart]
  );

  const removeRewardPoints = useCallback(async () => {
    try {
      await removeRewardPointsMutation.mutateAsync();
      refetchCart();
    } catch (error) {
      console.error("Error removing reward points:", error);
      refetchCart();
      throw error;
    }
  }, [removeRewardPointsMutation, refetchCart]);

  return (
    <CartContext.Provider
      value={{
        cart: cart?.data || {
          id: "",
          lineItems: [],
          cartDiscounts: [],
          rewardPointValue: 0,
          discountTotal: 0,
          totalItems: 0,
          total: 0,
          customerId: "",
          shippingMethods: [],
          shippingTotal: 0,
          rawDiscountTotal: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
          type: "",
          itemTaxTotal: 0,
          shippingTaxTotal: 0,
          taxTotal: 0,
          refundedTotal: 0,
          subtotal: 0,
          refundableAmount: 0,
          paymentMethod: null,
          rewardPointsApplied: 0,
        },
        progress: progress,
        isLoading,
        addItemToCart,
        addAllItemToCart,
        applyCoupon,
        removeCoupon,
        removeItem,
        updateItemQuantity,
        applyRewardPoints,
        updateRewardPoints,
        removeRewardPoints,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return { ...context };
};