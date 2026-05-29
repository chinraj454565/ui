/**
 * Storefront payment surface.
 *
 * In the new contract, the enabled-payment-providers feed lives on the
 * checkout controller (`GET /store/checkout/payment-providers`) and is
 * exposed via OrderClient.getPaymentProviders(). This client is kept as
 * a thin convenience wrapper for callers that already depend on
 * `api.payment` and don't want to take a direct dependency on
 * `api.order` for one method.
 *
 * Webhook-specific verify endpoints (Razorpay) live in their own
 * provider modules — they're not part of this surface.
 */

import { AxiosRequestConfig } from "axios";
import {
  EnabledPaymentProvidersResponse,
} from "@/modules/types/order";
import { BaseClient } from "./templates/BaseClient";

export type StorePlatform = "WEB" | "APP";

const DEFAULT_PLATFORM: StorePlatform = "WEB";

export class PaymentClient extends BaseClient {
  constructor() {
    super("store");
  }

  /**
   * GET /store/checkout/payment-providers
   * Returns providers + methods enabled by admin for the caller's
   * platform. Defaults to WEB when `platform` is omitted.
   */
  async getPaymentProviders(
    platform: StorePlatform = DEFAULT_PLATFORM,
    requestOptions?: AxiosRequestConfig,
  ) {
    return this.get<EnabledPaymentProvidersResponse>(
      "/checkout/payment-providers",
      {
        ...requestOptions,
        headers: {
          "x-platform": platform,
          ...(requestOptions?.headers ?? {}),
        },
      },
    );
  }

  /* -------------------------------------------------------------- *
   * Legacy methods.                                                 *
   *                                                                 *
   * The old `/store/payment/methods/:platform` endpoint returned a   *
   * `{ enabled: string[]; primary: string }` shape that has no       *
   * equivalent in the new contract (which is per-provider, with      *
   * per-method labels and metadata). Kept commented as a reference. *
   * -------------------------------------------------------------- */

  // /** @deprecated Use getPaymentProviders(platform) — the new contract
  //  *  returns EnabledPaymentProvidersResponse with per-provider methods. */
  // async getPaymentMethods(platform: "web" | "app" = "web") {
  //   const response = await this.get<{ enabled: string[]; primary: string }>(
  //     `/payment/methods/${platform}`,
  //   );
  //   return response.data;
  // }
}

// Legacy named exports — kept so old callers compile until the UI
// migrates to the new EnabledPaymentProvider* types.
// export interface PaymentMethodsResponse {
//   enabled: string[];
//   primary: string;
// }
