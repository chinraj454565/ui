import { IUpdateCart } from "@/modules/cart/types/update-cart"
import { ICart } from "@/modules/types/cart"
import { IAddItemToWishlist } from "../../modules/cart/types/add-item.wishlist"
import { CrudClient } from "./templates/CrudClient"

export class CartClient extends CrudClient<ICart> {
  constructor() {
    super("store/carts")
  }

  async findByCustomerId() {
    return await this.get<ICart>(`/customer`)
  }

  async deleteCartItem(id: string, line_id: string) {
    return this.delete<ICart>(`/${id}/line-items/${line_id}`)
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

  async completeCart(cartId: string) {
    return this.post<ICart>(`/${cartId}/complete`)
  }
}
