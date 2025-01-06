import { PaymentMethod } from "@/modules/checkout/store/use-checkout-store"

interface IDiscount {
  code: string
}

export interface IUpdateCart {
  billingAddressId?: string
  shippingAddressId?: string
  discounts?: IDiscount[]
  paymentMethod?: PaymentMethod | null
}
