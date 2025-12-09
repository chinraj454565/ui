import { AddItemToCartDto } from "@/modules/cart/schema/add-item-to-cart.schema";
import { IUpdateCart } from "@/modules/cart/types/update-cart";
import { ICart } from "@/modules/types/cart";
import { IAddItemToWishlist } from "../../modules/cart/types/add-item.wishlist";
import { CrudClient } from "./templates/CrudClient";

export class CartClient extends CrudClient<ICart> {
  constructor() {
    super("store/carts");
  }

  async mine() {
    const response = await this.get<ICart>("/me", {
      params: { platform: "web" },
    });
    return response;
  }

  async one(id: string) {
    return this.get<ICart>(`/one/${id}`, {
      params: { platform: "web" },
    });
  }

  async addItem(dto: AddItemToCartDto) {
    // Only create a new cart if we don't have a valid cartId
    if (!dto.cartId || dto.cartId === "undefined") {
      return this.post<ICart>("/me", {
        ...dto,
        type: dto.type || "PRODUCT",
        cartId: undefined, // Let the API create a new cart
      });
    }

    return this.post<ICart>("/me", {
      ...dto,
      type: dto.type || "PRODUCT",
      cartId: dto.cartId,
    });
  }

  async getCartStockStatus(id: string) {
    if (!id || id === "undefined") {
      console.error("CartClient.getCartStockStatus - Invalid cart ID:", id);
      throw new Error("Invalid cart ID provided to getCartStockStatus");
    }
    console.log(
      "CartClient.getCartStockStatus - Checking stock status for cart:",
      id
    );
    return this.get<{
      status: {
        status: boolean;
      };
    }>(`/stock-status/${id}`);
  }

  async updateItemQuantity(id: string, lineId: string, quantity: number) {
    return this.put<ICart>(`/${id}/line-items/${lineId}`, { quantity });
  }

  async clearCart(id: string) {
    return this.delete<ICart>(`/${id}`);
  }

  async applyCoupon(dto: { cartId: string; code: string }) {
    return this.post<ICart>("/coupon", {
      ...dto,
      platform: "web",
    });
  }

  async findByCustomerId() {
    return await this.get<ICart>(`/customer`);
  }

  async applyRewardPoints(id: string, points: number) {
    return this.post<ICart>(`/${id}/reward-points`, { points });
  }

  async updateRewardPoints(id: string, points: number) {
    return this.put<ICart>(`/${id}/reward-points`, { points });
  }

  async removeItem(id: string, line_id: string) {
    return this.delete<ICart>(`/${id}/line-items/${line_id}`);
  }

  async removeCoupon(id: string, code?: string) {
    return this.delete<ICart>(`/${id}/coupon`, {
      params: code ? { code } : undefined,
    });
  }

  async removeRewardPoints(id: string) {
    return this.delete<ICart>(`/${id}/reward-points`);
  }

  async applyDiscounts(id: string, code: string) {
    return this.post<ICart>(`/${id}/apply-discounts`, { code });
  }

  async updateCartItemQuantityById(
    id: string,
    lineId: string,
    quantity: number
  ) {
    return this.put<ICart>(`/${id}/line-items/${lineId}`, { quantity });
  }

  async updateCartById(id: string, data: IUpdateCart) {
    console.log(
      "CartClient.updateCartById - Updating cart:",
      id,
      "with data:",
      data
    );
    if (!id || id === "undefined") {
      console.error("CartClient.updateCartById - Invalid cart ID:", id);
      throw new Error("Invalid cart ID provided to updateCartById");
    }
    const response = await this.put<ICart>(`/${id}`, data);
    console.log(
      "CartClient.updateCartById - Response:",
      response.data?.data?.id
    );
    return response;
  }

  async addItemToWishlist(data: IAddItemToWishlist) {
    return this.post<ICart>(`/${data.id}/line-items/wishlist`, {
      lineItemId: data.lineItemId,
      variantId: data.variantId,
    });
  }

  async addLineItem(
    cartId: string,
    data: { variantId: string; quantity: number; productId: string }
  ) {
    return this.post<ICart>(`/${cartId}/line-items`, data);
  }

  async completeCart(
    cartId: string,
    data: {
      orderNote: string;
      referral?: string;
      userAgent?: string;
      source?: string;
    }
  ) {
    return this.post<ICart & { paymentUrl: string }>(`/${cartId}/complete`, {
      ...data,
      platform: "web",
    });
  }

  async syncCartWithLocalStorage(localStorageCartId: string) {
    try {
      // Only attempt to sync if we have a valid localStorageCartId
      if (localStorageCartId && localStorageCartId !== "undefined") {
        return this.post<ICart>("/sync", { localStorageCartId });
      } else {
        // If no valid localStorageCartId, just get the current cart
        return this.mine();
      }
    } catch (error) {
      console.error("Error syncing cart with localStorage:", error);
      // If sync fails, try to get the current cart
      return this.mine();
    }
  }

  async getEligibleCoupons(cartId: string) {
    return this.get<{
      eligible: any[];
      ineligible: any[];
    }>(`/${cartId}/eligible-coupons`, {
      headers: {
        "x-platform": "web",
      },
    });
  }

  async getGiftProgress(cartId: string) {
    return this.get<{
      enabled: boolean;
      currentCartValue: number;
      milestones: Array<{
        id: string;
        name: string;
        description: string;
        minCartValue: number;
        maxCartValue: number | null;
        isAchieved: boolean;
        giftProducts: Array<{
          id: string;
          title: string;
          thumbnail: string | null;
        }>;
      }>;
      nextMilestone: {
        id: string;
        name: string;
        description: string;
        minCartValue: number;
        maxCartValue: number | null;
        isAchieved: boolean;
        giftProducts: Array<{
          id: string;
          title: string;
          thumbnail: string | null;
        }>;
      } | null;
      amountToNextMilestone: number | null;
    }>(`/${cartId}/gift-progress`);
  }
}
