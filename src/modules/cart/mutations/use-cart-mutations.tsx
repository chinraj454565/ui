import { api } from "@/api";
import { IApiError } from "@/api/types/index";
import { useSession } from "@/modules/auth/queries/use-session";
import { PaymentMethod } from "@/modules/checkout/store/use-checkout-store";
import { useLocalStorage } from "@mantine/hooks";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { AddItemToCartDto } from "../schema/add-item-to-cart.schema";
import { ApplyCouponDto } from "../schema/apply-coupon.schema";
import { ApplyRewardPointsDto } from "../schema/apply-reward-point.schema";
import { RemoveItemFromCartDto } from "../schema/remove-item-from-cart.schema";
import { UpdateItemQuantityDto } from "../schema/update-item-quantity.schema";
import { UpdateRewardPointsDto } from "../schema/update-reward-points.schema";

export const useCartMutations = (cartId?: string) => {
  const queryClient = useQueryClient();
  const { isAuthenticated } = useSession();

  const [getCartId, setCartId] = useLocalStorage({
    key: "cart-id",
  });

  const addItemMutation = useMutation({
    mutationFn: async (dto: AddItemToCartDto) => {
      try {
        // If we have a cartId, use it
        if (cartId && cartId !== "undefined") {
          const response = await api.cart.addItem({
            ...dto,
            cartId: cartId,
          });
          return response.data;
        } else {
          // If we don't have a cartId, let the API create a new cart
          const response = await api.cart.addItem({
            ...dto,
            cartId: undefined, // Let the API handle creating a new cart
          });
          return response.data;
        }
      } catch (error) {
        console.error("Error adding item to cart:", error);
        throw error;
      }
    },
    onSuccess: (response) => {
      // Update the cart ID in localStorage for guest users
      if (response?.data?.id && !isAuthenticated) {
        setCartId(response.data.id);
      }

      // Always invalidate the cart queries to ensure UI is updated
      queryClient.invalidateQueries({ queryKey: ["cart"], refetchType: "all" });
      queryClient.invalidateQueries({ queryKey: ["cart-stock-status"] });
      queryClient.invalidateQueries({ queryKey: ["gift-progress"] });
      toast.success("Item added to cart successfully");
    },
    onError: (error: IApiError) => {
      toast.error(
        error.response?.data?.message || "Failed to add item to cart",
      );
      // Even on error, try to invalidate the cart queries to ensure UI is in sync
      queryClient.invalidateQueries({ queryKey: ["cart"], refetchType: "all" });
      queryClient.invalidateQueries({ queryKey: ["gift-progress"] });
    },
  });

  const addAllItemMutation = useMutation({
    mutationFn: async (dto: AddItemToCartDto) => {
      try {
        // If we have a cartId, use it
        if (cartId && cartId !== "undefined") {
          const response = await api.cart.addItem({
            ...dto,
            cartId: cartId,
          });
          return response.data;
        } else {
          // If we don't have a cartId, let the API create a new cart
          const response = await api.cart.addItem({
            ...dto,
            cartId: undefined, // Let the API handle creating a new cart
          });
          return response.data;
        }
      } catch (error) {
        console.error("Error adding item to cart:", error);
        throw error;
      }
    },
    onSuccess: (response) => {
      if (response?.data?.id && !isAuthenticated) {
        setCartId(response.data.id);
      }

      queryClient.invalidateQueries({ queryKey: ["cart"], refetchType: "all" });
      queryClient.invalidateQueries({ queryKey: ["cart-stock-status"] });
      queryClient.invalidateQueries({ queryKey: ["gift-progress"] });
    },
    onError: (error: IApiError) => {
      queryClient.invalidateQueries({ queryKey: ["cart"], refetchType: "all" });
      queryClient.invalidateQueries({ queryKey: ["gift-progress"] });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async (dto: RemoveItemFromCartDto) => {
      const response = await api.cart.removeItem(cartId!, dto.itemId);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"], refetchType: "all" });
      queryClient.invalidateQueries({ queryKey: ["cart-stock-status"] });
      queryClient.invalidateQueries({ queryKey: ["gift-progress"] });
      toast.success("Item removed successfully");
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message || "Failed to remove item");
    },
  });

  const updateItemQuantityMutation = useMutation({
    mutationFn: async (dto: UpdateItemQuantityDto) => {
      const response = await api.cart.updateItemQuantity(
        cartId!,
        dto.itemId,
        dto.quantity,
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"], refetchType: "all" });
      queryClient.invalidateQueries({ queryKey: ["cart-stock-status"] });
      queryClient.invalidateQueries({ queryKey: ["gift-progress"] });
      toast.success("Quantity updated successfully");
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message || "Failed to update quantity");
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: async () => {
      const response = await api.cart.clearCart(cartId!);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"], refetchType: "all" });
      queryClient.invalidateQueries({ queryKey: ["cart-stock-status"] });
      queryClient.invalidateQueries({ queryKey: ["gift-progress"] });
      toast.success("Cart cleared successfully");
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message || "Failed to clear cart");
    },
  });

  const removeCouponMutation = useMutation({
    mutationFn: async () => {
      const response = await api.cart.removeCoupon(cartId!);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"], refetchType: "all" });
      queryClient.invalidateQueries({ queryKey: ["cart-stock-status"] });
      queryClient.invalidateQueries({ queryKey: ["gift-progress"] });
      toast.success("Coupon removed successfully");
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message || "Failed to remove coupon");
    },
  });

  const applyRewardPointsMutation = useMutation({
    mutationFn: async (dto: ApplyRewardPointsDto) => {
      const response = await api.cart.applyRewardPoints(cartId!, dto.points);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"], refetchType: "all" });
      queryClient.invalidateQueries({ queryKey: ["cart-stock-status"] });
      queryClient.invalidateQueries({ queryKey: ["gift-progress"] });
      toast.success("Reward points applied successfully");
    },
    onError: (error: IApiError) => {
      toast.error(
        error.response?.data?.message || "Failed to apply reward points",
      );
    },
  });

  const updateRewardPointsMutation = useMutation({
    mutationFn: async (dto: UpdateRewardPointsDto) => {
      const response = await api.cart.updateRewardPoints(cartId!, dto.points);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"], refetchType: "all" });
      queryClient.invalidateQueries({ queryKey: ["cart-stock-status"] });
      queryClient.invalidateQueries({ queryKey: ["gift-progress"] });
      toast.success("Reward points updated successfully");
    },
    onError: (error: IApiError) => {
      toast.error(
        error.response?.data?.message || "Failed to update reward points",
      );
    },
  });

  const removeRewardPointsMutation = useMutation({
    mutationFn: async () => {
      const response = await api.cart.removeRewardPoints(cartId!);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"], refetchType: "all" });
      queryClient.invalidateQueries({ queryKey: ["cart-stock-status"] });
      queryClient.invalidateQueries({ queryKey: ["gift-progress"] });
      toast.success("Reward points removed successfully");
    },
    onError: (error: IApiError) => {
      toast.error(
        error.response?.data?.message || "Failed to remove reward points",
      );
    },
  });

  const applyCouponMutation = useMutation({
    mutationFn: async (dto: ApplyCouponDto) => {
      const response = await api.cart.applyCoupon({
        cartId: cartId!,
        code: dto.code,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"], refetchType: "all" });
      queryClient.invalidateQueries({ queryKey: ["cart-stock-status"] });
      queryClient.invalidateQueries({ queryKey: ["gift-progress"] });
      toast.success("Coupon applied successfully");
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message || "Failed to apply coupon");
    },
  });

  const updatePaymentMethodMutation = useMutation({
    mutationFn: async (paymentMethod: PaymentMethod) => {
      // Ensure we have a valid cart ID
      if (!cartId || cartId === "undefined") {
        console.error("Invalid cart ID when updating payment method:", cartId);
        throw new Error("Invalid cart ID");
      }

      console.log(
        "Updating payment method for cart:",
        cartId,
        "to",
        paymentMethod,
      );
      const response = await api.cart.updateCartById(cartId, { paymentMethod });
      return response.data;
    },
    onSuccess: (data) => {
      console.log("Payment method updated successfully:", data);
      queryClient.invalidateQueries({ queryKey: ["cart"], refetchType: "all" });
      queryClient.invalidateQueries({ queryKey: ["cart-stock-status"] });
      queryClient.invalidateQueries({ queryKey: ["gift-progress"] });
    },
    onError: (error) => {
      toast.error("Failed to update payment method");
      console.error("Payment method update error:", error);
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
    removeRewardPointsMutation,
    updatePaymentMethodMutation,
    updateRewardPointsMutation,
    applyRewardPointsMutation,
  };
};
