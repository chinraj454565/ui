interface IDiscount {
  code: string
}

export interface IUpdateCart {
  billingAddressId?: string
  shippingAddressId?: string
  discounts?: IDiscount[]
  paymentMethod?: "cashOnDelivery" | "card" | null
}
