interface IDiscount {
  code: string
}

export interface IUpdateCart {
  billing_address_id?: string
  shipping_address_id?: string
  discounts?: IDiscount[]
  payment_method?: "cashOnDelivery" | "card" | null
}
