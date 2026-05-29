import { api } from "@/api";
import { useSession } from "@/modules/auth/queries/use-session";
import { ICart } from "@/modules/types/cart";
import { IProduct } from "@/modules/types/product";
import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { useCartMutations } from "../mutations/use-cart-mutations";
import { useFetchCart } from "../queries/use-fetch-cart";
import { AddItemToCartDto } from "../schema/add-item-to-cart.schema";
import { useKlaviyo } from "@/modules/common/hooks/use-klaviyo";
import { useUmami } from "@/modules/common/hooks/use-umami";
import { usePixel } from "@/modules/pixel/hooks/use-pixel";
import { useGTM } from "@/modules/gtm/use-gtm";

const emptyCart: ICart = {
  cartId: "",
  cartToken: "",
  customerId: null,
  status: "active",
  platform: "WEB",
  version: 0,
  bags: [],
  cartTotals: { subtotal: 0, discountTotal: 0, shippingTotal: 0, total: 0 },
  appliedCoupons: [],
  pendingGifts: [],
  lastActivityAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  id: "",
  total: 0,
  subtotal: 0,
  discountTotal: 0,
  totalItems: 0,
  lineItems: [],
  cartDiscounts: [],
  shippingMethods: [],
  shippingTotal: 0,
  rawDiscountTotal: 0,
  itemTaxTotal: 0,
  shippingTaxTotal: 0,
  taxTotal: 0,
  refundedTotal: 0,
  refundableAmount: 0,
  rewardPointsApplied: 0,
  rewardPointValue: 0,
  paymentMethod: null,
};

type CartContextType = {
  cart: ICart;
  isLoading: boolean;
  addItemToCart: (dto: AddItemToCartDto) => Promise<void>;
  addAllItemToCart: (dto: AddItemToCartDto) => Promise<void>;
  applyCoupon: (arg: string | { cartId?: string; code: string }) => Promise<void>;
  removeCoupon: (arg?: string) => Promise<void>;
  removeItem: (dto: {
    itemId: string;
    cartId?: string;
    product?: IProduct;
  }) => Promise<void>;
  updateItemQuantity: (dto: {
    itemId: string;
    quantity: number;
    cartId?: string;
    product?: IProduct;
  }) => Promise<void>;
  clearCart: () => Promise<void>;
  selectGift: (dto: { ruleId: string; variantId: string }) => Promise<void>;
  revokeGift: (dto: { ruleId: string; variantId: string }) => Promise<void>;
  setDeliveryAddress: (addressId: string | null) => Promise<void>;
  // Deprecated no-ops kept for legacy callers (rewards, payment, address).
  applyRewardPoints: (dto: { cartId?: string; points: number }) => Promise<void>;
  updateRewardPoints: (dto: { cartId?: string; points: number }) => Promise<void>;
  removeRewardPoints: () => Promise<void>;
};

export const CartContext = createContext<CartContextType>({
  cart: emptyCart,
  isLoading: false,
  addItemToCart: async () => {},
  addAllItemToCart: async () => {},
  applyCoupon: async () => {},
  removeCoupon: async () => {},
  removeItem: async () => {},
  updateItemQuantity: async () => {},
  clearCart: async () => {},
  selectGift: async () => {},
  revokeGift: async () => {},
  setDeliveryAddress: async () => {},
  applyRewardPoints: async () => {},
  updateRewardPoints: async () => {},
  removeRewardPoints: async () => {},
});

const hydrateCart = (raw: any): ICart => {
  const data: any = raw?.data ?? raw ?? {};
  const bags = data.bags ?? [];
  const allLines = bags.flatMap((b: any) => b.lines ?? []);
  const totalItems = allLines.reduce(
    (n: number, l: any) => n + (l.quantity ?? 0),
    0,
  );

  // Legacy-shape adapters so unmigrated callers keep working.
  const lineItems = allLines.map((l: any) => ({
    id: l.id,
    title: null,
    cartId: data.cartId,
    productId: l.productId,
    allowDiscounts: true,
    variantId: l.variantId,
    quantity: l.quantity,
    unitPrice: l.unitPrice ?? 0,
    type: l.type,
    freeGiftId: l.freeGiftRuleId ?? undefined,
    isReturn: false,
    productVariant: undefined as any,
    product: {},
  }));

  const cartDiscounts = (data.appliedCoupons ?? []).map((c: any) => ({
    cartId: data.cartId,
    discount: {
      id: c.discountId,
      code: c.code,
      name: c.code,
      amount: 0,
      type: "fixed_amount" as const,
      totalAmount: (c.allocations ?? []).reduce(
        (sum: number, a: any) => sum + (a.amount ?? 0),
        0,
      ),
    },
  }));

  // The new API uses `deliveryAddress(Id)`; legacy consumers read
  // `shippingAddress(Id)`. Alias here so every caller keeps working
  // without changes.
  const shippingAddressId =
    data.shippingAddressId ?? data.deliveryAddressId ?? null;
  const shippingAddress = data.shippingAddress ?? data.deliveryAddress ?? null;

  return {
    ...emptyCart,
    ...data,
    id: data.cartId ?? "",
    total: data.cartTotals?.total ?? 0,
    subtotal: data.cartTotals?.subtotal ?? 0,
    discountTotal: data.cartTotals?.discountTotal ?? 0,
    totalItems,
    // Legacy fields
    lineItems,
    cartDiscounts,
    shippingAddressId,
    shippingAddress,
    shippingTotal: data.cartTotals?.shippingTotal ?? 0,
    rawDiscountTotal: data.cartTotals?.discountTotal ?? 0,
    itemTaxTotal: 0,
    shippingTaxTotal: 0,
    taxTotal: 0,
    refundedTotal: 0,
    refundableAmount: 0,
    rewardPointsApplied: 0,
    rewardPointValue: 0,
    shippingMethods: [],
    paymentMethod: data.paymentMethod ?? null,
  };
};

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading: isLoadingSession } = useSession();
  const {
    data: cartResponse,
    isLoading,
    refetch: refetchCart,
  } = useFetchCart();

  const cart = cartResponse ? hydrateCart(cartResponse) : emptyCart;

  const { trackAddedToCart, trackEvent } = useKlaviyo();
  const {
    trackAddedToCart: trackAddedToCartUmami,
    trackEvent: trackEventUmami,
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
    clearCartMutation,
    selectGiftMutation,
    revokeGiftMutation,
  } = useCartMutations(cart.cartId);

  // Ensure we always have a valid cart for authenticated users
  useEffect(() => {
    if (isAuthenticated && !isLoadingSession && !cart.cartId) {
      refetchCart();
    }
  }, [isAuthenticated, isLoadingSession, cart.cartId, refetchCart]);

  // Affiliate sync (kept as-is, scoped to the new cartId)
  const affiliateSyncedRef = useRef<{ cartId: string; code: string } | null>(
    null,
  );

  const syncAffiliateToCart = useCallback(async (cartId: string) => {
    try {
      const affiliateLinkCode = localStorage.getItem("affiliateLinkCode");
      const affiliateLinkTimestamp = localStorage.getItem(
        "affiliateLinkTimestamp",
      );

      if (!affiliateLinkCode) return;

      if (
        affiliateSyncedRef.current?.cartId === cartId &&
        affiliateSyncedRef.current?.code === affiliateLinkCode
      ) {
        return;
      }

      if (affiliateLinkTimestamp) {
        const timestamp = parseInt(affiliateLinkTimestamp, 10);
        const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
        if (Date.now() - timestamp > thirtyDaysMs) {
          localStorage.removeItem("affiliateLinkCode");
          localStorage.removeItem("affiliateLinkTimestamp");
          return;
        }
      }

      await api.affiliate.setCartAffiliateLink(cartId, affiliateLinkCode);
      affiliateSyncedRef.current = { cartId, code: affiliateLinkCode };
    } catch (error) {
      console.error("[CartProvider] Error syncing affiliate link:", error);
    }
  }, []);

  useEffect(() => {
    if (cart.cartId) syncAffiliateToCart(cart.cartId);
  }, [cart.cartId, syncAffiliateToCart]);

  const addItemToCart = useCallback(
    async (dto: AddItemToCartDto) => {
      try {
        await addItemMutation.mutateAsync(dto);
        await refetchCart();

        const product = dto.product;
        if (product) {
          // Klaviyo
          await trackAddedToCart(
            product,
            dto.quantity,
            dto.variantId,
            cart.bags.flatMap((b) => b.lines) as any,
            {
              subTotal: cart.cartTotals.subtotal,
              taxTotal: 0,
              shippingTotal: 0,
              grandTotal: cart.cartTotals.total,
            },
          );

          // Umami
          trackAddedToCartUmami(product, dto.quantity, dto.variantId, {
            grandTotal: cart.cartTotals.total,
          });

          // Pixel
          trackAddToCart({
            event: "AddToCart",
            value: ((product as any)?.priceStart ?? 0) * dto.quantity,
            currency: "INR",
            content_id: `variant_${dto.variantId}`,
            content_name: dto.title,
            num_items: dto.quantity,
            brands: product?.brand ? [product.brand.title] : [],
            product_category:
              product?.productCategories?.map(
                (cat: any) => cat.category?.name,
              ) || [],
            user_type: isAuthenticated ? "returning" : "new",
          });

          // GTM
          trackAddToCartGTM(product, dto.quantity, dto.variantId);
        }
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
      trackAddedToCartUmami,
      cart.bags,
      cart.cartTotals.subtotal,
      cart.cartTotals.total,
      trackAddToCart,
      trackAddToCartGTM,
    ],
  );

  const addAllItemToCart = useCallback(
    async (dto: AddItemToCartDto) => {
      try {
        await addAllItemMutation.mutateAsync(dto);
        await refetchCart();
      } catch (error) {
        console.error("Error adding item to cart:", error);
        refetchCart();
        throw error;
      }
    },
    [addAllItemMutation, refetchCart],
  );

  const applyCoupon = useCallback(
    async (arg: string | { cartId?: string; code: string }) => {
      const code = typeof arg === "string" ? arg : arg.code;
      try {
        await applyCouponMutation.mutateAsync({ code });
        await refetchCart();

        await trackEvent("Applied Coupon", {
          CouponCode: code,
          CartID: cart.cartId,
          CartTotal: cart.cartTotals.total,
          CartItems: cart.totalItems,
        });

        trackEventUmami("Applied Coupon", {
          coupon_code: code,
          cart_total: cart.cartTotals.total || 0,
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
      trackEventUmami,
      cart.cartId,
      cart.cartTotals.total,
      cart.totalItems,
    ],
  );

  const removeCoupon = useCallback(
    async (code?: string) => {
      const target = code ?? cart.appliedCoupons[0]?.code;
      if (!target) return;
      try {
        await removeCouponMutation.mutateAsync(target);
        await refetchCart();

        await trackEvent("Removed Coupon", {
          CouponCode: target,
          CartID: cart.cartId,
          CartTotal: cart.cartTotals.total,
        });

        trackEventUmami("Removed Coupon", {
          coupon_code: target,
          cart_total: cart.cartTotals.total || 0,
        });
      } catch (error) {
        console.error("Error removing coupon:", error);
        refetchCart();
        throw error;
      }
    },
    [
      removeCouponMutation,
      refetchCart,
      trackEvent,
      trackEventUmami,
      cart.cartId,
      cart.cartTotals.total,
    ],
  );

  const removeItem = useCallback(
    async (dto: { itemId: string; cartId?: string; product?: IProduct }) => {
      try {
        const allLines = cart.bags.flatMap((b) => b.lines);
        const itemToRemove = allLines.find((line) => line.id === dto.itemId);

        await removeItemMutation.mutateAsync({ itemId: dto.itemId });
        await refetchCart();

        if (itemToRemove) {
          await trackEvent("Removed from Cart", {
            ProductID: itemToRemove.productId,
            VariantID: itemToRemove.variantId,
            Quantity: itemToRemove.quantity,
            CartID: cart.cartId,
          });

          trackEventUmami("Removed from Cart", {
            product_name: dto.product?.title || "",
            variant_id: itemToRemove.variantId || "",
            quantity: itemToRemove.quantity || 1,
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
      cart.bags,
      cart.cartId,
      trackEvent,
      trackEventUmami,
    ],
  );

  const updateItemQuantity = useCallback(
    async (dto: {
      itemId: string;
      quantity: number;
      cartId?: string;
      product?: IProduct;
    }) => {
      try {
        const allLines = cart.bags.flatMap((b) => b.lines);
        const itemToUpdate = allLines.find((line) => line.id === dto.itemId);
        const previousQuantity = itemToUpdate?.quantity || 0;

        await updateItemQuantityMutation.mutateAsync({
          itemId: dto.itemId,
          quantity: dto.quantity,
        });
        await refetchCart();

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
            CartID: cart.cartId,
          });

          trackEventUmami(eventName, {
            product_name: dto.product?.title || "",
            new_quantity: dto.quantity,
            change: Math.abs(quantityDifference),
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
      cart.bags,
      cart.cartId,
      trackEvent,
      trackEventUmami,
    ],
  );

  const clearCart = useCallback(async () => {
    try {
      await clearCartMutation.mutateAsync();
      await refetchCart();
    } catch (error) {
      console.error("Error clearing cart:", error);
      refetchCart();
      throw error;
    }
  }, [clearCartMutation, refetchCart]);

  const selectGift = useCallback(
    async (dto: { ruleId: string; variantId: string }) => {
      await selectGiftMutation.mutateAsync(dto);
      await refetchCart();
    },
    [selectGiftMutation, refetchCart],
  );

  const revokeGift = useCallback(
    async (dto: { ruleId: string; variantId: string }) => {
      await revokeGiftMutation.mutateAsync(dto);
      await refetchCart();
    },
    [revokeGiftMutation, refetchCart],
  );

  const setDeliveryAddress = useCallback(
    async (addressId: string | null) => {
      try {
        await api.cart.setDeliveryAddress(addressId);
        await refetchCart();
      } catch (error) {
        console.error("Error updating delivery address:", error);
        refetchCart();
        throw error;
      }
    },
    [refetchCart],
  );

  const noopReward = useCallback(async () => {
    console.warn(
      "[CartProvider] reward-points endpoints are not available on the new cart API",
    );
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoading,
        addItemToCart,
        addAllItemToCart,
        applyCoupon,
        removeCoupon,
        removeItem,
        updateItemQuantity,
        clearCart,
        selectGift,
        revokeGift,
        setDeliveryAddress,
        applyRewardPoints: noopReward,
        updateRewardPoints: noopReward,
        removeRewardPoints: noopReward,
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
