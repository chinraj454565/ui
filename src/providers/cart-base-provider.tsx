"use client";
import { CartProvider } from "@/modules/cart/providers/CartProvider";
import { CheckoutProvider } from "@/modules/checkout/providers/checkout-provider";
import { FC } from "react";

type CartBaseProviderProps = {
  children: React.ReactNode;
  /** @deprecated cart binding is now via x-cart-token header, not a prop. */
  cartId?: string;
};

const CartBaseProvider: FC<CartBaseProviderProps> = ({ children }) => {
  return (
    <CartProvider>
      <CheckoutProvider>{children}</CheckoutProvider>
    </CartProvider>
  );
};

export default CartBaseProvider;
