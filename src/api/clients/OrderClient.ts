/**
 * Storefront order + checkout HTTP surface.
 *
 * Wraps the customer-side endpoints under `/store/checkout/*` and
 * `/store/orders/*` as documented in
 * `api-modules/order/src/controllers/store-orders.controller.ts`.
 *
 * Customer detail endpoints enforce a "no-leak" rule server-side: ids
 * belonging to a different customer return 404 (never 403). Callers can
 * rely on a 404 to mean "not visible".
 */

import { AxiosRequestConfig } from "axios";
import {
  CancelOrderRequest,
  EnabledPaymentProvidersResponse,
  ListOrdersParams,
  OrderResponse,
  PlaceOrderRequest,
  VerifyPaymentRequest,
} from "@/modules/types/order";
import { BaseClient } from "./templates/BaseClient";

const CART_TOKEN_KEY = "cartToken";

export type StorePlatform = "WEB" | "APP";

const DEFAULT_PLATFORM: StorePlatform = "WEB";

interface PlatformOption {
  platform?: StorePlatform;
}

interface PlaceOrderOptions extends PlatformOption {
  /** Override the cart token (otherwise read from localStorage). */
  cartToken?: string | null;
}

export class OrderClient extends BaseClient {
  constructor() {
    // BaseClient prepends a leading "/", so this resolves to "/store".
    // Endpoints below include the "/checkout/..." or "/orders/..." segment.
    super("store");
  }

  /* -------------------------------------------------------------- *
   * Header helpers                                                  *
   * -------------------------------------------------------------- */

  private cartToken(): string | null {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem(CART_TOKEN_KEY);
  }

  private headers(
    options: { platform?: StorePlatform; cartToken?: string | null } = {},
    extra?: Record<string, string>,
  ): Record<string, string> {
    const headers: Record<string, string> = {
      "x-platform": options.platform ?? DEFAULT_PLATFORM,
      ...extra,
    };

    const token =
      options.cartToken === undefined ? this.cartToken() : options.cartToken;
    if (token) headers["x-cart-token"] = token;

    return headers;
  }

  /* -------------------------------------------------------------- *
   * Checkout                                                        *
   * -------------------------------------------------------------- */

  /**
   * GET /store/checkout/payment-providers
   * Returns providers/methods enabled by admin for the caller's platform.
   * Defaults to WEB when `platform` is omitted.
   */
  async getPaymentProviders(
    options: PlatformOption = {},
    requestOptions?: AxiosRequestConfig,
  ) {
    return this.get<EnabledPaymentProvidersResponse>(
      "/checkout/payment-providers",
      {
        ...requestOptions,
        headers: {
          ...this.headers({ platform: options.platform }),
          ...(requestOptions?.headers ?? {}),
        },
      },
    );
  }

  /**
   * POST /store/checkout/place-order
   * Requires a cart token. For SDK-driven providers the response carries
   * `pendingClientAction` with bootstrap data the SDK uses to finish
   * payment; for synchronous providers (COD, manual) the order is
   * already `confirmed` on return.
   */
  async placeOrder(
    body: PlaceOrderRequest,
    options: PlaceOrderOptions = {},
    requestOptions?: AxiosRequestConfig,
  ) {
    return this.post<OrderResponse, PlaceOrderRequest>(
      "/checkout/place-order",
      body,
      {
        ...requestOptions,
        headers: {
          ...this.headers({
            platform: options.platform,
            cartToken: options.cartToken,
          }),
          ...(requestOptions?.headers ?? {}),
        },
      },
    );
  }

  /* -------------------------------------------------------------- *
   * Orders                                                          *
   * -------------------------------------------------------------- */

  /** GET /store/orders */
  async list(
    params: ListOrdersParams = {},
    requestOptions?: AxiosRequestConfig,
  ) {
    return this.get<OrderResponse[]>("/orders", {
      ...requestOptions,
      params: {
        ...(requestOptions?.params ?? {}),
        ...params,
      },
    });
  }

  /** GET /store/orders/:id */
  async one(orderId: string, requestOptions?: AxiosRequestConfig) {
    return this.get<OrderResponse>(
      `/orders/${encodeURIComponent(orderId)}`,
      requestOptions,
    );
  }

  /**
   * POST /store/orders/:id/payment-verify
   *
   * Called from the Razorpay Checkout SDK's `handler` callback with the
   * three fields Razorpay returns. The backend verifies the signature
   * against the platform key secret and flips the order to
   * confirmed/paid, returning the up-to-date order view (also 200 when
   * the verify webhook already reconciled it).
   */
  async verifyPayment(
    orderId: string,
    body: VerifyPaymentRequest,
    requestOptions?: AxiosRequestConfig,
  ) {
    return this.post<OrderResponse, VerifyPaymentRequest>(
      `/orders/${encodeURIComponent(orderId)}/payment-verify`,
      body,
      requestOptions,
    );
  }

  /** POST /store/orders/:id/cancel */
  async cancel(
    orderId: string,
    body: CancelOrderRequest = {},
    requestOptions?: AxiosRequestConfig,
  ) {
    return this.post<OrderResponse, CancelOrderRequest>(
      `/orders/${encodeURIComponent(orderId)}/cancel`,
      body,
      requestOptions,
    );
  }

  /* -------------------------------------------------------------- *
   * Legacy methods (no equivalent in the new contract).             *
   *                                                                 *
   * Kept commented out so call sites surface a clear compile error  *
   * instead of silently calling a stale endpoint. Re-enable only if *
   * the backend re-exposes equivalent routes.                       *
   * -------------------------------------------------------------- */

  // /** @deprecated New API uses GET /store/orders/:id (the order response
  //  *  carries `pendingClientAction` for SDK-driven retries). */
  // makePayment(orderId: string) {
  //   return this.post<{ paymentUrl: string; paymentMethod: string }>(
  //     `/order/${orderId}/make-payment`,
  //   );
  // }
  //
  // /** @deprecated Buy-now is now driven by the cart module
  //  *  (POST /store/cart + POST /store/checkout/place-order). */
  // buyNow(handler: string) {
  //   return this.post(`/order/${handler}/buy-now`);
  // }
  //
  // /** @deprecated Use list({ page, limit, status }) — the legacy filter
  //  *  shape (dateRange / search / startDate / endDate) is no longer
  //  *  supported server-side. */
  // getAll(params: unknown) {
  //   return this.get("/order", { params: params as Record<string, unknown> });
  // }
  //
  // /** @deprecated Use cancel(orderId, { reason }). */
  // cancelOrder(orderId: string) {
  //   return this.post(`/order/${orderId}/cancel`);
  // }
}
