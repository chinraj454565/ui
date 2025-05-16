import { AddItemToCartDto } from "@/modules/cart/schema/add-item-to-cart.schema"
import { IUpdateCart } from "@/modules/cart/types/update-cart"
import { ICart } from "@/modules/types/cart"
import { IAddItemToWishlist } from "../../modules/cart/types/add-item.wishlist"
import { CrudClient } from "./templates/CrudClient"

export class CartClient extends CrudClient<ICart> {
  constructor() {
    super("store/carts")
  }

  async mine() {
    return this.get<ICart>("/me")
  }

  async one(id: string) {
    return this.get<ICart>(`/one/${id}`)
  }

  async addItem(dto: AddItemToCartDto) {
    return this.post<ICart>("/me", {
      ...dto,
      type: dto.type || "PRODUCT",
      cartId: dto.cartId,
    })
  }

  async getCartStockStatus(id: string) {
    return this.get<{
      status: {
        status: boolean
      }
    }>(`/stock-status/${id}`)
  }

  async updateItemQuantity(id: string, lineId: string, quantity: number) {
    return this.put<ICart>(`/${id}/line-items/${lineId}`, { quantity })
  }

  async clearCart(id: string) {
    return this.delete<ICart>(`/${id}`)
  }

  async applyCoupon(dto: { cartId: string; code: string }) {
    return this.post<ICart>("/coupon", dto)
  }

  async findByCustomerId() {
    return await this.get<ICart>(`/customer`)
  }

  async applyRewardPoints(id: string, points: number) {
    return this.post<ICart>(`/${id}/reward-points`, { points })
  }

  async updateRewardPoints(id: string, points: number) {
    return this.put<ICart>(`/${id}/reward-points`, { points })
  }

  async removeItem(id: string, line_id: string) {
    return this.delete<ICart>(`/${id}/line-items/${line_id}`)
  }

  async removeCoupon(id: string) {
    return this.delete<ICart>(`/${id}/coupon`)
  }

  async removeRewardPoints(id: string) {
    return this.delete<ICart>(`/${id}/reward-points`)
  }

  async applyDiscounts(id: string, code: string) {
    return this.post<ICart>(`/${id}/apply-discounts`, { code })
  }

  async updateCartItemQuantityById(
    id: string,
    lineId: string,
    quantity: number
  ) {
    return this.put<ICart>(`/${id}/line-items/${lineId}`, { quantity })
  }

  async updateCartById(id: string, data: IUpdateCart) {
    return this.put<ICart>(`/${id}`, data)
  }

  async addItemToWishlist(data: IAddItemToWishlist) {
    return this.post<ICart>(`/${data.id}/line-items/wishlist`, {
      lineItemId: data.lineItemId,
      variantId: data.variantId,
    })
  }

  async addLineItem(
    cartId: string,
    data: { variantId: string; quantity: number; productId: string }
  ) {
    return this.post<ICart>(`/${cartId}/line-items`, data)
  }

  async completeCart(cartId: string, data: { orderNote: string }) {
    return this.post<ICart & { paymentUrl: string }>(`/${cartId}/complete`, {
      ...data,
    })
  }

  async syncCartWithLocalStorage(localStorageCartId: string) {
    return this.post<ICart>("/sync", { localStorageCartId })
  }
}
