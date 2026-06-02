/**
 * Order Module — Storefront domain types.
 *
 * Mirrors the contract documented in
 * `api-modules/order/src/controllers/store-orders.controller.ts` and
 * `store-returns.controller.ts`. All money fields are integer subunits
 * (paise / cents / eurocents) — never floats.
 *
 * NOTE: legacy types (IOrder/IOrderItem/IReturnOrder shaped after the
 * pre-migration backend) are commented out at the bottom of this file.
 * Deep UI that still reads them will have type errors until it is
 * refactored to the new `OrderResponse` / `ReturnResponse` shapes.
 */

/* ------------------------------------------------------------------ *
 * Enumerations                                                       *
 * ------------------------------------------------------------------ */

export type OrderStatus = "pending_payment" | "confirmed" | "cancelled";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export type Platform = "APP" | "WEB" | "BOTH";

export type OrderLineType = "PRODUCT" | "GIFT";

export type OrderVendorFulfillmentStatus =
  | "pending"
  | "fulfilled"
  | "delivered"
  | "cancelled";

export type OrderEventActorType =
  | "user"
  | "vendor"
  | "admin"
  | "system"
  | "webhook";

/* ------------------------------------------------------------------ *
 * Shared sub-objects                                                 *
 * ------------------------------------------------------------------ */

export interface AddressBlock {
  firstName: string;
  lastName: string;
  fullAddress: string;
  city: string;
  pincode: string;
  state: string;
  phone: string;
  country: string;
}

export interface TaxComponent {
  /** Tax type code, e.g. "CGST", "SGST", "IGST". */
  type: string;
  /** Effective rate in percent (e.g. 9 for 9%). */
  rate: number;
  /** Tax amount in subunits. */
  amount: number;
}

/* ------------------------------------------------------------------ *
 * Order                                                              *
 * ------------------------------------------------------------------ */

export interface OrderLineResponse {
  id: string;
  vendorId: string;
  variantId: string | null;
  productId: string | null;
  sku: string;
  productNameAtOrder: string;
  variantNameAtOrder: string | null;
  imageAtOrder: string | null;
  hsnCodeAtOrder: string | null;
  type: OrderLineType;
  quantity: number;
  unitPrice: number;
  /** Tax-inclusive amount shown to the customer. */
  lineSubtotal: number;
  discountAllocated: number;
  lineTotal: number;
  /** Pre-tax portion. */
  netAmount: number | null;
  taxBreakdown: TaxComponent[];
}

export interface OrderVendorResponse {
  id: string;
  vendorId: string;
  vendorNameAtOrder: string;
  fulfillmentStatus: OrderVendorFulfillmentStatus;
  subtotal: number;
  discountAllocated: number;
  shippingCost: number;
  taxAmount: number;
  total: number;
  shippingProviderId: string | null;
  shippingMethod: string | null;
  trackingCode: string | null;
  awbNumber: string | null;
  taxBreakdown: TaxComponent[];
  shippingNetAmount: number | null;
  shippingTaxBreakdown: TaxComponent[];
  fulfilledAt: string | null;
  deliveredAt: string | null;
  cancelledAt: string | null;
  cancellationReason: string | null;
  lines: OrderLineResponse[];
}

export interface OrderEventResponse {
  id: string;
  orderVendorId: string | null;
  eventType: string;
  actorType: OrderEventActorType;
  actorId: string | null;
  source: string;
  changes: Record<string, unknown>;
  metadata: Record<string, unknown>;
  createdAt: string;
}

/**
 * Bootstrap data the storefront/SDK uses to finish an SDK-driven payment
 * flow (Razorpay, Stripe, etc.). `null` for synchronous providers
 * (manual, COD).
 */
export interface OrderPendingClientAction {
  provider: string;
  payload: Record<string, unknown>;
}

export interface OrderResponse {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentProvider: string;
  paymentMethod: string;
  platform: Platform;
  shippingAddress: AddressBlock;
  billingAddress: AddressBlock;
  subtotal: number;
  discountTotal: number;
  shippingTotal: number;
  taxTotal: number;
  grandTotal: number;
  vendorBreakdowns: OrderVendorResponse[];
  events: OrderEventResponse[];
  pendingClientAction: OrderPendingClientAction | null;
  placedAt: string;
  confirmedAt: string | null;
  paidAt: string | null;
  cancelledAt: string | null;
  cancellationReason: string | null;
}

/* ------------------------------------------------------------------ *
 * Checkout                                                            *
 * ------------------------------------------------------------------ */

export interface PaymentMethodOption {
  /** Stable code, e.g. "cod", "upi", "card", "netbanking". */
  code: string;
  label: string;
  enabled: boolean;
  metadata?: Record<string, unknown>;
}

export interface EnabledPaymentProvider {
  provider: string;
  label: string;
  enabled: boolean;
  methods: PaymentMethodOption[];
  metadata?: Record<string, unknown>;
}

export interface EnabledPaymentProvidersResponse {
  providers: EnabledPaymentProvider[];
}

export interface PlaceOrderRequest {
  paymentProvider: string;
  paymentMethod: string;
  /** When omitted, billing copies shipping server-side. */
  billingAddress?: AddressBlock;
}

/**
 * Body for POST /store/orders/:id/payment-verify.
 *
 * Sent from the Razorpay Checkout SDK's `handler` callback. The backend
 * verifies `razorpay_signature` against (`razorpay_order_id` |
 * `razorpay_payment_id`) using the platform key secret, then transitions
 * the order to confirmed/paid. Field names are snake_case to match the
 * exact shape Razorpay hands to the handler.
 */
export interface VerifyPaymentRequest {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

/* ------------------------------------------------------------------ *
 * Listing                                                             *
 * ------------------------------------------------------------------ */

export interface ListOrdersParams {
  page?: number;
  limit?: number;
  status?: OrderStatus;
}

export interface CancelOrderRequest {
  /** 1..500 chars. */
  reason?: string;
}

/* ------------------------------------------------------------------ *
 * Returns                                                             *
 * ------------------------------------------------------------------ */

/**
 * Customer-visible lifecycle states for a return. Treat as open union —
 * additional codes may surface server-side.
 */
export type ReturnStatus =
  | "requested"
  | "approved"
  | "picked_up"
  | "received"
  | "qc_passed"
  | "qc_failed"
  | "refunded"
  | "rejected"
  | "cancelled";

export interface ReturnPhotoResponse {
  id: string;
  storageKey: string;
  url: string | null;
  contentType: string | null;
  sizeBytes: number | null;
  createdAt: string;
}

export interface ReturnLineResponse {
  id: string;
  orderLineId: string;
  variantId: string | null;
  quantity: number;
  unitPrice: number;
  taxPortion: number;
  lineRefundAmount: number;
  reasonCode: string | null;
  reasonNotes: string | null;
  restocked: boolean;
}

export interface ReturnResponse {
  id: string;
  returnNumber: string;
  orderId: string;
  orderVendorId: string;
  customerId: string | null;
  vendorId: string;
  type: string;
  status: ReturnStatus | string;
  reasonCode: string | null;
  reasonNotes: string | null;
  refundAmount: number;
  refundedAmount: number;
  externalRefundReference: string | null;
  shippingProvider: string | null;
  awbNumber: string | null;
  trackingCode: string | null;
  rejectionReason: string | null;
  qcFailureReason: string | null;
  requestedAt: string;
  approvedAt: string | null;
  rejectedAt: string | null;
  pickedUpAt: string | null;
  receivedAt: string | null;
  qcPassedAt: string | null;
  qcFailedAt: string | null;
  refundedAt: string | null;
  cancelledAt: string | null;
  lines: ReturnLineResponse[];
  photos: ReturnPhotoResponse[];
}

/** Stable codes returned when a sub-order is not currently returnable. */
export type ReturnIneligibleReason =
  | "WINDOW_EXPIRED"
  | "ALREADY_RETURNED"
  | "NOT_DELIVERED"
  | "NOT_RETURNABLE"
  | (string & {});

export interface ReturnEligibilityVendor {
  orderVendorId: string;
  vendorId: string;
  returnable: boolean;
  reason: ReturnIneligibleReason | null;
  windowExpiresAt: string | null;
  eligibleReasons: string[];
  policyText: string | null;
}

export interface ReturnEligibilityResponse {
  vendors: ReturnEligibilityVendor[];
}

export interface CreateReturnLineInput {
  orderLineId: string;
  /** Integer >= 1, must be <= delivered quantity for the order line. */
  quantity: number;
  reasonCode?: string;
  reasonNotes?: string;
}

export interface CreateReturnRequest {
  orderVendorId: string;
  /** 1..64 chars. */
  reasonCode: string;
  /** 0..2000 chars. */
  reasonNotes?: string;
  /** 1..100 entries. */
  lines: CreateReturnLineInput[];
  /** 0..20 keys; each 1..500 chars; from POST /store/returns/photos. */
  photoKeys?: string[];
}

export interface ReturnPhotoPresignRequest {
  contentType: string;
  /** Max 20 MiB (20 * 1024 * 1024). */
  fileSizeBytes: number;
}

export interface ReturnPhotoPresignResponse {
  storageKey: string;
  uploadUrl: string;
  expiresAt: string;
}

export interface ListReturnsParams {
  page?: number;
  limit?: number;
  /** Filter by return lifecycle status; 1..32 chars. */
  status?: string;
}

/* ================================================================== *
 * Legacy types (pre-migration backend).                              *
 *                                                                    *
 * Kept here, commented out, only as a reference for the deep UI      *
 * (order-card, order-single, return-request-details, return forms)   *
 * that still consumes the old shape. Delete this block once the UI   *
 * has been migrated to OrderResponse / ReturnResponse.               *
 * ================================================================== */

// import { ICustomer } from "./customer";
// import { IProduct, IProductVariant } from "./product";
// import { IRewardTransaction } from "./reward-transaction";
// import { PaymentMethod } from "../checkout/store/use-checkout-store";
//
// export enum LegacyOrderStatus {
//   PENDING_PAYMENT = "PENDING_PAYMENT",
//   PROCESSING = "PROCESSING",
//   ON_HOLD = "ON_HOLD",
//   COMPLETED = "COMPLETED",
//   CANCELLED = "CANCELLED",
//   REFUNDED = "REFUNDED",
//   DELIVERED = "DELIVERED",
//   DRAFT = "DRAFT",
//   FAILED = "FAILED",
//   RETURN_REQUESTED = "RETURN_REQUESTED",
//   RETURN_APPROVED = "RETURN_APPROVED",
//   RETURN_INITIATED = "RETURN_INITIATED",
//   RETURNED = "RETURNED",
// }
//
// export enum LegacyOrderPaymentStatus {
//   NOT_PAID = "NOT_PAID",
//   PARTIALLY_PAID = "PARTIALLY_PAID",
//   PAID = "PAID",
//   REFUNDED = "REFUNDED",
//   FAILED = "FAILED",
// }
//
// export interface IOrderItem { /* legacy — see OrderLineResponse */ }
// export interface IOrder { /* legacy — see OrderResponse */ }
// export interface IReturnOrder { /* legacy — see ReturnResponse */ }
// export interface IReturnSettings { /* legacy — replaced by per-vendor
//   eligibility on GET /store/orders/:id/returns/eligibility */ }
// export interface ICreateReturnRequest { /* legacy — see CreateReturnRequest */ }
