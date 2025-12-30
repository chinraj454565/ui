import { AxiosRequestConfig, AxiosResponse } from "axios";
import { IApiParams, IApiResponse } from "../types";
import { BaseClient } from "./templates/BaseClient";
import {
  IReturnOrder,
  IReturnSettings,
  ICreateReturnRequest,
} from "@/modules/types/order";

export interface ICancelReturnRequest {
  reason: string;
}

export class ReturnOrderClient extends BaseClient {
  constructor() {
    super("store/returns");
  }

  /**
   * Create a return request
   */
  async createReturnRequest(
    payload: ICreateReturnRequest,
    options?: AxiosRequestConfig,
  ): Promise<AxiosResponse<IApiResponse<IReturnOrder>>> {
    return this.post<IReturnOrder, ICreateReturnRequest>("", payload, options);
  }

  /**
   * Get customer's return requests
   */
  async getCustomerReturns(
    params?: IApiParams,
    options?: AxiosRequestConfig,
  ): Promise<AxiosResponse<IApiResponse<IReturnOrder[]>>> {
    return this.get<IReturnOrder[]>("", {
      ...options,
      params,
    });
  }

  /**
   * Get return settings
   */
  async getReturnSettings(
    options?: AxiosRequestConfig,
  ): Promise<AxiosResponse<IApiResponse<IReturnSettings>>> {
    return this.get<IReturnSettings>("/settings", options);
  }

  /**
   * Get return request by order ID
   */
  async getReturnByOrderId(
    orderId: string,
    options?: AxiosRequestConfig,
  ) {
    return this.get<any>(`/order/${orderId}`, options);
  }

  /**
   * Get return request details
   */
  async getReturnDetails(
    id: string,
    options?: AxiosRequestConfig,
  ): Promise<AxiosResponse<IApiResponse<IReturnOrder>>> {
    return this.get<IReturnOrder>(`/${id}`, options);
  }

  /**
   * Cancel return request
   */
  async cancelReturnRequest(
    id: string,
    payload: ICancelReturnRequest,
    options?: AxiosRequestConfig,
  ): Promise<AxiosResponse<IApiResponse<IReturnOrder>>> {
    return this.post<IReturnOrder, ICancelReturnRequest>(
      `/${id}/cancel`,
      payload,
      options,
    );
  }
}

export const returnOrderClient = new ReturnOrderClient();
