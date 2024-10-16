import { ICustomer } from "./customer"
// import { IDiscountUsage } from "./discount"
import { IProduct, IProductVariant } from "./product"

export enum OrderStatus {
  PENDING_PAYMENT = "PENDING_PAYMENT",
  PROCESSING = "PROCESSING",
  ON_HOLD = "ON_HOLD",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
  REFUNDED = "REFUNDED",
  DELIVERED = "DELIVERED",
  DRAFT = "DRAFT",
  FAILED = "FAILED",
}

export enum OrderFulfillmentStatus {
  NOT_FULFILLED = "NOT_FULFILLED",
  PARTIALLY_FULFILLED = "PARTIALLY_FULFILLED",
  FULFILLED = "FULFILLED",
}

export enum OrderPaymentStatus {
  NOT_PAID = "NOT_PAID",
  PARTIALLY_PAID = "PARTIALLY_PAID",
  PAID = "PAID",
  REFUNDED = "REFUNDED",
  FAILED = "FAILED",
}

export interface IOrderItem {
  id: string
  title?: string
  orderId?: string
  description?: string
  thumbnail?: string
  allowDiscounts: boolean
  hasShipping?: boolean
  unitPrice?: number
  variantId?: string
  productId?: string
  quantity: number
  fulfilledQuantity?: number
  returnedQuantity?: number
  shippedQuantity?: number
  createdAt: Date
  updatedAt: Date
  metadata?: Record<string, any>
  claimOrderId?: string
  isReturn: boolean
  originalItemId?: string

  order?: IOrder
  productVariant?: IProductVariant & {
    currentPrice?: number
  }
  product?: IProduct
}

export interface IOrderAddress {
  id: string
  customerId: string
  company?: string
  type: AddressType
  firstName?: string
  lastName?: string
  street?: string
  city?: string
  countryCode?: string
  state?: string
  zipCode?: string
  phone?: string
  createdAt: Date
  updatedAt: Date
  deletedAt?: Date
  metadata?: Record<string, any>
  orderId: string
}

export enum AddressType {
  SHIPPING = "SHIPPING",
  BILLING = "BILLING",
}

export interface IOrder {
  id: string
  status: OrderStatus
  fulfillmentStatus: OrderFulfillmentStatus
  displayId: number
  cartId?: string
  paymentId?: string
  customerId: string
  customer: ICustomer
  email: string
  billingAddressId?: string
  shippingAddressId?: string
  OrderAddress: IOrderAddress
  taxRate?: number
  canceledAt?: Date
  createdAt: Date
  updatedAt: Date
  metadata?: Record<string, any>
  idempotencyKey?: string
  noNotification?: boolean

  shippingTotal?: number
  discountTotal?: number
  subTotal?: number
  total?: number

  shippingAddress?: IOrderAddress
  billingAddress?: IOrderAddress
  //   discountUsages: IDiscountUsage[]
  orderItems: IOrderItem[]

  deliveredAt?: Date
}

export interface IUpdateOrderDto {
  status?: OrderStatus
  paymentStatus?: OrderPaymentStatus
  shippingAddress?: Partial<IOrderAddress>
  billingAddress?: Partial<IOrderAddress>
}
