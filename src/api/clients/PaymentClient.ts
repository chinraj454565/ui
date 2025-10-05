import { BaseClient } from "./templates/BaseClient";
import { IApiResponse } from "../types";

export interface PaymentMethodConfig {
  id: string;
  name: string;
  enabled: boolean;
  isPrimary: boolean;
}

export interface PaymentMethodsResponse {
  enabled: string[];
  primary: string;
}

export class PaymentClient extends BaseClient {
  constructor() {
    super("store/payment");
  }

  async getPaymentMethods(platform: 'web' | 'app' = 'web'): Promise<IApiResponse<PaymentMethodsResponse>> {
    const response = await this.get<PaymentMethodsResponse>(`/methods/${platform}`);
    return response.data;
  }
}
