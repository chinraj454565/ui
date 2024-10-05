import { IUserList, IUserListProduct } from "@/modules/types/user-list"
import { IApiParams } from "../types"
import { CrudClient } from "./templates/CrudClient"

export class WishListClient extends CrudClient<IUserList> {
  constructor() {
    super("store/user-list/wishlist")
  }

  products(params: IApiParams) {
    return this.get<IUserListProduct[]>(`/products`, { params })
  }

  add(variantId: string) {
    return this.post<IUserList>(`/product/${variantId}`)
  }

  isProductInWishlist(variantId: string) {
    return this.get<{ inWishlist: boolean }>(`/product/${variantId}`)
  }

  removeFromWishlist(variantId: string) {
    return this.delete<IUserList>(`/product/${variantId}`)
  }

  count() {
    return this.get<{
      count: string
    }>("/product/count")
  }
}
