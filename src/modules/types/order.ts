import { PaymentMethod } from "../checkout/store/use-checkout-store";
import { ICustomer } from "./customer";
import { IProduct, IProductVariant } from "./product";
import { IRewardTransaction } from "./reward-transaction";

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

export enum PaymentStatus {
  PENDING = "PENDING",
  PAID = "PAID",
  CANCELLED = "CANCELLED",
  FAILED = "FAILED",
  REFUNDED = "REFUNDED",
}

export interface IOrderPayment {
  id: string;
  orderId: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  providerId?: string;
  data?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface IOrderItem {
  id: string;
  title?: string;
  orderId?: string;
  description?: string;
  thumbnail?: string;
  allowDiscounts: boolean;
  hasShipping?: boolean;
  unitPrice: number;
  variantId?: string;
  productId?: string;
  quantity: number;
  fulfilledQuantity?: number;
  returnedQuantity?: number;
  shippedQuantity?: number;
  createdAt: Date;
  updatedAt: Date;
  metadata?: Record<string, any>;
  claimOrderId?: string;
  isReturn: boolean;
  originalItemId?: string;
  type: "PRODUCT" | "GIFT";

  order?: IOrder;
  productVariant?: IProductVariant & {
    currentPrice?: number;
  };
  product?: IProduct;
}

export interface IOrderAddress {
  id: string;
  customerId: string;
  company?: string;
  type: AddressType;
  firstName?: string;
  lastName?: string;
  street?: string;
  city?: string;
  countryCode?: string;
  state?: string;
  zipCode?: string;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
  metadata?: Record<string, any>;
  orderId: string;
}

export enum AddressType {
  SHIPPING = "SHIPPING",
  BILLING = "BILLING",
}

export interface IOrder {
  id: string;
  status: OrderStatus;
  fulfillmentStatus: OrderFulfillmentStatus;
  displayId: number;
  cartId?: string;
  paymentId?: string;
  customerId: string;
  customer: ICustomer;
  email: string;
  billingAddressId?: string;
  shippingAddressId?: string;
  OrderAddress: IOrderAddress;
  taxRate?: number;
  canceledAt?: Date;
  paidAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  metadata?: {
    appliedRewardPoints?: number;
    rewardPointValue?: number;
    [key: string]: any;
  };
  idempotencyKey?: string;
  noNotification?: boolean;

  // Payment related
  payments: IOrderPayment;
  paymentStatus: OrderPaymentStatus;

  // Totals
  shippingTotal: number;
  discountTotal: number;
  subTotal: number;
  total: number;
  taxTotal: number;
  refundedTotal?: number;
  refundableAmount?: number;

  // Relations
  shippingAddress?: IOrderAddress;
  billingAddress?: IOrderAddress;
  orderItems: IOrderItem[];

  // Timestamps
  deliveredAt?: Date;
  completedAt?: Date;
  refundedAt?: Date;

  rewardTransactions: IRewardTransaction[];
}

export interface IUpdateOrderDto {
  status?: OrderStatus;
  paymentStatus?: OrderPaymentStatus;
  shippingAddress?: Partial<IOrderAddress>;
  billingAddress?: Partial<IOrderAddress>;
  metadata?: Record<string, any>;
}

export interface IOrderLog {
  id: string;
  orderId: string;
  customerId: string;
  action: string;
  data?: Record<string, any>;
  createdAt: Date;
}

export interface IOrderDiscount {
  id: string;
  orderId: string;
  code: string;
  amount: number;
  type: "percentage" | "fixed_amount";
  metadata?: Record<string, any>;
}
