"use client"
import { CartProvider } from "@/modules/cart/providers/CartProvider"
import { CheckoutProvider } from "@/modules/checkout/providers/checkout-provider"
import { FC } from "react"

type CartBaseProviderProps = {
  children: React.ReactNode
  cartId?: string
}

const CartBaseProvider: FC<CartBaseProviderProps> = ({ children, cartId }) => {
  return (
    <CartProvider cartId={cartId}>
      <CheckoutProvider>{children}</CheckoutProvider>
    </CartProvider>
  )
}

export default CartBaseProvider
