"use client"

import CartBaseProvider from "@/providers/cart-base-provider"
import { FC } from "react"

const Layout: FC<{ children: React.ReactNode }> = ({ children }) => {
  return <CartBaseProvider>{children}</CartBaseProvider>
}

export default Layout
