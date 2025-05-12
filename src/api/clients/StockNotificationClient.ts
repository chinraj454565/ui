import { AxiosResponse } from "axios"
import { CrudClient } from "./templates/CrudClient"
import { IApiResponse } from "../types"
import {
  IProductSubscribePayload,
  IProductSubscribeResponse,
  IProductSubscriptionStatus,
} from "@/modules/types/product"

export class StockNotificationClient extends CrudClient<any> {
  constructor() {
    super("store/stock-notification")
  }

  async subscribeToNotification(
    payload: IProductSubscribePayload
  ): Promise<AxiosResponse<IApiResponse<IProductSubscribeResponse>>> {
    return this.post("/subscribe", payload)
  }

  async checkSubscription(
    email: string,
    variantId: string
  ): Promise<AxiosResponse<IApiResponse<IProductSubscriptionStatus>>> {
    return this.get("/check-subscription", {
      params: { email, variantId },
    })
  }
}
