import { IAddress } from "./address"
import { ICustomer } from "./customer"
import { IProduct, IProductVariant } from "./product"

export interface ICart {
  id: string
  cartId?: string
  email?: string | null
  billingAddressId?: string | null
  shippingAddressId?: string | null
  customerId?: string
  paymentId?: string | null
  type: string
  completedAt?: Date | null
  createdAt: Date
  updatedAt: Date
  deletedAt?: Date | null
  metadata?: {
    rewardPoints?: {
      applied: number
      value: number
    }
  } | null
  idempotencyKey?: string | null
  context?: any | null
  paymentAuthorizedAt?: Date | null
  billingAddress?: IAddress | null
  shippingAddress?: IAddress | null
  lineItems: ILineItem[]
  customer?: ICustomer & {
    rewardAccount?: {
      points: number
    }
  }
  cartDiscounts: {
    cartId: string
    discount: IDiscount & {
      totalAmount: number
    }
  }[]
  payment?: IPayment | null
  shippingMethods: IShippingMethod[]
  shippingTotal: number
  discountTotal: number
  rawDiscountTotal: number
  itemTaxTotal: number
  shippingTaxTotal: number
  taxTotal: number
  refundedTotal: number
  total: number
  subtotal: number
  totalItems: number
  refundableAmount: number
  paymentMethod: "cashOnDelivery" | "card" | "phonepe" | "ccavenue" | null
  rewardPointsApplied: number
  rewardPointValue: number
}

export interface ILineItem {
  id: string
  title?: string | null
  cartId: string
  orderId?: string | null
  description?: string | null
  productId: string
  allowDiscounts: boolean
  hasShipping?: boolean | null
  unitPrice?: number | null
  variantId: string
  quantity: number
  fulfilledQuantity?: number | null
  returnedQuantity?: number | null
  shippedQuantity?: number | null
  createdAt?: Date
  updatedAt?: Date
  metadata?: Record<string, any>
  claimOrderId?: string | null
  isReturn: boolean
  originalItemId?: string | null
  productHandle?: string | null
  productVariant: IProductVariant
  thumbnail?: string | null
  images?: string[] | null
  product: Partial<IProduct>
  type: "PRODUCT" | "GIFT"
  freeGiftId?: string
}

export interface IPrice {
  s: number // Standard price
  e: number // Extended price
  d: number[] // Discounts
}

export interface IDiscount {
  id: string
  code: string
  name: string
  amount: number
  type: "percentage" | "fixed_amount"
  description?: string | null
  metadata?: Record<string, any> | null
}

export interface IPayment {
  id: string
  amount: number
  currency: string
  paymentMethod: string
  status: "pending" | "completed" | "failed"
  metadata?: Record<string, any> | null
}

export interface IShippingMethod {
  id: string
  name: string
  price: number
  estimatedDeliveryTime?: string | null
  metadata?: Record<string, any> | null
}

export interface ICreateAddress {
  company?: string | null
  firstName?: string | null
  lastName?: string | null
  address1?: string | null
  address2?: string | null
  city?: string | null
  isDefault?: boolean | null
  country?: string | null
  province?: string | null
  postalCode?: string | null
  phone?: string | null
  metadata?: Record<string, any> | null
}
