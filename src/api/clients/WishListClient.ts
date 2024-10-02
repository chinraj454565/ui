import { IUserList } from "@/modules/types/user-list"
import { CrudClient } from "./templates/CrudClient"

export class WishListClient extends CrudClient<IUserList> {
  constructor() {
    super("store/user-list/wishlist")
  }

  add(productId: string) {
    return this.post<IUserList>(`/product/${productId}`)
  }

  isProductInWishlist(productId: string) {
    return this.get<{ inWishlist: boolean }>(`/product/${productId}`)
  }

  removeFromWishlist(productId: string) {
    return this.delete<IUserList>(`/product/${productId}`)
  }
}
