import { IAddress } from "./address"
import { ICustomer } from "./customer"
import { IProduct, IProductVariant } from "./product"

// --------------- NEW API TYPES ---------------

export interface ICartVendorSummary {
  name: string
  slug: string
  logo: string | null
}

export interface ICartLine {
  id: string
  vendorId: string
  productId: string
  variantId: string
  quantity: number
  type: "PRODUCT" | "GIFT"
  unitPrice: number
  unitPriceAtAdd: number | null
  specialPriceAtAdd: number | null
  priceDrifted: boolean
  allocatedDiscount: number
  freeGiftRuleId: string | null
  sourceLineId: string | null
}

export interface IVendorBag {
  vendorId: string
  vendor: ICartVendorSummary | null
  lines: ICartLine[]
  subtotal: number
  discountAllocated: number
  totalBeforeShippingAndTax: number
}

export interface ICartTotals {
  subtotal: number
  discountTotal: number
  shippingTotal: number
  total: number
}

export interface ICartAppliedCoupon {
  code: string
  discountId: string
  individualUse: boolean
  freeShipping: boolean
  allocations: { vendorId: string; amount: number }[]
}

export interface IPendingGift {
  ruleId: string
  slotCount: number
  alreadySelectedVariantIds: string[]
  optionVariantIds: string[]
}

// --------------- ICart (unified: new + legacy fields, legacy optional) ---------------

export interface ICart {
  // New API fields
  cartId: string
  cartToken?: string
  status?: "active" | "abandoned" | "converted" | "discarded"
  platform?: "WEB" | "APP"
  version?: number
  bags: IVendorBag[]
  cartTotals: ICartTotals
  appliedCoupons: ICartAppliedCoupon[]
  pendingGifts: IPendingGift[]
  lastActivityAt?: string

  // Legacy / derived fields populated by the CartProvider hydrator so
  // unmigrated callers keep working. Required (with safe defaults) so
  // existing `cart.subtotal` / `cart.lineItems.length` accesses don't choke.
  id: string
  total: number
  subtotal: number
  discountTotal: number
  totalItems: number
  lineItems: ILineItem[]
  cartDiscounts: {
    cartId: string
    discount: IDiscount & { totalAmount: number }
  }[]
  shippingMethods: IShippingMethod[]
  shippingTotal: number
  rawDiscountTotal: number
  itemTaxTotal: number
  shippingTaxTotal: number
  taxTotal: number
  refundedTotal: number
  refundableAmount: number
  paymentMethod: "cashOnDelivery" | "card" | "phonepe" | "ccavenue" | null
  rewardPointsApplied: number
  rewardPointValue: number
  createdAt: Date | string
  email?: string | null
  billingAddressId?: string | null
  shippingAddressId?: string | null
  customerId?: string | null
  paymentId?: string | null
  type?: string
  completedAt?: Date | string | null
  updatedAt?: Date | string
  deletedAt?: Date | null
  metadata?: {
    rewardPoints?: { applied: number; value: number }
  } | null
  idempotencyKey?: string | null
  context?: any | null
  paymentAuthorizedAt?: Date | null
  billingAddress?: IAddress | null
  shippingAddress?: IAddress | null
  customer?: (ICustomer & { rewardAccount?: { points: number } }) | null
  payment?: IPayment | null
}

// --------------- Legacy line item (kept for callers not migrated) ---------------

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
  s: number
  e: number
  d: number[]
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
