import { FindAllOrderParams } from "@/modules/account/queries/use-orders"
import { IOrder } from "@/modules/types/order"
import { CrudClient } from "./templates/CrudClient"

export class OrderClient extends CrudClient<IOrder> {
  constructor() {
    super("store/order")
  }

  getAll(params: FindAllOrderParams) {
    return this.get<IOrder[]>("/", { params })
  }

  cancelOrder(orderId: string) {
    return this.post(`/${orderId}/cancel`)
  }

  makePayment(orderId: string) {
    return this.post<{ paymentUrl: string; paymentMethod: string }>(
      `/${orderId}/make-payment`
    )
  }
}
