import { IUserList } from "@/modules/types/user-list"
import { CrudClient } from "./templates/CrudClient"

export class WishListClient extends CrudClient<IUserList> {
  constructor() {
    super("store/user-list/wishlist")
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
}
