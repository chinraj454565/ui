import CheckoutLayoutTemplate from "@/modules/checkout/layouts/checkout-layout"
import type { FC } from "react"

interface CheckoutLayoutProps {
  children: React.ReactNode
}

const CheckoutLayout: FC<CheckoutLayoutProps> = ({ children }) => {
  return <CheckoutLayoutTemplate>{children}</CheckoutLayoutTemplate>
}

export default CheckoutLayout
