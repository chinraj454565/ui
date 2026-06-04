import { AddItemToCartDto } from "@/modules/cart/schema/add-item-to-cart.schema";
import { ICart } from "@/modules/types/cart";
import { CrudClient } from "./templates/CrudClient";
import {
  ICartFbtRequest,
  IFrequentlyBoughtTogetherResponse,
} from "@/modules/types/frequently-bought-together";

const CART_TOKEN_KEY = "cartToken";
const PLATFORM = "WEB";

type PrepareCheckoutResponse = ICart & {
  reservationBatchId: string;
  reservationExpiresAt: string;
};

type EligibleCoupon = {
  code: string;
  name: string;
  discountId: string;
  discountType: "PERCENTAGE" | "FIXED" | string;
  value: number;
  freeShipping: boolean;
  individualUse: boolean;
  showOnCart: boolean;
  estimatedDiscountAmount: number;
  reason?: string;
};

type PendingGift = {
  ruleId: string;
  slotCount: number;
  alreadySelectedVariantIds: string[];
  optionVariantIds: string[];
};

export class CartClient extends CrudClient<ICart> {
  constructor() {
    super("store/cart");
  }

  private cartHeaders(extraHeaders?: Record<string, string>) {
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem(CART_TOKEN_KEY)
        : null;
    const headers: Record<string, string> = {
      "x-platform": PLATFORM,
      ...extraHeaders,
    };
    if (token) headers["x-cart-token"] = token;
    return headers;
  }

  private saveTokenFromResponse(response: any) {
    const token =
      response?.headers?.["x-cart-token"] ?? response?.data?.data?.cartToken;
    if (token && typeof window !== "undefined") {
      localStorage.setItem(CART_TOKEN_KEY, token);
    }
  }

  // GET /store/cart
  async mine() {
    const response = await this.get<ICart>("", {
      headers: this.cartHeaders(),
    });
    this.saveTokenFromResponse(response);
    return response;
  }

  // POST /store/cart/lines
  async addItem(dto: AddItemToCartDto) {
    const response = await this.post<ICart>(
      "/lines",
      { variantId: dto.variantId, quantity: dto.quantity ?? 1 },
      { headers: this.cartHeaders() },
    );
    this.saveTokenFromResponse(response);
    return response;
  }

  // PATCH /store/cart/lines/:lineId
  async updateItemQuantity(_cartId: string, lineId: string, quantity: number) {
    const response = await this.patch<ICart>(
      `/lines/${lineId}`,
      { quantity },
      { headers: this.cartHeaders() },
    );
    this.saveTokenFromResponse(response);
    return response;
  }

  async updateCartItemQuantityById(
    _cartId: string,
    lineId: string,
    quantity: number,
  ) {
    return this.updateItemQuantity(_cartId, lineId, quantity);
  }

  // DELETE /store/cart/lines/:lineId
  async removeItem(_cartId: string, lineId: string) {
    const response = await this.delete<ICart>(`/lines/${lineId}`, {
      headers: this.cartHeaders(),
    });
    this.saveTokenFromResponse(response);
    return response;
  }

  // DELETE /store/cart
  async clearCart(_cartId?: string) {
    const response = await this.delete<ICart>("", {
      headers: this.cartHeaders(),
    });
    this.saveTokenFromResponse(response);
    return response;
  }

  // POST /store/cart/coupons
  async applyCoupon(dto: { cartId?: string; code: string }) {
    const response = await this.post<ICart>(
      "/coupons",
      { code: dto.code },
      { headers: this.cartHeaders() },
    );
    this.saveTokenFromResponse(response);
    return response;
  }

  // DELETE /store/cart/coupons/:code
  async removeCoupon(_cartId: string, code: string) {
    const response = await this.delete<ICart>(
      `/coupons/${encodeURIComponent(code)}`,
      { headers: this.cartHeaders() },
    );
    this.saveTokenFromResponse(response);
    return response;
  }

  // GET /store/cart/coupons/eligible
  async getEligibleCoupons(_cartId?: string) {
    return this.get<{
      eligible: EligibleCoupon[];
      ineligible: EligibleCoupon[];
    }>("/coupons/eligible", { headers: this.cartHeaders() });
  }

  // POST /store/cart/sync
  async syncCartWithLocalStorage(guestCartToken: string) {
    if (!guestCartToken || guestCartToken === "undefined") {
      return this.mine();
    }
    const response = await this.post<ICart>(
      "/sync",
      { guestCartToken },
      { headers: this.cartHeaders() },
    );
    this.saveTokenFromResponse(response);
    return response;
  }

  // POST /store/cart/prepare-checkout
  async prepareCheckout() {
    const response = await this.post<PrepareCheckoutResponse>(
      "/prepare-checkout",
      {},
      { headers: this.cartHeaders() },
    );
    this.saveTokenFromResponse(response);
    return response;
  }

  // POST /store/cart/gifts/select
  async selectGift(dto: { ruleId: string; variantId: string }) {
    const response = await this.post<ICart>("/gifts/select", dto, {
      headers: this.cartHeaders(),
    });
    this.saveTokenFromResponse(response);
    return response;
  }

  // DELETE /store/cart/gifts/select/:ruleId/:variantId
  async revokeGift(ruleId: string, variantId: string) {
    const response = await this.delete<ICart>(
      `/gifts/select/${encodeURIComponent(ruleId)}/${encodeURIComponent(variantId)}`,
      { headers: this.cartHeaders() },
    );
    this.saveTokenFromResponse(response);
    return response;
  }

  // GET /store/cart/gifts/pending
  async getPendingGifts() {
    return this.get<{ pendingGifts: PendingGift[] }>("/gifts/pending", {
      headers: this.cartHeaders(),
    });
  }

  // PATCH /store/cart/delivery-address — set (addressId) or clear (null)
  async setDeliveryAddress(addressId: string | null) {
    const response = await this.patch<ICart>(
      "/delivery-address",
      { addressId },
      { headers: this.cartHeaders() },
    );
    this.saveTokenFromResponse(response);
    return response;
  }

  // --------------------------------------------------------------------
  // Deprecated shims. The new /store/cart API does not provide these.
  // Kept so legacy callers compile; they no-op or throw at runtime.
  // --------------------------------------------------------------------

  /** @deprecated stock signal is now surfaced via INSUFFICIENT_INVENTORY on mutations. */
  async getCartStockStatus(_id: string) {
    return {
      data: { data: { status: { status: true } } },
    } as any;
  }

  /** @deprecated cart progress is computed client-side now. */
  async getProgress(_cartId: string) {
    return { data: { data: null } } as any;
  }

  /** @deprecated best-paired-together belongs in a recommendations client. */
  async getBestPairedTogether(_cartId: string, _page = 1, _limit = 10) {
    return { data: { data: { items: [] } } } as any;
  }

  /** @deprecated wishlist is now its own module. */
  async addItemToWishlist(_data: {
    id: string;
    lineItemId: string;
    variantId: string;
  }) {
    return { data: { data: null } } as any;
  }

  /** @deprecated discounts are applied via applyCoupon. */
  async applyDiscounts(_id: string, code: string) {
    return this.applyCoupon({ code });
  }

  /** @deprecated cart is no longer mutated by arbitrary updates. */
  async updateCartById(_id: string, _data: any) {
    return { data: { data: null } } as any;
  }

  /** @deprecated checkout is now started via prepareCheckout(). */
  async completeCart(_cartId: string, _data: any) {
    return { data: { data: null } } as any;
  }

  /** @deprecated reward-points endpoints no longer exist. */
  async applyRewardPoints(_id: string, _points: number) {
    return { data: { data: null } } as any;
  }

  /** @deprecated reward-points endpoints no longer exist. */
  async updateRewardPoints(_id: string, _points: number) {
    return { data: { data: null } } as any;
  }

  /** @deprecated reward-points endpoints no longer exist. */
  async removeRewardPoints(_id: string) {
    return { data: { data: null } } as any;
  }
  //Cart Frequently Bought Together​ (post request)
  async getCartFrequentlyBoughtTogether(dto: ICartFbtRequest) {
    return this.post<IFrequentlyBoughtTogetherResponse>(
      "/fbt",
      {
        productIds: dto.productIds,
        limit: dto.limit ?? 4,
      },
      {
        headers: this.cartHeaders({
          "Content-Type": "application/json",
        }),
      },
    );
  }
}
