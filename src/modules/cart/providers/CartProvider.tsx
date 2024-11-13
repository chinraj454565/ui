import { ICart } from "@/modules/types/cart"
import { createContext } from "react"
import { AddItemToCartDto } from "../schema/add-item-to-cart.schema"

type CartContextType = {
  cart: ICart | null
  addItemToCart: (dto: AddItemToCartDto) => Promise<void>
}

export const CartContext = createContext<CartContextType>({
  cart: null,
  addItemToCart: async () => {},
})
