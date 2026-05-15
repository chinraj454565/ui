import { useActivityLog } from "@/modules/common/hooks/use-activity-log";
import { CustomerActivityEnum } from "@/modules/types/activity-log";
import { IProduct, IProductVariant } from "@/modules/types/product";
import { useLoaderStore } from "@/providers/loader-provider";
import { useCallback } from "react";
import { useCart } from "../providers/CartProvider";

interface VariantWithProduct {
  selectedVariant: IProductVariant & { price: number };
  product: { id: string; title: string };
}

export const useCartManager = () => {
  const { log } = useActivityLog();
  const {
    cart,
    isLoading,
    addItemToCart,
    applyCoupon,
    removeCoupon,
    removeItem,
    updateItemQuantity,
    clearCart,
    selectGift,
    revokeGift,
    setDeliveryAddress,
    applyRewardPoints,
    updateRewardPoints,
    removeRewardPoints,
  } = useCart();
  const { setIsLoading } = useLoaderStore();

  const handleAddToCart = useCallback(
    async (
      variant: string | VariantWithProduct,
      productId: string,
      quantity: number,
      product?: IProduct,
    ) => {
      setIsLoading(true);
      try {
        if (typeof variant === "string") {
          await addItemToCart({
            variantId: variant,
            quantity,
            product: product as IProduct,
          });
        } else {
          await addItemToCart({
            variantId: variant.selectedVariant.id,
            quantity,
            product: product as IProduct,
            title: variant.product.title,
          });

          log({
            activity: CustomerActivityEnum.ADD_TO_CART,
            data: {
              product: variant.product?.id,
              quantity,
              productTitle: variant.product?.title,
              variantTitle: variant.selectedVariant?.title,
            },
          });
        }
      } finally {
        setIsLoading(false);
      }
    },
    [addItemToCart, log, setIsLoading],
  );

  const handleUpdateQuantity = useCallback(
    async (lineId: string, quantity: number, product?: IProduct) =>
      updateItemQuantity({ itemId: lineId, quantity, product }),
    [updateItemQuantity],
  );

  const handleRemoveItem = useCallback(
    async (itemId: string, product?: IProduct) =>
      removeItem({ itemId, product }),
    [removeItem],
  );

  const handleApplyCoupon = useCallback(
    async (code: string) => applyCoupon(code),
    [applyCoupon],
  );

  const handleRemoveCoupon = useCallback(
    async (code?: string) => removeCoupon(code),
    [removeCoupon],
  );

  // ----- Deprecated no-op handlers kept for legacy callers -----

  const handleApplyRewardPoints = useCallback(
    async (points: number) => applyRewardPoints({ points }),
    [applyRewardPoints],
  );
  const handleUpdateRewardPoints = useCallback(
    async (points: number) => updateRewardPoints({ points }),
    [updateRewardPoints],
  );
  const handleRemoveRewardPoints = useCallback(async () => {
    await removeRewardPoints();
  }, [removeRewardPoints]);

  const handleAddressSelection = useCallback(
    async (address: { id: string }) => {
      await setDeliveryAddress(address.id);
    },
    [setDeliveryAddress],
  );

  const clearDeliveryAddress = useCallback(async () => {
    await setDeliveryAddress(null);
  }, [setDeliveryAddress]);

  const removeAddress = useCallback(async (_addressId: string) => {
    console.warn("[useCartManager] removeAddress is deprecated");
  }, []);

  const updateCartShippingAddress = {
    mutateAsync: async (args: { addressId: string; cartId: string }) => {
      await setDeliveryAddress(args.addressId);
      return null;
    },
    isPending: false,
  } as const;

  return {
    cart,
    isLoading,
    addItemToCart: handleAddToCart,
    updateCartItemQuantity: handleUpdateQuantity,
    removeCartItem: handleRemoveItem,
    applyCoupon: handleApplyCoupon,
    removeCoupon: handleRemoveCoupon,
    clearCart,
    selectGift,
    revokeGift,
    setDeliveryAddress,
    clearDeliveryAddress,
    applyRewardPoints: handleApplyRewardPoints,
    updateRewardPoints: handleUpdateRewardPoints,
    removeRewardPoints: handleRemoveRewardPoints,
    handleAddressSelection,
    removeAddress,
    updateCartShippingAddress,
  };
};
