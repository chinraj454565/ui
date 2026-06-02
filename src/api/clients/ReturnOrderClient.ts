/**
 * Storefront customer-side return flow.
 *
 * Wraps the endpoints under `/store/orders/:id/returns/*` plus the
 * presigned upload helper at `/store/returns/photos`, as documented in
 * `api-modules/order/src/controllers/store-returns.controller.ts`.
 *
 * Customer detail endpoints enforce the no-leak rule: ids belonging to
 * a different customer return 404 (never 403).
 */

import { AxiosRequestConfig } from "axios";
import {
  CreateReturnRequest,
  ListReturnsParams,
  ReturnEligibilityResponse,
  ReturnPhotoPresignRequest,
  ReturnPhotoPresignResponse,
  ReturnResponse,
} from "@/modules/types/order";
import { BaseClient } from "./templates/BaseClient";

const orderReturnsPath = (orderId: string) =>
  `/orders/${encodeURIComponent(orderId)}/returns`;

export class ReturnOrderClient extends BaseClient {
  constructor() {
    // BaseClient prepends "/", so the prefix is "/store". Concrete
    // endpoints below include the "/orders/:id/returns" or "/returns"
    // segments.
    super("store");
  }

  /**
   * GET /store/orders/:id/returns/eligibility
   * Per-sub-order eligibility: `returnable` flag, window expiry, allowed
   * reason codes, vendor policy text. Use to gate the "Request return"
   * CTA.
   */
  async getEligibility(orderId: string, requestOptions?: AxiosRequestConfig) {
    return this.get<ReturnEligibilityResponse>(
      `${orderReturnsPath(orderId)}/eligibility`,
      requestOptions,
    );
  }

  /** POST /store/orders/:id/returns — open a return against one sub-order. */
  async createReturnRequest(
    orderId: string,
    body: CreateReturnRequest,
    requestOptions?: AxiosRequestConfig,
  ) {
    return this.post<ReturnResponse, CreateReturnRequest>(
      orderReturnsPath(orderId),
      body,
      requestOptions,
    );
  }

  /** GET /store/orders/:id/returns — paginated returns on this order. */
  async listForOrder(
    orderId: string,
    params: ListReturnsParams = {},
    requestOptions?: AxiosRequestConfig,
  ) {
    return this.get<ReturnResponse[]>(orderReturnsPath(orderId), {
      ...requestOptions,
      params: {
        ...(requestOptions?.params ?? {}),
        ...params,
      },
    });
  }

  /** GET /store/orders/:id/returns/:returnId */
  async getReturnDetails(
    orderId: string,
    returnId: string,
    requestOptions?: AxiosRequestConfig,
  ) {
    return this.get<ReturnResponse>(
      `${orderReturnsPath(orderId)}/${encodeURIComponent(returnId)}`,
      requestOptions,
    );
  }

  /**
   * POST /store/orders/:id/returns/:returnId/cancel
   *
   * Customer-driven withdrawal — allowed only before courier pickup.
   * Once `pickedUpAt` is stamped the API returns 409 CONFLICT and the
   * vendor/admin paths take over.
   */
  async cancelReturnRequest(
    orderId: string,
    returnId: string,
    requestOptions?: AxiosRequestConfig,
  ) {
    return this.post<ReturnResponse>(
      `${orderReturnsPath(orderId)}/${encodeURIComponent(returnId)}/cancel`,
      undefined,
      requestOptions,
    );
  }

  /**
   * POST /store/returns/photos
   * Returns a presigned PUT URL the client uses to upload one photo of
   * return evidence (max 20 MiB). Pass the returned `storageKey` in
   * `photoKeys[]` of the create-return body. Unused keys age out via S3
   * lifecycle.
   */
  async presignPhoto(
    body: ReturnPhotoPresignRequest,
    requestOptions?: AxiosRequestConfig,
  ) {
    return this.post<ReturnPhotoPresignResponse, ReturnPhotoPresignRequest>(
      "/returns/photos",
      body,
      requestOptions,
    );
  }

  /* -------------------------------------------------------------- *
   * Legacy methods (no equivalent in the new contract).             *
   *                                                                 *
   * The pre-migration backend exposed a flat /store/returns surface  *
   * plus a /settings endpoint. Both are gone — returns are now      *
   * scoped per-order, and return policy comes from per-vendor       *
   * eligibility. Kept commented as a migration aid.                 *
   * -------------------------------------------------------------- */

  // /** @deprecated Use listForOrder(orderId, params) — returns are
  //  *  per-order now. */
  // getCustomerReturns(params?: unknown) {
  //   return this.get("/returns", { params: params as Record<string, unknown> });
  // }
  //
  // /** @deprecated Use getEligibility(orderId) — the new contract gives
  //  *  per-vendor windowExpiresAt, eligibleReasons[], and policyText. */
  // getReturnSettings() {
  //   return this.get("/returns/settings");
  // }
  //
  // /** @deprecated Use listForOrder(orderId) — the response includes
  //  *  every return opened against this order. */
  // getReturnByOrderId(_orderId: string) {
  //   return this.get(`/returns/order/${_orderId}`);
  // }
}

export const returnOrderClient = new ReturnOrderClient();
