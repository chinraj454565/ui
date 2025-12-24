import { api } from "@/api";
import { useSession } from "@/modules/auth/queries/use-session";
import { ICart } from "@/modules/types/cart";
import { IProduct } from "@/modules/types/product";
import { createContext, useCallback, useContext, useEffect } from "react";
import { toast } from "react-toastify";
import { useCartMutations } from "../mutations/use-cart-mutations";
import { useFetchCart } from "../queries/use-fetch-cart";
import { useCartProgress } from "../queries/use-cart-progress";
import { AddItemToCartDto } from "../schema/add-item-to-cart.schema";
import { useKlaviyo } from "@/modules/common/hooks/use-klaviyo";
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

        // Track "Added to Cart" event in Klaviyo with available data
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
        trackAddToCartGTM(dto.product, dto.quantity, dto.variantId);
      } catch (error) {
        console.error("Error adding item to cart:", error);
        // If there was an error, try to refetch the cart to ensure UI is in sync
        refetchCart();
        throw error;
      }
    },
    [
      addItemMutation,
      isAuthenticated,
      refetchCart,
      trackAddedToCart,
      cart?.data?.lineItems,
      cart?.data?.subtotal,
      cart?.data?.taxTotal,
      cart?.data?.shippingTotal,
      cart?.data?.total,
      trackAddToCart,
      setLocalStorageCartId,
    ]
  );

  const addAllItemToCart = useCallback(
    async (dto: AddItemToCartDto) => {
      try {
        const result = await addAllItemMutation.mutateAsync(dto);

        // Store cart ID in localStorage for guest users
        if (result?.data?.cartId && !isAuthenticated) {
          setLocalStorageCartId(result.data.cartId);
        }

        // Always refetch the cart after adding an item to ensure UI is updated
        refetchCart();
      } catch (error) {
        console.error("Error adding item to cart:", error);
        // If there was an error, try to refetch the cart to ensure UI is in sync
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

        // Track coupon application in Klaviyo
        await trackEvent("Applied Coupon", {
          CouponCode: dto.code,
          CartID: dto.cartId,
          CartTotal: cart?.data?.total,
          CartItems: cart?.data?.totalItems,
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
      cart?.data?.total,
      cart?.data?.totalItems,
    ]
  );

  const removeCoupon = useCallback(async () => {
    try {
      // Get current coupon info before removing
      const currentCoupon = cart?.data?.cartDiscounts?.[0]?.discount;

      await removeCouponMutation.mutateAsync();
      refetchCart();

      // Track coupon removal in Klaviyo
      if (currentCoupon) {
        await trackEvent("Removed Coupon", {
          CouponCode: currentCoupon.code,
          CouponName: currentCoupon.name,
          CartID: cart?.data?.id,
          CartTotal: cart?.data?.total,
        });
      }
    } catch (error) {
      console.error("Error removing coupon:", error);
      refetchCart();
      throw error;
    }
  }, [removeCouponMutation, refetchCart, trackEvent, cart?.data]);

  const removeItem = useCallback(
    async (dto: { cartId: string; itemId: string; product: IProduct }) => {
      try {
        // Get item details before removing for tracking
        const itemToRemove = cart?.data?.lineItems?.find(
          (item) => item.id === dto.itemId
        );

        await removeItemMutation.mutateAsync({
          cartId: dto.cartId,
          itemId: dto.itemId,
        });
        refetchCart();

        // Track "Removed from Cart" event in Klaviyo (fire-and-forget, don't block UI)
        if (itemToRemove) {
          trackEvent("Removed from Cart", {
            ProductID: itemToRemove.productId,
            VariantID: itemToRemove.variantId,
            Quantity: itemToRemove.quantity,
            ProductName: itemToRemove.title || itemToRemove.product?.title,
            CartID: dto.cartId,
          }).catch(console.error);
        }
      } catch (error) {
        console.error("Error removing item:", error);
        refetchCart();
        throw error;
      }
    },
    [removeItemMutation, refetchCart, cart?.data?.lineItems, trackEvent]
  );

  const updateItemQuantity = useCallback(
    async (dto: {
      cartId: string;
      itemId: string;
      quantity: number;
      product?: IProduct;
    }) => {
      try {
        // Get item details before updating for tracking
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
          }).catch(console.error);
        }
      } catch (error) {
        console.error("Error updating item quantity:", error);
        refetchCart();
        throw error;
      }
    },
    [updateItemQuantityMutation, refetchCart, cart?.data?.lineItems, trackEvent]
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
