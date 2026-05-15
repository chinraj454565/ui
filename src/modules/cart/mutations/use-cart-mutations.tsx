import { api } from "@/api";
import { IApiError } from "@/api/types/index";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { AddItemToCartDto } from "../schema/add-item-to-cart.schema";
import { ApplyCouponDto } from "../schema/apply-coupon.schema";
import { RemoveItemFromCartDto } from "../schema/remove-item-from-cart.schema";
import { UpdateItemQuantityDto } from "../schema/update-item-quantity.schema";

export const useCartMutations = (cartId?: string) => {
  const queryClient = useQueryClient();

  const invalidateCart = () => {
    queryClient.invalidateQueries({ queryKey: ["cart"], refetchType: "all" });
    queryClient.invalidateQueries({ queryKey: ["eligible-coupons"] });
    queryClient.invalidateQueries({ queryKey: ["pending-gifts"] });
  };

  const addItemMutation = useMutation({
    mutationFn: async (dto: AddItemToCartDto) => {
      const response = await api.cart.addItem(dto);
      return response.data;
    },
    onSuccess: () => {
      invalidateCart();
      toast.success("Item added to cart successfully");
    },
    onError: (error: IApiError) => {
      toast.error(
        error.response?.data?.message || "Failed to add item to cart",
      );
      invalidateCart();
    },
  });

  const addAllItemMutation = useMutation({
    mutationFn: async (dto: AddItemToCartDto) => {
      const response = await api.cart.addItem(dto);
      return response.data;
    },
    onSuccess: () => {
      invalidateCart();
    },
    onError: () => {
      invalidateCart();
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async (dto: RemoveItemFromCartDto) => {
      const response = await api.cart.removeItem(cartId ?? "", dto.itemId);
      return response.data;
    },
    onSuccess: () => {
      invalidateCart();
      toast.success("Item removed successfully");
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message || "Failed to remove item");
    },
  });

  const updateItemQuantityMutation = useMutation({
    mutationFn: async (dto: UpdateItemQuantityDto) => {
      const response = await api.cart.updateItemQuantity(
        cartId ?? "",
        dto.itemId,
        dto.quantity,
      );
      return response.data;
    },
    onSuccess: () => {
      invalidateCart();
      toast.success("Quantity updated successfully");
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message || "Failed to update quantity");
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: async () => {
      const response = await api.cart.clearCart(cartId);
      return response.data;
    },
    onSuccess: () => {
      invalidateCart();
      toast.success("Cart cleared successfully");
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message || "Failed to clear cart");
    },
  });

  const applyCouponMutation = useMutation({
    mutationFn: async (dto: ApplyCouponDto) => {
      const response = await api.cart.applyCoupon({ code: dto.code });
      return response.data;
    },
    onSuccess: () => {
      invalidateCart();
      toast.success("Coupon applied successfully");
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message || "Failed to apply coupon");
    },
  });

  const removeCouponMutation = useMutation({
    mutationFn: async (code: string) => {
      const response = await api.cart.removeCoupon(cartId ?? "", code);
      return response.data;
    },
    onSuccess: () => {
      invalidateCart();
      toast.success("Coupon removed successfully");
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message || "Failed to remove coupon");
    },
  });

  const selectGiftMutation = useMutation({
    mutationFn: async (dto: { ruleId: string; variantId: string }) => {
      const response = await api.cart.selectGift(dto);
      return response.data;
    },
    onSuccess: () => {
      invalidateCart();
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message || "Failed to select gift");
    },
  });

  const revokeGiftMutation = useMutation({
    mutationFn: async (dto: { ruleId: string; variantId: string }) => {
      const response = await api.cart.revokeGift(dto.ruleId, dto.variantId);
      return response.data;
    },
    onSuccess: () => {
      invalidateCart();
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message || "Failed to remove gift");
    },
  });

  // ----- Deprecated no-op mutations kept for legacy callers -----
  const noopMutation = useMutation({
    mutationFn: async (_args: any) => {
      console.warn(
        "[useCartMutations] this mutation is not supported by the new cart API",
      );
      return null;
    },
  });

  return {
    addItemMutation,
    addAllItemMutation,
    removeItemMutation,
    updateItemQuantityMutation,
    clearCartMutation,
    applyCouponMutation,
    removeCouponMutation,
    selectGiftMutation,
    revokeGiftMutation,
    // Deprecated:
    applyRewardPointsMutation: noopMutation,
    updateRewardPointsMutation: noopMutation,
    removeRewardPointsMutation: noopMutation,
    updatePaymentMethodMutation: noopMutation,
  };
};
