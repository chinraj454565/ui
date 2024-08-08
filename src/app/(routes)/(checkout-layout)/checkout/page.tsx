import CheckoutTemplate from "@/modules/checkout/templates"
import type { FC } from "react"

interface CheckoutPageProps {}

const CheckoutPage: FC<CheckoutPageProps> = () => {
  return (
    <div>
      <CheckoutTemplate />
    </div>
  )
}

export default CheckoutPage
