import CheckoutTemplate from "@/modules/checkout/templates"
import CartBaseProvider from "@/providers/cart-base-provider"
import type { FC } from "react"

interface CheckoutPageProps {
  params: Promise<{ id: string }>
}

const CheckoutPage: FC<CheckoutPageProps> = async ({ params }) => {
  const { id } = await params

  return (
    <CartBaseProvider cartId={id}>
      <CheckoutTemplate />
    </CartBaseProvider>
  )
}

export default CheckoutPage
