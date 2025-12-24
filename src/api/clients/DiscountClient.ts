import { Discount } from "@/modules/types/discount";
import { IApiResponse } from "../types";
import { KyBaseClient } from "./templates/KyBaseClient";

export class DiscountClient extends KyBaseClient {
  constructor() {
    super("store/discount");
  }

  async getApplicableCoupons(params: {
    productId: string;
    platform?: "WEB" | "APP";
  }): Promise<IApiResponse<Discount[]>> {
    const searchParams = new URLSearchParams();
    searchParams.append("productId", params.productId);
    params.platform === "WEB";

    return this.get<Discount[]>(`/applicable?${searchParams.toString()}`);
  }
}

export const discountClient = new DiscountClient();
